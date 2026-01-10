import { z } from "zod";

const register = z.object({
  body: z.object({
    name: z.string().min(1),
    email: z.string().email(),
    password: z.string().min(6),
  }),
});

const login = z.object({
  body: z.object({
    email: z.string().email(),
    password: z.string().min(6),
  }),
});

const refreshToken = z.object({
  cookies: z.object({
    refreshToken: z.string({
      required_error: "Refresh Token is required",
    }),
  }),
});

const createUserBySuperAdmin = z.object({
  body: z.object({
    name: z.string(),
    email: z.string().email(),
    password: z.string(),
    role: z.enum(["USER", "ADMIN"]),
  }),
});

const updateUserStatusOrRole = z.object({
  body: z.object({
    status: z.boolean().optional(),
    role: z.enum(["USER", "ADMIN"]).optional(),
  }),
});

const updateProfile = z.object({
  body: z.object({
    name: z.string().optional(),
    preferences: z
      .object({
        language: z.enum(["BN", "EN"]).optional(),
        theme: z.enum(["LIGHT", "DARK"]).optional(),
        currencySign: z.string().optional(),
        currencyPosition: z.enum(["START", "END", "NONE"]).optional(),
        decimalPlaces: z.number().min(0).max(10).optional(),
      })
      .optional(),
  }),
});

const changePassword = z.object({
  body: z.object({
    oldPassword: z.string().min(6),
    newPassword: z.string().min(6),
  }),
});

const forgetPassword = z.object({
  body: z.object({
    email: z.string().email(),
  }),
});

const resetPassword = z.object({
  body: z.object({
    token: z.string(),
    email: z.string().email(),
    newPassword: z.string().min(6),
  }),
});

export const UserValidationSchemas = {
  register,
  login,
  refreshToken,
  createUserBySuperAdmin,
  updateUserStatusOrRole,
  updateProfile,
  forgetPassword,
  changePassword,
  resetPassword,
};
