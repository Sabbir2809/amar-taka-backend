import { Router } from "express";
import authGuard from "../../middlewares/authGuard";
import { ALL_USER_ROLES } from "./../User/User.constant";
import { AnalyticsControllers } from "./Analytics.controllers";

const router = Router();

router.get(
  "/category-wise-income",
  authGuard(...ALL_USER_ROLES),
  AnalyticsControllers.categoryWiseIncome
);

router.get(
  "/category-wise-expense",
  authGuard(...ALL_USER_ROLES),
  AnalyticsControllers.categoryWiseExpense
);

router.get(
  "/expense-flow",
  authGuard(...ALL_USER_ROLES),
  AnalyticsControllers.expenseFlow
);

router.get(
  "/income-flow",
  authGuard(...ALL_USER_ROLES),
  AnalyticsControllers.incomeFlow
);

router.get(
  "/",
  authGuard(...ALL_USER_ROLES),
  AnalyticsControllers.accountAnalysis
);

router.get(
  "/summary/monthly",
  authGuard(...ALL_USER_ROLES),
  AnalyticsControllers.getMonthlySummary
);

export const AnalyticsRoutes = router;
