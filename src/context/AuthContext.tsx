import { createContext, useContext, useState } from "react";
import type { ReactNode } from "react";

type Role = "Admin" | "Editor" | "Viewer";

interface User {
  username: string;
  role: Role;
}

interface AuthContextType {
  user: User | null;
  login: (username: string, role: Role) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  console.log("AuthProvider is running");

  const [user, setUser] = useState<User | null>(null);

  const login = (username: string, role: Role) => {
    setUser({ username, role });
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (context === undefined) {
    console.log("AuthContext missing - check AuthProvider wrapper");
    return { user: null, login: () => {}, logout: () => {} };
  }

  return context;
}
