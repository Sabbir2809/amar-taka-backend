import { Request, Response } from "express";
import { JwtPayload } from "jsonwebtoken";
import catchAsync from "../../utils/catchAsync";
import sendResponse from "../../utils/sendResponse";
import { AnalyticsServices } from "./Analytics.services";

const categoryWiseIncome = catchAsync(async (req: Request, res: Response) => {
  const { userId } = req.user as JwtPayload;
  const year = req.query.year ? parseInt(req.query.year as string) : undefined;
  const month = req.query.month
    ? parseInt(req.query.month as string)
    : undefined;

  const result = await AnalyticsServices.getCategoryWiseIncome(
    userId,
    year,
    month
  );

  sendResponse(res, {
    success: true,
    statusCode: 200,
    message: "Category-wise income fetched successfully",
    data: result,
  });
});

const categoryWiseExpense = catchAsync(async (req: Request, res: Response) => {
  const { userId } = req.user as JwtPayload;
  const year = req.query.year ? parseInt(req.query.year as string) : undefined;
  const month = req.query.month
    ? parseInt(req.query.month as string)
    : undefined;

  const result = await AnalyticsServices.getCategoryWiseExpense(
    userId,
    year,
    month
  );

  sendResponse(res, {
    success: true,
    statusCode: 200,
    message: "Category-wise expense fetched successfully",
    data: result,
  });
});

const expenseFlow = catchAsync(async (req: Request, res: Response) => {
  const { userId } = req.user as JwtPayload;
  const year = req.query.year ? parseInt(req.query.year as string) : undefined;
  const month = req.query.month
    ? parseInt(req.query.month as string)
    : undefined;

  const result = await AnalyticsServices.getExpenseFlow(userId, year, month);

  sendResponse(res, {
    success: true,
    statusCode: 200,
    message: "Expense flow fetched successfully",
    data: result,
  });
});

const incomeFlow = catchAsync(async (req: Request, res: Response) => {
  const { userId } = req.user as JwtPayload;
  const year = req.query.year ? parseInt(req.query.year as string) : undefined;
  const month = req.query.month
    ? parseInt(req.query.month as string)
    : undefined;

  const result = await AnalyticsServices.getIncomeFlow(userId, year, month);

  sendResponse(res, {
    success: true,
    statusCode: 200,
    message: "Income flow fetched successfully",
    data: result,
  });
});

const accountAnalysis = catchAsync(async (req: Request, res: Response) => {
  const { userId } = req.user as JwtPayload;
  const year = req.query.year ? parseInt(req.query.year as string) : undefined;
  const month = req.query.month
    ? parseInt(req.query.month as string)
    : undefined;

  const result = await AnalyticsServices.getAccountAnalysis(
    userId,
    year,
    month
  );

  sendResponse(res, {
    success: true,
    statusCode: 200,
    message: "Account analysis fetched successfully",
    data: result,
  });
});

const getMonthlySummary = catchAsync(async (req: Request, res: Response) => {
  const { userId } = req.user as JwtPayload;
  const year = req.query.year ? parseInt(req.query.year as string) : undefined;
  const month = req.query.month
    ? parseInt(req.query.month as string)
    : undefined;

  const result = await AnalyticsServices.getMonthlySummaryFromDB(
    userId,
    year,
    month
  );

  sendResponse(res, {
    success: true,
    statusCode: 200,
    message: "Monthly summary fetched successfully",
    data: result,
  });
});

export const AnalyticsControllers = {
  categoryWiseIncome,
  categoryWiseExpense,
  expenseFlow,
  incomeFlow,
  accountAnalysis,
  getMonthlySummary,
};
