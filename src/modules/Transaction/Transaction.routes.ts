import express from "express";
import authGuard from "../../middlewares/authGuard";
import validateRequest from "../../middlewares/validateRequest";
import { ALL_USER_ROLES } from "../User/User.constant";
import { TransactionControllers } from "./Transaction.controllers";
import { TransactionValidationSchemas } from "./Transaction.validations";

const router = express.Router();

router.post(
  "/",
  authGuard(...ALL_USER_ROLES),
  validateRequest(TransactionValidationSchemas.createTransaction),
  TransactionControllers.createTransaction
);

router.get(
  "/",
  authGuard(...ALL_USER_ROLES),
  TransactionControllers.getAllTransactions
);

router.get(
  "/:id",
  authGuard(...ALL_USER_ROLES),
  TransactionControllers.getSingleTransaction
);

router.patch(
  "/:id",
  authGuard(...ALL_USER_ROLES),
  validateRequest(TransactionValidationSchemas.updateTransaction),
  TransactionControllers.updateTransaction
);

router.delete(
  "/:id",
  authGuard(...ALL_USER_ROLES),
  TransactionControllers.deleteTransaction
);

export const TransactionRoutes = router;
