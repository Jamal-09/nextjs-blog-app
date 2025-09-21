"use client";

import { AuthContext } from "@/app/contexts/AuthContext";
import React, { useContext, useState } from "react";
import Toast from "@/app/components/Toast";
import { useRouter } from "next/navigation";

const LogoutPage = () => {
  const [message, setMessage] = useState({ success: false, message: "" });
  const [isVisible, setIsvisible] = useState(false);
  const router = useRouter();
  const auth = useContext(AuthContext);

  if (!auth) return;
  const { user, logout } = auth;

  const logoutUser = () => {
    logout();
    setMessage({ success: true, message: "User successfully logged out" });
    setIsvisible(true);
    setTimeout(() => {
      router.push("/");
    }, 1000);
  };

  return (
    <div className="flex flex-col justify-center space-y-4 h-100 text-center my-10 items-center">
      <Toast
        success={message.success}
        message={message.message}
        isVisible={isVisible}
      />
      <h2>
        <span className="font-extrabold text-gray-400 text-xl">
          {user?.userName}
        </span>{" "}
        is logged in
      </h2>
      <button
        onClick={logoutUser}
        className="bg-amber-800 text-sm py-2 px-4 rounded-lg text-center hover:bg-amber-600 cursor-pointer"
      >
        Logout
      </button>
    </div>
  );
};

export default LogoutPage;
