import React from "react";
import { ToastProps } from "../lib/types";

const Toast = ({
  success = true,
  isVisible = false,
  message,
  cssOverride,
}: ToastProps) => {
  return (
    <div
      className={`bg-blue-200 dark:bg-gray-900 p-4 min-w-3 border-l-8 ${
        success ? "border-green-600" : "border-red-600"
      } rounded-xl text-sm font-bold ${
        cssOverride?.width
      } max-w-full text-wrap ${!isVisible && "hidden"}`}
    >
      {message}
    </div>
  );
};

export default Toast;
