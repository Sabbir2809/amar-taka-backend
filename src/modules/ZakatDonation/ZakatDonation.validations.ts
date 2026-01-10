import { z } from "zod";

const createZakatDonation = z.object({
  body: z.object({
    type: z.enum(["ZAKAT", "DONATION"], {
      required_error: "Type is required",
    }),
    amount: z
      .number({
        required_error: "Amount is required",
      })
      .positive("Amount must be positive"),
    note: z.string().optional(),
    date: z.preprocess(
      (arg) => {
        if (typeof arg === "string" || arg instanceof Date)
          return new Date(arg);
      },
      z.date({
        required_error: "Date is required",
      })
    ),
  }),
});

const updateZakatDonation = z.object({
  body: z.object({
    type: z.enum(["ZAKAT", "DONATION"]).optional(),
    amount: z.number().positive().optional(),
    note: z.string().optional(),
    date: z
      .preprocess((arg) => {
        if (typeof arg === "string" || arg instanceof Date)
          return new Date(arg);
      }, z.date())
      .optional(),
  }),
});

export const ZakatDonationValidationSchemas = {
  createZakatDonation,
  updateZakatDonation,
};
