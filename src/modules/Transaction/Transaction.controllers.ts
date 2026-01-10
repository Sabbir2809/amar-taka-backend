import { Request, Response } from "express";
import { JwtPayload } from "jsonwebtoken";
import catchAsync from "../../utils/catchAsync";
import sendResponse from "../../utils/sendResponse";
import { TransactionServices } from "./Transaction.services";

const createTransaction = catchAsync(async (req: Request, res: Response) => {
  const user = req.user as JwtPayload;

  const result = await TransactionServices.createTransactionIntoDB(
    req.body,
    user
  );

  sendResponse(res, {
    success: true,
    statusCode: 201,
    message: "Transaction created successfully",
    data: result,
  });
});

const getAllTransactions = catchAsync(async (req: Request, res: Response) => {
  const user = req.user as JwtPayload;

  const result = await TransactionServices.getAllTransactionsFromDB(
    req.query,
    user
  );

  sendResponse(res, {
    success: true,
    statusCode: 200,
    message: "Transactions fetched successfully",
    meta: result.meta,
    data: result.data,
  });
});

const getSingleTransaction = catchAsync(async (req: Request, res: Response) => {
  const user = req.user as JwtPayload;

  const result = await TransactionServices.getSingleTransactionFromDB(
    req.params.id,
    user
  );

  sendResponse(res, {
    success: true,
    statusCode: 200,
    message: "Transaction fetched successfully",
    data: result,
  });
});

const updateTransaction = catchAsync(async (req: Request, res: Response) => {
  const user = req.user as JwtPayload;

  const result = await TransactionServices.updateTransactionIntoDB(
    req.params.id,
    req.body,
    user
  );

  sendResponse(res, {
    success: true,
    statusCode: 200,
    message: "Transaction updated successfully",
    data: result,
  });
});

const deleteTransaction = catchAsync(async (req: Request, res: Response) => {
  const user = req.user as JwtPayload;

  await TransactionServices.deleteTransactionIntoDB(req.params.id, user);

  sendResponse(res, {
    success: true,
    statusCode: 200,
    message: "Transaction deleted successfully",
  });
});

export const TransactionControllers = {
  createTransaction,
  getAllTransactions,
  getSingleTransaction,
  updateTransaction,
  deleteTransaction,
};
