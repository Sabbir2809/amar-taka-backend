import { Router } from "express";
import { AccountRoutes } from "../modules/Account/Account.routes";
import { AccountTypeRoutes } from "../modules/AccountType/AccountType.routes";
import { AnalyticsRoutes } from "../modules/Analytics/Analytics.routes";
import { CategoryRoutes } from "../modules/Category/Category.routes";
import { TransactionRoutes } from "../modules/Transaction/Transaction.routes";
import { UserRoutes } from "../modules/User/User.routes";
import { ZakatDonationRoutes } from "../modules/ZakatDonation/ZakatDonation.routes";

const router = Router();

const moduleRoutes = [
  {
    path: "/users",
    route: UserRoutes,
  },
  {
    path: "/categories",
    route: CategoryRoutes,
  },
  {
    path: "/account-types",
    route: AccountTypeRoutes,
  },
  {
    path: "/accounts",
    route: AccountRoutes,
  },
  {
    path: "/transactions",
    route: TransactionRoutes,
  },
  {
    path: "/zakat-donations",
    route: ZakatDonationRoutes,
  },
  {
    path: "/analytics",
    route: AnalyticsRoutes,
  },
];

moduleRoutes.forEach((route) => router.use(route.path, route.route));

export default router;
