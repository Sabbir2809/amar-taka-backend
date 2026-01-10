import { Request, Response } from "express";
import { JwtPayload } from "jsonwebtoken";
import catchAsync from "../../utils/catchAsync";
import sendResponse from "../../utils/sendResponse";
import { AccountServices } from "./Account.services";

const createAccount = catchAsync(async (req: Request, res: Response) => {
  const user = req.user as JwtPayload;
  const result = await AccountServices.createAccountIntoDB(req.body, user);

  sendResponse(res, {
    success: true,
    statusCode: 201,
    message: "Account created successfully",
    data: result,
  });
});

const getAllAccounts = catchAsync(async (req: Request, res: Response) => {
  const { userId } = req.user as JwtPayload;
  const result = await AccountServices.getAllAccountsFromDB(userId, req.query);

  sendResponse(res, {
    success: true,
    statusCode: 200,
    message: "Accounts fetched successfully",
    meta: result.meta,
    data: result.data,
  });
});

const getSingleAccount = catchAsync(async (req: Request, res: Response) => {
  const { userId } = req.user as JwtPayload;
  const result = await AccountServices.getSingleAccountFromDB(
    userId,
    req.params.id
  );

  sendResponse(res, {
    success: true,
    statusCode: 200,
    message: "Account fetched successfully",
    data: result,
  });
});

const updateAccount = catchAsync(async (req: Request, res: Response) => {
  const { userId } = req.user as JwtPayload;

  const result = await AccountServices.updateAccountIntoDB(
    req.params.id,
    req.body,
    userId
  );

  sendResponse(res, {
    success: true,
    statusCode: 200,
    message: "Account updated successfully",
    data: result,
  });
});

const deleteAccount = catchAsync(async (req: Request, res: Response) => {
  const { userId } = req.user as JwtPayload;
  await AccountServices.deleteAccountIntoDB(userId, req.params.id);

  sendResponse(res, {
    success: true,
    statusCode: 200,
    message: "Account deleted successfully",
  });
});

export const AccountControllers = {
  createAccount,
  getAllAccounts,
  getSingleAccount,
  updateAccount,
  deleteAccount,
};
