import mongoose from "mongoose";
import crypto from "node:crypto";
import config from "../../config";
import AppError from "../../utils/errors/AppError";
import AuthError from "../../utils/errors/AuthError";
import { jwtUtils } from "../../utils/jwtUtils";
import mongooseQueryBuilder from "../../utils/mongooseQueryBuilder";
import { sendEmail } from "../../utils/sendEmail";
import {
  comparePassword,
  generateHashPassword,
  getPasswordChangeEmailHTML,
  getResetPasswordEmailHTML,
  getWelcomeEmailHTML,
} from "./User.helpers";
import { IUser } from "./User.interface";
import { User } from "./User.model";

const registrationIntoDB = async (payload: {
  name: string;
  email: string;
  password: string;
}) => {
  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    const { name, email, password } = payload;

    // Check if email is already registered
    const existingUser = await User.findOne({ email }).session(session);
    if (existingUser) {
      throw new AppError(409, "Email is already registered");
    }

    // Hash password
    const hashedPassword = await generateHashPassword(password);

    // Create new user
    const newUser = await User.create(
      [
        {
          name,
          email,
          password: hashedPassword,
          role: "USER",
          status: true,
        },
      ],
      { session }
    );

    // Prepare welcome email
    const subject =
      "🎉 Welcome to AmarTaka – Let’s Manage Your Finances Better!";
    const html = getWelcomeEmailHTML(name);

    // Send welcome email (outside transaction, to avoid side effects)
    await sendEmail(email, subject, html);

    // Commit transaction
    await session.commitTransaction();
    session.endSession();

    return newUser[0];
  } catch (error) {
    await session.abortTransaction();
    session.endSession();
    throw error;
  }
};

const loginFromDB = async (payload: { email: string; password: string }) => {
  const user = await User.findOne({ email: payload.email });
  if (!user) throw new AuthError(401, "User not found");

  const isMatch = await comparePassword(payload.password, user.password);
  if (!isMatch) throw new AuthError(401, "Incorrect password");

  const jwtPayload = {
    userId: user._id,
    role: user.role,
  };

  const accessToken = jwtUtils.signToken(
    jwtPayload,
    config.jwt_access_secret_key,
    { expiresIn: "1d" }
  );
  const refreshToken = jwtUtils.signToken(
    jwtPayload,
    config.jwt_refresh_secret_key,
    { expiresIn: "7d" }
  );

  return {
    accessToken,
    refreshToken,
  };
};

const generateRefreshToken = async (token: string) => {
  // check if the token is valid
  const decoded = jwtUtils.verifyToken(token, config.jwt_refresh_secret_key);
  const { userId } = decoded;

  // checking if the user is exist
  const user = await User.findById(userId);
  if (!user) {
    throw new AuthError(401, "User Not Found! Please Register.");
  }

  // JWT payload
  const jwtPayload = {
    userId: user.id,
    role: user.role,
  };

  // access token
  const accessToken = jwtUtils.signToken(
    jwtPayload,
    config.jwt_access_secret_key,
    { expiresIn: "1d" }
  );

  return { accessToken };
};

const createUserBySuperAdminIntoDB = async (payload: {
  name: string;
  email: string;
  password: string;
  role: "USER" | "ADMIN";
}) => {
  const exists = await User.findOne({ email: payload.email });
  if (exists) throw new AppError(409, "Email already exists");

  const hashed = await generateHashPassword(payload.password);

  const newUser = await User.create({
    ...payload,
    password: hashed,
    status: true,
  });

  // newUser.password = "";
  return newUser;
};

const getAllUsersFromDB = async (query: Record<string, unknown>) => {
  const baseQuery = User.find();

  const queryBuilder = new mongooseQueryBuilder(baseQuery, query)
    .search(["name", "email"])
    .filter()
    .sort()
    .paginate()
    .fields();

  const finalQuery = queryBuilder.build();
  const result = await finalQuery;
  const { total, totalPage } = await queryBuilder.countTotal();

  const metaData = {
    total,
    totalPage,
    page: Number(query.page) || 1,
    limit: Number(query.limit) || 10,
  };

  return {
    meta: metaData,
    data: result,
  };
};

const updateUserStatusOrRole = async (
  userId: string,
  payload: Partial<IUser>,
  requesterRole: string
): Promise<IUser> => {
  const targetUser = await User.findById(userId);
  if (!targetUser) {
    throw new AppError(404, "User not found");
  }

  if (targetUser.role === "SUPER_ADMIN") {
    throw new AppError(403, "Cannot update SUPER_ADMIN user");
  }

  // ✅ Role update: Only SUPER_ADMIN can update user role
  if (payload.role) {
    if (requesterRole !== "SUPER_ADMIN") {
      throw new AppError(403, "Only SUPER_ADMIN can update user role");
    }

    if (payload.role === "SUPER_ADMIN") {
      throw new AppError(403, "You cannot assign SUPER_ADMIN role");
    }

    targetUser.role = payload.role;
  }

  // ✅ Status update: ADMIN or SUPER_ADMIN can update user status
  if (payload.status !== undefined) {
    if (requesterRole !== "ADMIN" && requesterRole !== "SUPER_ADMIN") {
      throw new AppError(
        403,
        "Only ADMIN or SUPER_ADMIN can update user status"
      );
    }

    targetUser.status = payload.status;
  }

  await targetUser.save();

  return targetUser;
};

const myProfileFromDB = async (userId: string) => {
  const user = await User.findById(userId).select("-password");
  if (!user) throw new AppError(404, "User not found");

  return user;
};

const updateMyProfileFromDB = async (
  userId: string,
  payload: Partial<IUser>
): Promise<IUser> => {
  const existingUser = await User.findById(userId);
  if (!existingUser) {
    throw new AppError(404, "User not found");
  }

  const updatePayload: Record<string, any> = {};

  // Only update allowed top-level fields
  if (payload.name) {
    updatePayload.name = payload.name;
  }

  // Only update allowed preference fields without replacing the whole object
  if (payload.preferences) {
    updatePayload.preferences = {
      ...existingUser.preferences, // retain existing
      ...payload.preferences, // overwrite only provided ones
    };
  }

  const updatedUser = await User.findByIdAndUpdate(
    userId,
    { $set: updatePayload },
    { new: true, runValidators: true }
  );

  if (!updatedUser) {
    throw new AppError(500, "Failed to update profile");
  }

  return updatedUser;
};

const changePasswordIntoDB = async (
  userId: string,
  oldPassword: string,
  newPassword: string
) => {
  const user = await User.findById(userId);
  if (!user) throw new AuthError(401, "User not found");

  const isMatch = await comparePassword(oldPassword, user.password);
  if (!isMatch) throw new AuthError(401, "Old password is incorrect");

  // Hash and update password
  user.password = await generateHashPassword(newPassword);
  await user.save();

  // Send password change confirmation email
  const subject = "🔐 Your AmarTaka Password Was Changed";
  const html = getPasswordChangeEmailHTML(user.name);

  await sendEmail(user.email, subject, html);

  return { message: "Password changed successfully" };
};

const forgetPasswordFromDB = async (email: string) => {
  const user = await User.findOne({ email });
  if (!user) throw new AppError(404, "User not found");

  // Generate JWT reset token
  const resetToken = jwtUtils.signToken(
    { email: user.email },
    config.jwt_access_secret_key,
    { expiresIn: "5m" }
  );

  // Hash the token before storing in DB
  const tokenHash = crypto
    .createHash("sha256")
    .update(resetToken)
    .digest("hex");

  user.passwordResetToken = tokenHash;
  user.passwordResetExpires = new Date(Date.now() + 10 * 60 * 1000);
  await user.save();

  const resetURL = `${config.cors_origin}/reset-password?token=${resetToken}`;
  const html = getResetPasswordEmailHTML(resetURL);

  await sendEmail(user.email, "🔐 Reset Your Password", html);

  return { message: "Reset password link sent to your email" };
};

const resetPasswordIntoDB = async (token: string, newPassword: string) => {
  const decoded = jwtUtils.verifyToken(token, config.jwt_refresh_secret_key);

  // Hash the token
  const tokenHash = crypto.createHash("sha256").update(token).digest("hex");
  // find user
  const user = await User.findOne({
    email: decoded.email,
    passwordResetToken: tokenHash,
    passwordResetExpires: { $gt: new Date() },
  });

  if (!user) throw new AppError(400, "Invalid or expired token");

  user.password = await generateHashPassword(newPassword);
  user.passwordResetToken = undefined;
  user.passwordResetExpires = undefined;

  await user.save();

  return { message: "Password Reset successful" };
};

export const UserService = {
  registrationIntoDB,
  loginFromDB,
  generateRefreshToken,
  myProfileFromDB,
  updateMyProfileFromDB,
  createUserBySuperAdminIntoDB,
  getAllUsersFromDB,
  updateUserStatusOrRole,
  changePasswordIntoDB,
  forgetPasswordFromDB,
  resetPasswordIntoDB,
};
