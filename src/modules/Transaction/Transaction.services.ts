import { JwtPayload } from "jsonwebtoken";
import mongoose, { Types } from "mongoose";
import AppError from "../../utils/errors/AppError";
import mongooseQueryBuilder from "../../utils/mongooseQueryBuilder";
import { Account } from "../Account/Account.model";
import { ITransaction } from "./Transaction.interface";
import { Transaction } from "./Transaction.model";

// Helper: adjust account balance
const adjustBalance = async (
  accountId: Types.ObjectId | null | undefined,
  amount: number,
  session: mongoose.ClientSession
) => {
  if (!accountId) return;
  const account = await Account.findById(accountId).session(session);
  if (!account) {
    throw new AppError(404, "Account not found");
  }
  account.initialAmount += amount;
  await account.save({ session });
};

const createTransactionIntoDB = async (
  payload: ITransaction,
  user: JwtPayload
) => {
  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    payload.userId = user.userId;

    // Validation based on type
    if (payload.type === "INCOME" && !payload.toAccountId) {
      throw new AppError(400, "toAccountId is required for INCOME type");
    }
    if (payload.type === "EXPENSE" && !payload.fromAccountId) {
      throw new AppError(400, "fromAccountId is required for EXPENSE type");
    }
    if (
      payload.type === "TRANSFER" &&
      (!payload.fromAccountId || !payload.toAccountId)
    ) {
      throw new AppError(
        400,
        "Both fromAccountId and toAccountId are required for TRANSFER type"
      );
    }
    if (
      (payload.type === "INCOME" || payload.type === "EXPENSE") &&
      !payload.categoryId
    ) {
      throw new AppError(
        400,
        "categoryId is required for INCOME or EXPENSE type"
      );
    }

    const transaction = await Transaction.create([payload], { session });

    // Adjust balances
    if (payload.type === "INCOME") {
      await adjustBalance(payload.toAccountId, payload.amount, session);
    } else if (payload.type === "EXPENSE") {
      await adjustBalance(payload.fromAccountId, -payload.amount, session);
    } else if (payload.type === "TRANSFER") {
      await adjustBalance(payload.fromAccountId, -payload.amount, session);
      await adjustBalance(payload.toAccountId, payload.amount, session);
    }

    await session.commitTransaction();
    session.endSession();
    return transaction[0];
  } catch (error) {
    await session.abortTransaction();
    session.endSession();
    throw error;
  }
};

const getAllTransactionsFromDB = async (
  query: Record<string, unknown>,
  user: JwtPayload
) => {
  const baseQuery = Transaction.find({ userId: user.userId });

  const queryBuilder = new mongooseQueryBuilder(baseQuery, query)
    .search(["note"])
    .filter()
    .sort()
    .paginate()
    .fields();

  const finalQuery = queryBuilder.build();

  const result = await finalQuery.populate([
    {
      path: "fromAccountId",
      select: "initialAmount accountTypeId",
      populate: {
        path: "accountTypeId",
        select: "name type iconUrl",
      },
    },
    {
      path: "toAccountId",
      select: "initialAmount accountTypeId",
      populate: {
        path: "accountTypeId",
        select: "name type iconUrl",
      },
    },
    {
      path: "categoryId",
      select: "name type iconUrl",
    },
  ]);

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

const getSingleTransactionFromDB = async (id: string, user: JwtPayload) => {
  const transaction = await Transaction.findOne({
    _id: id,
    userId: user.userId,
  }).populate([
    {
      path: "fromAccountId",
      select: "initialAmount accountTypeId",
      populate: {
        path: "accountTypeId",
        select: "name type iconUrl",
      },
    },
    {
      path: "toAccountId",
      select: "initialAmount accountTypeId",
      populate: {
        path: "accountTypeId",
        select: "name type iconUrl",
      },
    },
    {
      path: "categoryId",
      select: "name type iconUrl",
    },
  ]);

  if (!transaction) {
    throw new AppError(404, "Transaction Not Found!");
  }

  return transaction;
};

const updateTransactionIntoDB = async (
  id: string,
  payload: Partial<ITransaction>,
  user: JwtPayload
) => {
  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    const transaction = await Transaction.findOne({
      _id: id,
      userId: user.userId,
    }).session(session);

    if (!transaction) {
      throw new AppError(404, "Transaction not found or not owned by you");
    }

    // Reverse old balance effect
    if (transaction.type === "INCOME") {
      await adjustBalance(
        transaction.toAccountId,
        -transaction.amount,
        session
      );
    } else if (transaction.type === "EXPENSE") {
      await adjustBalance(
        transaction.fromAccountId,
        transaction.amount,
        session
      );
    } else if (transaction.type === "TRANSFER") {
      await adjustBalance(
        transaction.fromAccountId,
        transaction.amount,
        session
      );
      await adjustBalance(
        transaction.toAccountId,
        -transaction.amount,
        session
      );
    }

    // Update transaction fields
    Object.assign(transaction, payload);

    // Validate type after update
    if (transaction.type === "INCOME" && !transaction.toAccountId) {
      throw new AppError(400, "toAccountId is required for INCOME type");
    }
    if (transaction.type === "EXPENSE" && !transaction.fromAccountId) {
      throw new AppError(400, "fromAccountId is required for EXPENSE type");
    }
    if (
      transaction.type === "TRANSFER" &&
      (!transaction.fromAccountId || !transaction.toAccountId)
    ) {
      throw new AppError(
        400,
        "Both fromAccountId and toAccountId are required for TRANSFER type"
      );
    }
    if (
      (transaction.type === "INCOME" || transaction.type === "EXPENSE") &&
      !transaction.categoryId
    ) {
      throw new AppError(
        400,
        "categoryId is required for INCOME or EXPENSE type"
      );
    }

    await transaction.save({ session });

    // Apply new balance effect
    if (transaction.type === "INCOME") {
      await adjustBalance(transaction.toAccountId, transaction.amount, session);
    } else if (transaction.type === "EXPENSE") {
      await adjustBalance(
        transaction.fromAccountId,
        -transaction.amount,
        session
      );
    } else if (transaction.type === "TRANSFER") {
      await adjustBalance(
        transaction.fromAccountId,
        -transaction.amount,
        session
      );
      await adjustBalance(transaction.toAccountId, transaction.amount, session);
    }

    await session.commitTransaction();
    session.endSession();
    return transaction;
  } catch (error) {
    await session.abortTransaction();
    session.endSession();
    throw error;
  }
};

const deleteTransactionIntoDB = async (id: string, user: JwtPayload) => {
  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    const transaction = await Transaction.findOne({
      _id: id,
      userId: user.userId,
    }).session(session);

    if (!transaction) {
      throw new AppError(404, "Transaction not found or not owned by you");
    }

    // Reverse the transaction effect before deleting
    if (transaction.type === "INCOME") {
      await adjustBalance(
        transaction.toAccountId,
        -transaction.amount,
        session
      );
    } else if (transaction.type === "EXPENSE") {
      await adjustBalance(
        transaction.fromAccountId,
        transaction.amount,
        session
      );
    } else if (transaction.type === "TRANSFER") {
      await adjustBalance(
        transaction.fromAccountId,
        transaction.amount,
        session
      );
      await adjustBalance(
        transaction.toAccountId,
        -transaction.amount,
        session
      );
    }

    await transaction.deleteOne({ session });

    await session.commitTransaction();
    session.endSession();
    return;
  } catch (error) {
    await session.abortTransaction();
    session.endSession();
    throw error;
  }
};

export const TransactionServices = {
  createTransactionIntoDB,
  getAllTransactionsFromDB,
  getSingleTransactionFromDB,
  updateTransactionIntoDB,
  deleteTransactionIntoDB,
};
