import mongoose from "mongoose";
import { Transaction } from "../Transaction/Transaction.model";

const ObjectId = mongoose.Types.ObjectId;

// Category-wise Income Overview (with year & month filter)
const getCategoryWiseIncome = async (
  userId: string,
  year?: number,
  month?: number
) => {
  const match: any = { userId: new ObjectId(userId), type: "INCOME" };
  if (year && month) {
    match.date = {
      $gte: new Date(year, month - 1, 1),
      $lt: new Date(year, month, 1),
    };
  }

  return Transaction.aggregate([
    { $match: match },
    { $group: { _id: "$categoryId", totalIncome: { $sum: "$amount" } } },
    {
      $lookup: {
        from: "categories",
        localField: "_id",
        foreignField: "_id",
        as: "category",
      },
    },
    { $unwind: "$category" },
    {
      $project: {
        _id: 0,
        categoryName: "$category.name",
        totalIncome: 1,
      },
    },
  ]);
};

// Category-wise Expense Overview (with year & month filter)
const getCategoryWiseExpense = async (
  userId: string,
  year?: number,
  month?: number
) => {
  const match: any = { userId: new ObjectId(userId), type: "EXPENSE" };
  if (year && month) {
    match.date = {
      $gte: new Date(year, month - 1, 1),
      $lt: new Date(year, month, 1),
    };
  }

  return Transaction.aggregate([
    { $match: match },
    { $group: { _id: "$categoryId", totalExpense: { $sum: "$amount" } } },
    {
      $lookup: {
        from: "categories",
        localField: "_id",
        foreignField: "_id",
        as: "category",
      },
    },
    { $unwind: "$category" },
    {
      $project: {
        _id: 0,
        categoryId: "$category._id",
        categoryName: "$category.name",
        totalExpense: 1,
      },
    },
  ]);
};

// Daily Expense Flow
const getExpenseFlow = async (
  userId: string,
  year?: number,
  month?: number
) => {
  const match: any = { userId: new ObjectId(userId), type: "EXPENSE" };
  if (year && month) {
    match.date = {
      $gte: new Date(year, month - 1, 1),
      $lt: new Date(year, month, 1),
    };
  }

  return Transaction.aggregate([
    { $match: match },
    {
      $group: {
        _id: {
          year: { $year: "$date" },
          month: { $month: "$date" },
          day: { $dayOfMonth: "$date" },
        },
        totalExpense: { $sum: "$amount" },
      },
    },
    {
      $project: {
        _id: 0,
        date: {
          $dateFromParts: {
            year: "$_id.year",
            month: "$_id.month",
            day: "$_id.day",
          },
        },
        totalExpense: 1,
      },
    },
    { $sort: { date: 1 } },
  ]);
};

// Daily Income Flow
const getIncomeFlow = async (userId: string, year?: number, month?: number) => {
  const match: any = { userId: new ObjectId(userId), type: "INCOME" };
  if (year && month) {
    match.date = {
      $gte: new Date(year, month - 1, 1),
      $lt: new Date(year, month, 1),
    };
  }

  return Transaction.aggregate([
    { $match: match },
    {
      $group: {
        _id: {
          year: { $year: "$date" },
          month: { $month: "$date" },
          day: { $dayOfMonth: "$date" },
        },
        totalIncome: { $sum: "$amount" },
      },
    },
    {
      $project: {
        _id: 0,
        date: {
          $dateFromParts: {
            year: "$_id.year",
            month: "$_id.month",
            day: "$_id.day",
          },
        },
        totalIncome: 1,
      },
    },
    { $sort: { date: 1 } },
  ]);
};

// Account Analysis (Income & Expense)
const getAccountAnalysis = async (
  userId: string,
  year?: number,
  month?: number
) => {
  const match: any = {
    userId: new ObjectId(userId),
    type: { $in: ["INCOME", "EXPENSE"] },
  };
  if (year && month) {
    match.date = {
      $gte: new Date(year, month - 1, 1),
      $lt: new Date(year, month, 1),
    };
  }

  return Transaction.aggregate([
    { $match: match },
    {
      $group: {
        _id: {
          $cond: [
            { $eq: ["$type", "INCOME"] },
            "$toAccountId",
            "$fromAccountId",
          ],
        },
        totalIncome: {
          $sum: { $cond: [{ $eq: ["$type", "INCOME"] }, "$amount", 0] },
        },
        totalExpense: {
          $sum: { $cond: [{ $eq: ["$type", "EXPENSE"] }, "$amount", 0] },
        },
      },
    },
    {
      $lookup: {
        from: "accounts",
        localField: "_id",
        foreignField: "_id",
        as: "account",
      },
    },
    { $unwind: "$account" },
    {
      $project: {
        _id: 0,
        accountId: "$account._id",
        accountName: "$account.name",
        totalIncome: 1,
        totalExpense: 1,
        netBalance: { $subtract: ["$totalIncome", "$totalExpense"] },
      },
    },
  ]);
};

// Monthly Summary
const getMonthlySummaryFromDB = async (
  userId: string,
  year?: number,
  month?: number
) => {
  const now = new Date();
  const y = year || now.getFullYear();
  const m = month || now.getMonth() + 1;

  const result = await Transaction.aggregate([
    {
      $match: {
        userId: new ObjectId(userId),
        date: {
          $gte: new Date(y, m - 1, 1),
          $lt: new Date(y, m, 1),
        },
      },
    },
    {
      $group: {
        _id: null,
        income: {
          $sum: { $cond: [{ $eq: ["$type", "INCOME"] }, "$amount", 0] },
        },
        expense: {
          $sum: { $cond: [{ $eq: ["$type", "EXPENSE"] }, "$amount", 0] },
        },
        transfer: {
          $sum: { $cond: [{ $eq: ["$type", "TRANSFER"] }, "$amount", 0] },
        },
      },
    },
    {
      $project: {
        _id: 0,
        year: y,
        month: m,
        income: 1,
        expense: 1,
        transfer: 1,
        balance: { $subtract: ["$income", "$expense"] },
      },
    },
  ]);

  return (
    result[0] || {
      year: y,
      month: m,
      income: 0,
      expense: 0,
      transfer: 0,
      balance: 0,
    }
  );
};

export const AnalyticsServices = {
  getCategoryWiseIncome,
  getCategoryWiseExpense,
  getExpenseFlow,
  getIncomeFlow,
  getAccountAnalysis,
  getMonthlySummaryFromDB,
};
