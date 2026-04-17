import { RouterProvider } from "react-router";
import { router } from "./routes";
import { ThemeProvider } from "./contexts/ThemeContext";
import { UserRoleProvider } from "./contexts/UserRoleContext";
import { AppProvider } from "./contexts/AppContext";

export default function App() {
  return (
    <ThemeProvider>
      <UserRoleProvider>
        <AppProvider>
          <RouterProvider router={router} />
        </AppProvider>
      </UserRoleProvider>
    </ThemeProvider>
  );
}
