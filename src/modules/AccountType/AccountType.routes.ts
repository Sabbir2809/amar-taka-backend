import express, { NextFunction, Request, Response } from "express";
import authGuard from "../../middlewares/authGuard";
import validateRequest from "../../middlewares/validateRequest";
import { upload } from "../../utils/sendImageToCloudinary";
import { ALL_USER_ROLES, USER_ROLES } from "../User/User.constant";
import { AccountTypeControllers } from "./AccountType.controllers";
import { AccountTypeValidationSchemas } from "./AccountType.validations";

const router = express.Router();

router.post(
  "/",
  authGuard(USER_ROLES.super_admin, USER_ROLES.admin),
  upload.single("file"),
  (req: Request, res: Response, next: NextFunction) => {
    req.body = JSON.parse(req.body.data);
    next();
  },
  validateRequest(AccountTypeValidationSchemas.createAccountType),
  AccountTypeControllers.createAccountType
);

router.get(
  "/",
  authGuard(...ALL_USER_ROLES),
  AccountTypeControllers.getAllAccounts
);

router.get(
  "/:id",
  authGuard(...ALL_USER_ROLES),
  AccountTypeControllers.getSingleAccountType
);

router.patch(
  "/:id",
  authGuard(USER_ROLES.super_admin, USER_ROLES.admin),
  upload.single("file"),
  (req: Request, res: Response, next: NextFunction) => {
    req.body = JSON.parse(req.body.data);
    next();
  },
  validateRequest(AccountTypeValidationSchemas.updateAccountType),
  AccountTypeControllers.updateAccountType
);

router.patch(
  "/:id/status",
  authGuard(USER_ROLES.admin, USER_ROLES.super_admin),
  AccountTypeControllers.updateAccountTypeStatus
);

router.delete(
  "/:id",
  authGuard(USER_ROLES.admin, USER_ROLES.super_admin),
  AccountTypeControllers.deleteAccountType
);

export const AccountTypeRoutes = router;
