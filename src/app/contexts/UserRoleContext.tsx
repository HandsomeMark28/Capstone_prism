import { createContext, useContext, useState } from "react";

export type UserRole = "super-admin" | "hr" | "employee";

interface UserRoleContextType {
  role: UserRole | null;
  setRole: (role: UserRole | null) => void;
}

const UserRoleContext = createContext<UserRoleContextType>({
  role: null,
  setRole: () => {},
});

export function UserRoleProvider({ children }: { children: React.ReactNode }) {
  const [role, setRoleState] = useState<UserRole | null>(() => {
    try {
      return (localStorage.getItem("prismRole") as UserRole) || null;
    } catch {
      return null;
    }
  });

  const setRole = (newRole: UserRole | null) => {
    setRoleState(newRole);
    if (newRole) localStorage.setItem("prismRole", newRole);
    else localStorage.removeItem("prismRole");
  };

  return (
    <UserRoleContext.Provider value={{ role, setRole }}>
      {children}
    </UserRoleContext.Provider>
  );
}

export function useUserRole() {
  return useContext(UserRoleContext);
}
