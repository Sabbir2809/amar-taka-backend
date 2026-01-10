import express from "express";
import authGuard from "../../middlewares/authGuard";
import validateRequest from "../../middlewares/validateRequest";
import { ALL_USER_ROLES } from "../User/User.constant";
import { ZakatDonationControllers } from "./ZakatDonation.controllers";
import { ZakatDonationValidationSchemas } from "./ZakatDonation.validations";

const router = express.Router();

router.post(
  "/",
  authGuard(...ALL_USER_ROLES),
  validateRequest(ZakatDonationValidationSchemas.createZakatDonation),
  ZakatDonationControllers.createZakatDonation
);

router.get(
  "/",
  authGuard(...ALL_USER_ROLES),
  ZakatDonationControllers.getAllZakatDonations
);

router.get(
  "/:id",
  authGuard(...ALL_USER_ROLES),
  ZakatDonationControllers.getSingleZakatDonation
);

router.patch(
  "/:id",
  authGuard(...ALL_USER_ROLES),
  validateRequest(ZakatDonationValidationSchemas.updateZakatDonation),
  ZakatDonationControllers.updateZakatDonation
);

router.delete(
  "/:id",
  authGuard(...ALL_USER_ROLES),
  ZakatDonationControllers.deleteZakatDonation
);

export const ZakatDonationRoutes = router;
