"use client";

import AuthLayout from "@/app/components/AuthLayout";
import { useContext, useState } from "react";
import { AuthContext } from "@/app/contexts/AuthContext";
import { user } from "@/app/user.json";
import { LoginFormProps } from "@/app/lib/types";

const LoginPage = () => {
  const [loginForm, setLoginForm] = useState({ email: "", password: "" });
  const [message, setMessage] = useState({ success: false, message: "" });

  const auth = useContext(AuthContext);
  if (!auth) return;

  const loginUser = async ({ email, password }: LoginFormProps) => {
    console.log(email, password);
    try {
      auth.login(user);
    } catch (error: unknown) {
      if (error instanceof Error) {
        setMessage({ success: false, message: error?.message });
      }
    }
  };

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setLoginForm((prev) => ({ ...prev, email: e.target.value }));
  };

  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setLoginForm((prev) => ({ ...prev, password: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log(loginForm);
    if (!loginForm.email || !loginForm.password) {
      return setMessage({
        success: false,
        message: "Please fill in all fields",
      });
    }
    loginUser(loginForm);
    setMessage({ success: true, message: "Successfully logged in" });
  };

  return (
    <AuthLayout type="login" onSubmit={handleSubmit} message={message}>
      <label htmlFor="email">Email</label>
      <input type="email" id="email" onChange={handleEmailChange} />
      <label htmlFor="password">Password</label>
      <input type="password" id="password" onChange={handlePasswordChange} />
    </AuthLayout>
  );
};

export default LoginPage;
