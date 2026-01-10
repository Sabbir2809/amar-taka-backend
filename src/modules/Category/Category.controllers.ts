import { Request, Response } from "express";
import { JwtPayload } from "jsonwebtoken";
import catchAsync from "../../utils/catchAsync";
import sendResponse from "../../utils/sendResponse";
import { CategoryServices } from "./Category.services";

const createCategory = catchAsync(async (req: Request, res: Response) => {
  const user = req.user as JwtPayload;

  const result = await CategoryServices.createCategoryIntoDB(
    req.file,
    req.body,
    user
  );

  sendResponse(res, {
    success: true,
    statusCode: 201,
    message: "Category created successfully",
    data: result,
  });
});

const getAllCategories = catchAsync(async (req: Request, res: Response) => {
  const result = await CategoryServices.getAllCategoriesFromDB(req.query);

  sendResponse(res, {
    success: true,
    statusCode: 200,
    message: "All categories fetched successfully",
    meta: result.meta,
    data: result.data,
  });
});

const getSingleCategory = catchAsync(async (req: Request, res: Response) => {
  const result = await CategoryServices.getSingleCategoryFromDB(req.params.id);

  sendResponse(res, {
    success: true,
    statusCode: 200,
    message: "Category fetched successfully",
    data: result,
  });
});

const updateCategory = catchAsync(async (req: Request, res: Response) => {
  const user = req.user as JwtPayload;

  const result = await CategoryServices.updateCategoryIntoDB(
    req.params.id,
    user,
    req.body,
    req.file
  );

  sendResponse(res, {
    success: true,
    statusCode: 200,
    message: "Category updated successfully",
    data: result,
  });
});

const deleteCategory = catchAsync(async (req: Request, res: Response) => {
  await CategoryServices.deleteCategoryIntoDB(req.params.id);

  sendResponse(res, {
    success: true,
    statusCode: 200,
    message: "Category deleted successfully",
  });
});

const updateCategoryStatus = catchAsync(async (req: Request, res: Response) => {
  const { status } = req.body;

  const result = await CategoryServices.updateCategoryStatusIntoDB(
    req.params.id,
    status
  );

  sendResponse(res, {
    success: true,
    statusCode: 200,
    message: "Category status updated successfully",
    data: result,
  });
});

export const CategoryControllers = {
  createCategory,
  getAllCategories,
  getSingleCategory,
  updateCategory,
  deleteCategory,
  updateCategoryStatus,
};
