"use client";

import AuthLayout from "@/app/components/AuthLayout";
import { useContext, useState } from "react";
import { AuthContext } from "@/app/contexts/AuthContext";
import { user } from "@/app/user.json";
import { SignupFormProps } from "@/app/lib/types";

const SignupPage = () => {
  const [signupForm, setSignupForm] = useState({
    userName: "",
    email: "",
    password: "",
    password2: "",
  });
  const [message, setMessage] = useState({ success: false, message: "" });
  const auth = useContext(AuthContext);
  if (!auth) return;

  const registerUser = async ({
    userName,
    email,
    password,
  }: SignupFormProps) => {
    console.log(userName, email, password);
    try {
      auth.register(user);
    } catch (error: unknown) {
      if (error instanceof Error) {
        setMessage({ success: false, message: error?.message });
      }
    }
  };

  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSignupForm((prev) => ({ ...prev, userName: e.target.value }));
  };

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSignupForm((prev) => ({ ...prev, email: e.target.value }));
  };

  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSignupForm((prev) => ({ ...prev, password: e.target.value }));
  };

  const handlePassword2Change = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSignupForm((prev) => ({ ...prev, password2: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log(signupForm);
    if (
      !signupForm?.userName?.trim() ||
      !signupForm?.email?.trim() ||
      !signupForm?.password?.trim() ||
      !signupForm?.password2?.trim()
    ) {
      return setMessage({ success: false, message: "Please fill all fields" });
    }
    if (signupForm.password !== signupForm.password2) {
      return setMessage({ success: false, message: "Password Mismatch" });
    }
    registerUser(signupForm);
    setMessage({ success: true, message: "User created successfully" });
  };

  return (
    <AuthLayout type="signup" onSubmit={handleSubmit} message={message}>
      <label htmlFor="name">Name:</label>
      <input type="text" id="name" onChange={handleNameChange} />
      <label htmlFor="email">Email:</label>
      <input type="email" id="email" onChange={handleEmailChange} />
      <label htmlFor="password">Password:</label>
      <input type="password" id="password" onChange={handlePasswordChange} />
      <label htmlFor="password2">Password (confirm):</label>
      <input type="password" id="password2" onChange={handlePassword2Change} />
    </AuthLayout>
  );
};

export default SignupPage;
