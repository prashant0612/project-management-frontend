"use client";

import { useEffect } from "react";
import {
  HiCheck,
  HiX,
  HiInformationCircle,
  HiExclamation,
} from "react-icons/hi";

const toastStyles = {
  success: {
    icon: HiCheck,
    bgColor: "bg-green-50",
    textColor: "text-green-800",
    borderColor: "border-green-200",
    iconColor: "text-green-400",
  },
  error: {
    icon: HiX,
    bgColor: "bg-red-50",
    textColor: "text-red-800",
    borderColor: "border-red-200",
    iconColor: "text-red-400",
  },
  warning: {
    icon: HiExclamation,
    bgColor: "bg-yellow-50",
    textColor: "text-yellow-800",
    borderColor: "border-yellow-200",
    iconColor: "text-yellow-400",
  },
  info: {
    icon: HiInformationCircle,
    bgColor: "bg-blue-50",
    textColor: "text-blue-800",
    borderColor: "border-blue-200",
    iconColor: "text-blue-400",
  },
};

export default function Toast({
  message,
  type = "info",
  onClose,
  duration = 3000,
}) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, duration);

    return () => clearTimeout(timer);
  }, [onClose, duration]);

  const styles = toastStyles[type];
  const Icon = styles.icon;

  return (
    <div className="fixed top-4 right-4 z-50 animate-slide-in">
      <div
        className={`flex items-center p-4 mb-4 rounded-lg border ${styles.bgColor} ${styles.textColor} ${styles.borderColor} shadow-lg`}
        role="alert"
      >
        <Icon className={`h-5 w-5 mr-2 ${styles.iconColor}`} />
        <span className="text-sm font-medium">{message}</span>
        <button
          onClick={onClose}
          className={`ml-4 ${styles.textColor} hover:opacity-70`}
        >
          <HiX className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
