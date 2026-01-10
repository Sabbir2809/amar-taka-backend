import { Request, Response } from "express";
import { JwtPayload } from "jsonwebtoken";
import config from "../../config";
import catchAsync from "../../utils/catchAsync";
import sendResponse from "../../utils/sendResponse";
import { UserService } from "./User.services";

const registration = catchAsync(async (req: Request, res: Response) => {
  const result = await UserService.registrationIntoDB(req.body);

  sendResponse(res, {
    success: true,
    statusCode: 201,
    message: "User registered successfully",
    data: result,
  });
});

const login = catchAsync(async (req: Request, res: Response) => {
  const result = await UserService.loginFromDB(req.body);
  const { refreshToken, accessToken } = result;

  res.cookie("refreshToken", refreshToken, {
    secure: config.node_environment === "production",
    httpOnly: true,
  });

  sendResponse(res, {
    success: true,
    statusCode: 200,
    message: "User login successfully",
    data: { accessToken },
  });
});

const refreshToken = catchAsync(async (req: Request, res: Response) => {
  const { refreshToken } = req.cookies;

  const result = await UserService.generateRefreshToken(refreshToken);

  sendResponse(res, {
    success: true,
    statusCode: 200,
    message: "New access token generated",
    data: result,
  });
});

const myProfile = catchAsync(async (req: Request, res: Response) => {
  const { userId } = req.user as JwtPayload;
  const result = await UserService.myProfileFromDB(userId);

  sendResponse(res, {
    success: true,
    statusCode: 200,
    message: "My profile retrieved successfully",
    data: result,
  });
});

const updateMyProfile = catchAsync(async (req: Request, res: Response) => {
  const { userId } = req.user as JwtPayload;

  const result = await UserService.updateMyProfileFromDB(userId, req.body);

  sendResponse(res, {
    success: true,
    statusCode: 200,
    message: "Profile updated successfully",
    data: result,
  });
});

const createUserBySuperAdmin = catchAsync(
  async (req: Request, res: Response) => {
    const result = await UserService.createUserBySuperAdminIntoDB(req.body);

    sendResponse(res, {
      success: true,
      statusCode: 201,
      message: "User/Admin created by Super Power",
      data: result,
    });
  }
);

const getAllUsers = catchAsync(async (req: Request, res: Response) => {
  const result = await UserService.getAllUsersFromDB(req.query);

  sendResponse(res, {
    success: true,
    statusCode: 200,
    message: "All users retrieved successfully",
    meta: result.meta,
    data: result.data,
  });
});

const updateUserStatusOrRole = catchAsync(
  async (req: Request, res: Response) => {
    const { id } = req.params;
    const payload = req.body;
    const requesterRole = req.user?.role;

    const result = await UserService.updateUserStatusOrRole(
      id,
      payload,
      requesterRole
    );

    sendResponse(res, {
      success: true,
      statusCode: 200,
      message: "User status or role updated successfully",
      data: result,
    });
  }
);

const changePassword = catchAsync(async (req: Request, res: Response) => {
  const { userId } = req.user as JwtPayload;
  const { oldPassword, newPassword } = req.body;

  const result = await UserService.changePasswordIntoDB(
    userId,
    oldPassword,
    newPassword
  );

  sendResponse(res, {
    success: true,
    statusCode: 200,
    message: result.message,
  });
});

const forgetPassword = catchAsync(async (req: Request, res: Response) => {
  const { email } = req.body;

  const result = await UserService.forgetPasswordFromDB(email);

  sendResponse(res, {
    success: true,
    statusCode: 200,
    message: result.message,
  });
});

const resetPassword = catchAsync(async (req: Request, res: Response) => {
  const { token, newPassword } = req.body;

  const result = await UserService.resetPasswordIntoDB(token, newPassword);

  sendResponse(res, {
    success: true,
    statusCode: 200,
    message: result.message,
  });
});

export const UserControllers = {
  registration,
  login,
  refreshToken,
  myProfile,
  updateMyProfile,
  createUserBySuperAdmin,
  getAllUsers,
  updateUserStatusOrRole,
  changePassword,
  forgetPassword,
  resetPassword,
};
