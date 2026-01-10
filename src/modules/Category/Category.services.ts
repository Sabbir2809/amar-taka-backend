import { v2 as cloudinary } from "cloudinary";
import { JwtPayload } from "jsonwebtoken";
import mongoose from "mongoose";
import { CloudinaryImage } from "../../utils";
import AppError from "../../utils/errors/AppError";
import mongooseQueryBuilder from "../../utils/mongooseQueryBuilder";
import { sendImageToCloudinary } from "../../utils/sendImageToCloudinary";
import { ICategory } from "./Category.interface";
import { Category } from "./Category.model";

const createCategoryIntoDB = async (
  file: Express.Multer.File | undefined,
  payload: ICategory,
  user: JwtPayload
) => {
  const { name, type } = payload;

  // Check for duplicate (case-insensitive)
  const existingCategory = await Category.findOne({
    name: { $regex: new RegExp(`^${name.trim()}$`, "i") },
    type,
  });

  if (existingCategory) {
    throw new AppError(
      409,
      `Category "${name}" already exists for type "${type}"`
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

    const [newCategory] = await Category.create([payload], { session });

    await session.commitTransaction();
    session.endSession();
    return newCategory;
  } catch (error) {
    await session.abortTransaction();
    session.endSession();
    throw new AppError(400, "Failed to Create Category");
  }
};

const getAllCategoriesFromDB = async (query: Record<string, unknown>) => {
  const baseQuery = Category.find();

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

const getSingleCategoryFromDB = async (id: string) => {
  const category = await Category.findById(id);
  if (!category) {
    throw new AppError(404, "Category not found");
  }
  return category;
};

const updateCategoryIntoDB = async (
  id: string,
  user: JwtPayload,
  payload: Partial<ICategory>,
  file?: Express.Multer.File
) => {
  const existingCategory = await Category.findById(id);
  if (!existingCategory) {
    throw new AppError(404, "Category not found");
  }

  const session = await mongoose.startSession();
  try {
    session.startTransaction();

    if (file?.path) {
      const imageName = (payload.name || existingCategory.name)
        .trim()
        .replace(/\s+/g, "_");
      const iconUrl = await sendImageToCloudinary(imageName, file.path);
      payload.iconUrl = (iconUrl as CloudinaryImage).secure_url;
    }

    payload.createdBy = user.userId;

    const updatedCategory = await Category.findByIdAndUpdate(
      id,
      { $set: payload },
      { new: true, session }
    );
    await session.commitTransaction();
    session.endSession();

    return updatedCategory;
  } catch (error) {
    await session.abortTransaction();
    session.endSession();
    throw new AppError(400, "Failed to Update Category");
  }
};

const deleteCategoryIntoDB = async (id: string) => {
  const category = await Category.findById(id);
  if (!category) {
    throw new AppError(404, "Category not found");
  }

  if (category.iconUrl) {
    const publicId = category.iconUrl.split("/").slice(-1)[0].split(".")[0];

    await cloudinary.uploader.destroy(publicId);
  }

  const deletedCategory = await Category.findByIdAndDelete(id);
  return deletedCategory;
};

const updateCategoryStatusIntoDB = async (id: string, status: boolean) => {
  const category = await Category.findById(id);

  if (!category) {
    throw new AppError(404, "Category not found");
  }

  category.status = status;
  await category.save();

  return category;
};

export const CategoryServices = {
  createCategoryIntoDB,
  getAllCategoriesFromDB,
  getSingleCategoryFromDB,
  updateCategoryIntoDB,
  deleteCategoryIntoDB,
  updateCategoryStatusIntoDB,
};
