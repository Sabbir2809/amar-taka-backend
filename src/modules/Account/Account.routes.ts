import express from "express";
import authGuard from "../../middlewares/authGuard";
import validateRequest from "../../middlewares/validateRequest";
import { ALL_USER_ROLES } from "../User/User.constant";
import { AccountControllers } from "./Account.controllers";
import { AccountValidationSchemas } from "./Account.validations";

const router = express.Router();

router.post(
  "/",
  authGuard(...ALL_USER_ROLES),
  validateRequest(AccountValidationSchemas.createAccount),
  AccountControllers.createAccount
);

router.get(
  "/",
  authGuard(...ALL_USER_ROLES),
  AccountControllers.getAllAccounts
);

router.get(
  "/:id",
  authGuard(...ALL_USER_ROLES),
  AccountControllers.getSingleAccount
);

router.patch(
  "/:id",
  authGuard(...ALL_USER_ROLES),
  validateRequest(AccountValidationSchemas.updateAccount),
  AccountControllers.updateAccount
);

router.delete(
  "/:id",
  authGuard(...ALL_USER_ROLES),
  AccountControllers.deleteAccount
);

export const AccountRoutes = router;
