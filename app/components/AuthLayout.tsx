import Link from "next/link";
import Toast from "./Toast";
import { useEffect, useState } from "react";
import { AuthProps } from "../lib/types";

const AuthLayout = ({ children, type, onSubmit, message }: AuthProps) => {
  const [isToastVisible, setIsToastVisible] = useState(false);
  // const [message, setMessage] = useState({ success: false, message: "" });

  useEffect(() => {
    if (message.message.trim()) setIsToastVisible(true);
  }, [message]);

  return (
    <div className="flex flex-col justify-center my-8">
      <div className="flex flex-col h-full justify-center container">
        <h1 className="text-3xl font-extrabold text-blue-900 text-center">
          {type == "login" ? "Login" : "Signup"}
        </h1>
        <form
          onSubmit={onSubmit}
          className="mx-auto min-w-72 md:min-w-96 shadow-2xl rounded-lg shadow-gray-600 cursor-pointer hover:translate-2 mt-6 flex flex-col space-y-4 p-4 transition duration-300"
        >
          <Toast
            success={message.success}
            message={message.message}
            isVisible={isToastVisible}
          />
          {children}
          <button
            type="submit"
            className="bg-blue-600 font-bold py-2 rounded-lg hover:bg-blue-400 cursor-pointer"
          >
            {type == "login" ? "Login" : "Signup"}
          </button>
        </form>
      </div>
      <div>
        {type == "login" ? (
          <p className="text-center mt-3">
            Don&apos;t have an account?{" "}
            <Link className="text-blue-900 underline" href="/auth/signup">
              Signup
            </Link>{" "}
            now
          </p>
        ) : (
          <p className="text-center mt-8">
            Already have an account?{" "}
            <Link className="text-blue-900 underline" href="/auth/login">
              Login
            </Link>{" "}
            now
          </p>
        )}
      </div>
    </div>
  );
};

export default AuthLayout;
