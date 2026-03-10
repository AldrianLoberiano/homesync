import { createBrowserRouter } from "react-router";
import { RootLayout } from "./components/root-layout";
import { Homepage } from "./components/homepage";
import { Dashboard } from "./components/dashboard";
import { ChoresPage } from "./components/chores-page";
import { GroceryPage } from "./components/grocery-page";
import { BillsPage } from "./components/bills-page";
import { MembersPage } from "./components/members-page";
import { NotificationsPage } from "./components/notifications-page";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Homepage,
  },
  {
    path: "/dashboard",
    Component: RootLayout,
    children: [
      { index: true, Component: Dashboard },
      { path: "chores", Component: ChoresPage },
      { path: "grocery", Component: GroceryPage },
      { path: "bills", Component: BillsPage },
      { path: "members", Component: MembersPage },
      { path: "notifications", Component: NotificationsPage },
    ],
  },
]);
