import express, { NextFunction, Request, Response } from "express";
import authGuard from "../../middlewares/authGuard";
import validateRequest from "../../middlewares/validateRequest";
import { upload } from "../../utils/sendImageToCloudinary";
import { ALL_USER_ROLES, USER_ROLES } from "../User/User.constant";
import { CategoryControllers } from "./Category.controllers";
import { CategoryValidationSchemas } from "./Category.validations";

const router = express.Router();

router.post(
  "/",
  authGuard(USER_ROLES.super_admin, USER_ROLES.admin),
  upload.single("file"),
  (req: Request, res: Response, next: NextFunction) => {
    req.body = JSON.parse(req.body.data);
    next();
  },
  validateRequest(CategoryValidationSchemas.createCategory),
  CategoryControllers.createCategory
);

router.get(
  "/",
  authGuard(...ALL_USER_ROLES),
  CategoryControllers.getAllCategories
);

router.get(
  "/:id",
  authGuard(...ALL_USER_ROLES),
  CategoryControllers.getSingleCategory
);

router.patch(
  "/:id",
  authGuard(USER_ROLES.super_admin, USER_ROLES.admin),
  upload.single("file"),
  (req: Request, res: Response, next: NextFunction) => {
    req.body = JSON.parse(req.body.data);
    next();
  },
  validateRequest(CategoryValidationSchemas.updateCategory),
  CategoryControllers.updateCategory
);

router.patch(
  "/:id/status",
  authGuard(USER_ROLES.admin, USER_ROLES.super_admin),
  CategoryControllers.updateCategoryStatus
);

router.delete(
  "/:id",
  authGuard(USER_ROLES.admin, USER_ROLES.super_admin),
  CategoryControllers.deleteCategory
);

export const CategoryRoutes = router;
