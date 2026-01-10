import { JwtPayload } from "jsonwebtoken";
import AppError from "../../utils/errors/AppError";
import mongooseQueryBuilder from "../../utils/mongooseQueryBuilder";
import { IAccount } from "./Account.interface";
import { Account } from "./Account.model";

const createAccountIntoDB = async (payload: IAccount, user: JwtPayload) => {
  // Optionally check if userId is same as logged-in user, or admin logic here
  payload.userId = user.userId;

  // Check for duplicate accounts by user + accountTypeId (optional)
  const existing = await Account.findOne({
    userId: payload.userId,
    accountTypeId: payload.accountTypeId,
  });
  if (existing) {
    throw new AppError(
      409,
      "Account with this type already exists for the user"
    );
  }

  const newAccount = await Account.create(payload);
  return newAccount;
};

const getAllAccountsFromDB = async (
  userId: string,
  query: Record<string, unknown>
) => {
  const baseQuery = Account.find({ userId }).populate(
    "accountTypeId",
    "name type iconUrl"
  );

  const queryBuilder = new mongooseQueryBuilder(baseQuery, query)
    .search(["initialAmount"])
    .filter()
    .sort()
    .paginate()
    .fields();

  const finalQuery = queryBuilder.build();
  const result = await finalQuery;
  const { total, totalPage } = await queryBuilder.countTotal();

  const metaData = {
    total,
    totalPage,
    page: Number(query.page) || 1,
    limit: Number(query.limit) || 10,
  };

  return {
    meta: metaData,
    data: result,
  };
};

const getSingleAccountFromDB = async (userId: string, id: string) => {
  const account = await Account.findOne({ _id: id, userId }).populate(
    "accountTypeId",
    "name type iconUrl"
  );
  if (!account) {
    throw new AppError(404, "Account not found");
  }
  return account;
};

const updateAccountIntoDB = async (
  id: string,
  payload: Partial<IAccount>,
  userId: string
) => {
  // Step 1: Find account with ownership check in a single query
  const account = await Account.findOne({ _id: id, userId });
  if (!account) {
    throw new AppError(404, "Account not found or access denied");
  }

  // Step 2: Prevent duplicate account type for same user
  if (payload.accountTypeId) {
    const duplicateExists = await Account.exists({
      userId,
      accountTypeId: payload.accountTypeId,
      _id: { $ne: id },
    });
    if (duplicateExists) {
      throw new AppError(409, "Another account with this type already exists");
    }
  }

  // Step 3: Update fields
  Object.assign(account, payload);
  await account.save();

  return account;
};

const deleteAccountIntoDB = async (userId: string, accountId: string) => {
  const deletedAccount = await Account.findOneAndDelete({
    _id: accountId,
    userId,
  });

  if (!deletedAccount) {
    throw new AppError(404, "Account not found or not owned by you");
  }
  return deletedAccount;
};

export const AccountServices = {
  createAccountIntoDB,
  getAllAccountsFromDB,
  getSingleAccountFromDB,
  updateAccountIntoDB,
  deleteAccountIntoDB,
};
