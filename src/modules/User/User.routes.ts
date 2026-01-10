import { Router } from "express";
import authGuard from "../../middlewares/authGuard";
import validateRequest from "../../middlewares/validateRequest";
import { ALL_USER_ROLES, USER_ROLES } from "./User.constant";
import { UserControllers } from "./User.controllers";
import { UserValidationSchemas } from "./User.validations";

const router = Router();

router.post(
  "/registration",
  validateRequest(UserValidationSchemas.register),
  UserControllers.registration
);

router.post(
  "/login",
  validateRequest(UserValidationSchemas.login),
  UserControllers.login
);

router.post(
  "/refresh-token",
  validateRequest(UserValidationSchemas.refreshToken),
  UserControllers.refreshToken
);

router.post(
  "/create",
  authGuard(USER_ROLES.super_admin),
  validateRequest(UserValidationSchemas.createUserBySuperAdmin),
  UserControllers.createUserBySuperAdmin
);

router.get(
  "/",
  authGuard(USER_ROLES.admin, USER_ROLES.super_admin),
  UserControllers.getAllUsers
);

router.patch(
  "/:id/status-role",
  authGuard(USER_ROLES.admin, USER_ROLES.super_admin),
  validateRequest(UserValidationSchemas.updateUserStatusOrRole),
  UserControllers.updateUserStatusOrRole
);

router.get(
  "/my-profile",
  authGuard(...ALL_USER_ROLES),
  UserControllers.myProfile
);

router.patch(
  "/my-profile/:id",
  authGuard(...ALL_USER_ROLES),
  validateRequest(UserValidationSchemas.updateProfile),
  UserControllers.updateMyProfile
);

router.post(
  "/change-password",
  authGuard(...ALL_USER_ROLES),
  validateRequest(UserValidationSchemas.changePassword),
  UserControllers.changePassword
);

router.post(
  "/forget-password",
  validateRequest(UserValidationSchemas.forgetPassword),
  UserControllers.forgetPassword
);

router.post(
  "/reset-password",
  validateRequest(UserValidationSchemas.resetPassword),
  UserControllers.resetPassword
);

export const UserRoutes = router;
