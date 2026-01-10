import { Request, Response } from "express";
import { JwtPayload } from "jsonwebtoken";
import catchAsync from "../../utils/catchAsync";
import sendResponse from "../../utils/sendResponse";
import { AccountTypeServices } from "./AccountType.services";

const createAccountType = catchAsync(async (req: Request, res: Response) => {
  const user = req.user as JwtPayload;

  const result = await AccountTypeServices.createAccountTypeIntoDB(
    req.file,
    req.body,
    user
  );

  sendResponse(res, {
    success: true,
    statusCode: 201,
    message: "AccountType created successfully",
    data: result,
  });
});

const getAllAccounts = catchAsync(async (req: Request, res: Response) => {
  const result = await AccountTypeServices.getAllAccountTypeFromDB(req.query);

  sendResponse(res, {
    success: true,
    statusCode: 200,
    message: "All categories fetched successfully",
    meta: result.meta,
    data: result.data,
  });
});

const getSingleAccountType = catchAsync(async (req: Request, res: Response) => {
  const result = await AccountTypeServices.getSingleAccountTypeFromDB(
    req.params.id
  );

  sendResponse(res, {
    success: true,
    statusCode: 200,
    message: "AccountType fetched successfully",
    data: result,
  });
});

const updateAccountType = catchAsync(async (req: Request, res: Response) => {
  const user = req.user as JwtPayload;

  const result = await AccountTypeServices.updateAccountTypeIntoDB(
    req.params.id,
    user,
    req.body,
    req.file
  );

  sendResponse(res, {
    success: true,
    statusCode: 200,
    message: "AccountType updated successfully",
    data: result,
  });
});

const deleteAccountType = catchAsync(async (req: Request, res: Response) => {
  await AccountTypeServices.deleteAccountTypeIntoDB(req.params.id);

  sendResponse(res, {
    success: true,
    statusCode: 200,
    message: "AccountType deleted successfully",
  });
});

const updateAccountTypeStatus = catchAsync(
  async (req: Request, res: Response) => {
    const { status } = req.body;

    const result = await AccountTypeServices.updateAccountTypeStatusIntoDB(
      req.params.id,
      status
    );

    sendResponse(res, {
      success: true,
      statusCode: 200,
      message: "AccountType status updated successfully",
      data: result,
    });
  }
);

export const AccountTypeControllers = {
  createAccountType,
  getAllAccounts,
  getSingleAccountType,
  updateAccountType,
  deleteAccountType,
  updateAccountTypeStatus,
};
