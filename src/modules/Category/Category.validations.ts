import { z } from "zod";

const createCategory = z.object({
  body: z.object({
    name: z.string({ required_error: "Name is required" }),
    type: z.enum(["INCOME", "EXPENSE"], {
      required_error: "Type must be 'INCOME' or 'EXPENSE'",
    }),
  }),
});

const updateCategory = z.object({
  body: z.object({
    name: z.string().optional(),
    iconUrl: z.string().url().optional(),
    type: z.enum(["INCOME", "EXPENSE"]).optional(),
  }),
});

export const CategoryValidationSchemas = {
  createCategory,
  updateCategory,
};
