import { createContext, useContext, useState, useEffect, ReactNode } from "react";

export type PlanType = "free" | "pro" | "enterprise";

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  company?: string;
  plan: PlanType;
  apiRequests: number;
  apiLimit: number | null; // null means unlimited
  createdAt: string;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  signup: (email: string, password: string, firstName: string, lastName: string) => Promise<boolean>;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Mock users database
const MOCK_USERS: Record<string, { password: string; user: User }> = {
  "admin@sylix.com": {
    password: "admin123",
    user: {
      id: "1",
      email: "admin@sylix.com",
      firstName: "Admin",
      lastName: "User",
      company: "Sylix Inc.",
      plan: "enterprise",
      apiRequests: 6226,
      apiLimit: null,
      createdAt: "2024-01-15",
    },
  },
  "pro@example.com": {
    password: "pro123",
    user: {
      id: "2",
      email: "pro@example.com",
      firstName: "Pro",
      lastName: "User",
      company: "Tech Startup",
      plan: "pro",
      apiRequests: 45230,
      apiLimit: 100000,
      createdAt: "2024-02-20",
    },
  },
  "free@example.com": {
    password: "free123",
    user: {
      id: "3",
      email: "free@example.com",
      firstName: "Free",
      lastName: "User",
      plan: "free",
      apiRequests: 2847,
      apiLimit: 10000,
      createdAt: "2024-03-01",
    },
  },
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    // Check if user is logged in from localStorage
    const storedUser = localStorage.getItem("sylix_user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    // Simulate API call delay
    await new Promise((resolve) => setTimeout(resolve, 500));

    const userRecord = MOCK_USERS[email.toLowerCase()];
    if (userRecord && userRecord.password === password) {
      setUser(userRecord.user);
      localStorage.setItem("sylix_user", JSON.stringify(userRecord.user));
      return true;
    }
    return false;
  };

  const signup = async (
    email: string,
    password: string,
    firstName: string,
    lastName: string
  ): Promise<boolean> => {
    // Simulate API call delay
    await new Promise((resolve) => setTimeout(resolve, 500));

    // Check if user already exists
    if (MOCK_USERS[email.toLowerCase()]) {
      return false;
    }

    // Create new user
    const newUser: User = {
      id: String(Object.keys(MOCK_USERS).length + 1),
      email,
      firstName,
      lastName,
      plan: "free",
      apiRequests: 0,
      apiLimit: 10000,
      createdAt: new Date().toISOString().split("T")[0],
    };

    // Store in mock database (will be lost on refresh)
    MOCK_USERS[email.toLowerCase()] = {
      password,
      user: newUser,
    };

    setUser(newUser);
    localStorage.setItem("sylix_user", JSON.stringify(newUser));
    return true;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("sylix_user");
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        signup,
        logout,
        isAuthenticated: !!user,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
