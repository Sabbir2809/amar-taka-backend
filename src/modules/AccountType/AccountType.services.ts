import { v2 as cloudinary } from "cloudinary";
import { JwtPayload } from "jsonwebtoken";
import mongoose from "mongoose";
import { CloudinaryImage } from "../../utils";
import AppError from "../../utils/errors/AppError";
import mongooseQueryBuilder from "../../utils/mongooseQueryBuilder";
import { sendImageToCloudinary } from "../../utils/sendImageToCloudinary";
import { IAccountType } from "./AccountType.interface";
import { AccountType } from "./AccountType.model";

const createAccountTypeIntoDB = async (
  file: Express.Multer.File | undefined,
  payload: IAccountType,
  user: JwtPayload
) => {
  const name = payload.name.trim();
  const type = payload.type;

  const existingAccountType = await AccountType.findOne({
    name: { $regex: new RegExp(`^${name}$`, "i") },
    type,
  });

  if (existingAccountType) {
    throw new AppError(
      409,
      `AccountType "${name}" already exists for type "${type}"`
    );
  }

  const session = await mongoose.startSession();
  try {
    session.startTransaction();

    if (file?.path) {
      const imageName = name.replace(/\s+/g, "_");
      const iconUrl = await sendImageToCloudinary(imageName, file.path);
      payload.iconUrl = (iconUrl as CloudinaryImage).secure_url;
    }

    payload.name = name;
    payload.createdBy = user.userId;

    const [newAccountType] = await AccountType.create([payload], { session });

    await session.commitTransaction();
    session.endSession();
    return newAccountType;
  } catch (error) {
    await session.abortTransaction();
    session.endSession();
    throw new AppError(400, "Failed to create AccountType");
  }
};

const getAllAccountTypeFromDB = async (query: Record<string, unknown>) => {
  const baseQuery = AccountType.find();

  const queryBuilder = new mongooseQueryBuilder(baseQuery, query)
    .search(["name", "type"])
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

const getSingleAccountTypeFromDB = async (id: string) => {
  const category = await AccountType.findById(id);
  if (!category) {
    throw new AppError(404, "AccountType not found");
  }
  return category;
};

const updateAccountTypeIntoDB = async (
  id: string,
  user: JwtPayload,
  payload: Partial<IAccountType>,
  file?: Express.Multer.File
) => {
  const existingAccountType = await AccountType.findById(id);
  if (!existingAccountType) {
    throw new AppError(404, "AccountType not found");
  }

  // Duplicate check on name + type if name or type is updated
  if (payload.name || payload.type) {
    const nameToCheck = (payload.name || existingAccountType.name).trim();
    const typeToCheck = payload.type || existingAccountType.type;

    const duplicate = await AccountType.findOne({
      _id: { $ne: id },
      name: { $regex: new RegExp(`^${nameToCheck}$`, "i") },
      type: typeToCheck,
    });
    if (duplicate) {
      throw new AppError(
        409,
        `AccountType "${nameToCheck}" already exists for type "${typeToCheck}"`
      );
    }
    if (payload.name) payload.name = nameToCheck;
  }

  const session = await mongoose.startSession();
  try {
    session.startTransaction();

    if (file?.path) {
      const imageName = (payload.name || existingAccountType.name)
        .trim()
        .replace(/\s+/g, "_");
      const iconUrl = await sendImageToCloudinary(imageName, file.path);
      payload.iconUrl = (iconUrl as CloudinaryImage).secure_url;
    }

    payload.createdBy = existingAccountType.createdBy;

    const updatedAccountType = await AccountType.findByIdAndUpdate(
      id,
      { $set: payload },
      { new: true, session }
    );
    await session.commitTransaction();
    session.endSession();

    return updatedAccountType;
  } catch (error) {
    await session.abortTransaction();
    session.endSession();
    throw new AppError(400, "Failed to update AccountType");
  }
};

const deleteAccountTypeIntoDB = async (id: string) => {
  const category = await AccountType.findById(id);
  if (!category) {
    throw new AppError(404, "AccountType not found");
  }

  if (category.iconUrl) {
    const parts = category.iconUrl.split("/");
    const fileName = parts.pop() || "";
    const folder = parts
      .slice(parts.findIndex((p) => p === "upload") + 1)
      .join("/");
    const publicId = `${folder.replace(/\/$/, "")}/${fileName.split(".")[0]}`;

    await cloudinary.uploader.destroy(publicId);
  }

  const deletedAccountType = await AccountType.findByIdAndDelete(id);
  return deletedAccountType;
};

const updateAccountTypeStatusIntoDB = async (id: string, status: boolean) => {
  const category = await AccountType.findById(id);

  if (!category) {
    throw new AppError(404, "AccountType not found");
  }

  category.status = status;
  await category.save();

  return category;
};

export const AccountTypeServices = {
  createAccountTypeIntoDB,
  getAllAccountTypeFromDB,
  getSingleAccountTypeFromDB,
  updateAccountTypeIntoDB,
  deleteAccountTypeIntoDB,
  updateAccountTypeStatusIntoDB,
};
