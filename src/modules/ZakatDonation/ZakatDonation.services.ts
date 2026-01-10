import { JwtPayload } from "jsonwebtoken";
import AppError from "../../utils/errors/AppError";
import mongooseQueryBuilder from "../../utils/mongooseQueryBuilder";
import { IZakatDonation } from "./ZakatDonation.interface";
import { ZakatDonation } from "./ZakatDonation.model";

const createZakatDonationIntoDB = async (
  payload: IZakatDonation,
  user: JwtPayload
) => {
  payload.userId = user.userId;

  const newRecord = await ZakatDonation.create(payload);
  return newRecord;
};

const getAllZakatDonationsFromDB = async (query: Record<string, unknown>) => {
  const baseQuery = ZakatDonation.find();

  const queryBuilder = new mongooseQueryBuilder(baseQuery, query)
    .search(["note"])
    .filter()
    .sort()
    .paginate()
    .fields();

  const finalQuery = queryBuilder.build();
  const result = await finalQuery;
  const { total, totalPage } = await queryBuilder.countTotal();

  return {
    meta: {
      total,
      totalPage,
      page: Number(query.page) || 1,
      limit: Number(query.limit) || 10,
    },
    data: result,
  };
};

const getSingleZakatDonationFromDB = async (id: string) => {
  const record = await ZakatDonation.findById(id);
  if (!record) {
    throw new AppError(404, "Zakat/Donation record not found");
  }
  return record;
};

const updateZakatDonationIntoDB = async (
  id: string,
  payload: Partial<IZakatDonation>,
  user: JwtPayload
) => {
  const record = await ZakatDonation.findById(id);
  if (!record) {
    throw new AppError(404, "Zakat/Donation record not found");
  }

  if (user.userId !== record.userId.toString()) {
    throw new AppError(403, "Not authorized to update this record");
  }

  Object.assign(record, payload);
  await record.save();

  return record;
};

const deleteZakatDonationIntoDB = async (id: string) => {
  const record = await ZakatDonation.findById(id);
  if (!record) {
    throw new AppError(404, "Zakat/Donation record not found");
  }
  await ZakatDonation.findByIdAndDelete(id);
  return;
};

export const ZakatDonationServices = {
  createZakatDonationIntoDB,
  getAllZakatDonationsFromDB,
  getSingleZakatDonationFromDB,
  updateZakatDonationIntoDB,
  deleteZakatDonationIntoDB,
};
