"use client";

import React, { createContext, useEffect, useState } from "react";
import { AuthContextType, User } from "../lib/types";
import { user as dummyUser } from "@/app/user.json";

export const AuthContext = createContext<AuthContextType | null>(null);

const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      const user = JSON.parse(storedUser);
      setUser(user);
    }
  }, []);

  const register = async ({ userName, email, password }: User) => {
    if (!userName || !email || !password) {
      throw new Error("Fill in all fields");
    }
    localStorage.setItem("user", JSON.stringify(dummyUser));
  };

  const login = async ({ email, password }: User) => {
    if (!email || !password) {
      throw new Error("Fill in all fields");
    }
    localStorage.setItem("user", JSON.stringify(dummyUser));
  };

  const logout = async () => {
    localStorage.removeItem("user");
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, register }}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;
