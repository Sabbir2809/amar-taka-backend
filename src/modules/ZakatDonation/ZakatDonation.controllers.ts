import { Request, Response } from "express";
import { JwtPayload } from "jsonwebtoken";
import catchAsync from "../../utils/catchAsync";
import sendResponse from "../../utils/sendResponse";
import { ZakatDonationServices } from "./ZakatDonation.services";

const createZakatDonation = catchAsync(async (req: Request, res: Response) => {
  const user = req.user as JwtPayload;

  const result = await ZakatDonationServices.createZakatDonationIntoDB(
    req.body,
    user
  );

  sendResponse(res, {
    success: true,
    statusCode: 201,
    message: "Zakat/Donation created successfully",
    data: result,
  });
});

const getAllZakatDonations = catchAsync(async (req: Request, res: Response) => {
  const result = await ZakatDonationServices.getAllZakatDonationsFromDB(
    req.query
  );

  sendResponse(res, {
    success: true,
    statusCode: 200,
    message: "Zakat/Donations fetched successfully",
    meta: result.meta,
    data: result.data,
  });
});

const getSingleZakatDonation = catchAsync(
  async (req: Request, res: Response) => {
    const result = await ZakatDonationServices.getSingleZakatDonationFromDB(
      req.params.id
    );

    sendResponse(res, {
      success: true,
      statusCode: 200,
      message: "Zakat/Donation fetched successfully",
      data: result,
    });
  }
);

const updateZakatDonation = catchAsync(async (req: Request, res: Response) => {
  const user = req.user as JwtPayload;

  const result = await ZakatDonationServices.updateZakatDonationIntoDB(
    req.params.id,
    req.body,
    user
  );

  sendResponse(res, {
    success: true,
    statusCode: 200,
    message: "Zakat/Donation updated successfully",
    data: result,
  });
});

const deleteZakatDonation = catchAsync(async (req: Request, res: Response) => {
  await ZakatDonationServices.deleteZakatDonationIntoDB(req.params.id);

  sendResponse(res, {
    success: true,
    statusCode: 200,
    message: "Zakat/Donation deleted successfully",
    data: null,
  });
});

export const ZakatDonationControllers = {
  createZakatDonation,
  getAllZakatDonations,
  getSingleZakatDonation,
  updateZakatDonation,
  deleteZakatDonation,
};
