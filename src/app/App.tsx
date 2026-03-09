import { RouterProvider } from "react-router";
import { router } from "./routes";
import { HouseholdProvider } from "./components/household-context";

export default function App() {
  return (
    <HouseholdProvider>
      <RouterProvider router={router} />
    </HouseholdProvider>
  );
}
