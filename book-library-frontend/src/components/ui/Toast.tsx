import React from "react";

export type ToastType = "success" | "error" | "info";

type Props = {
  message: string;
  type?: ToastType;
};

export default function Toast({ message, type = "info" }: Props) {
  const typeStyles = {
    success: "bg-gradient-to-br from-[#2e7d32] to-[#1b5e20] border-l-[#4caf50]",
    error: "bg-gradient-to-br from-[#c62828] to-[#ad1f1f] border-l-[#ef5350]",
    info: "bg-gradient-to-br from-[#1565c0] to-[#0d47a1] border-l-[#42a5f5]",
  };

  return (
    <>
      <style>{`
        @keyframes toastSlideIn {
          from {
            opacity: 0;
            transform: translateX(100px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        .animate-toast-slide-in {
          animation: toastSlideIn 0.35s ease-in-out forwards;
        }
      `}</style>
      <div
        className={`mb-3 px-[18px] py-[14px] rounded-[10px] text-white min-w-[280px] font-semibold text-sm shadow-[0_8px_24px_rgba(0,0,0,0.2)] pointer-events-auto border-l-4 animate-toast-slide-in ${typeStyles[type]}`}
      >
        {message}
      </div>
    </>
  );
}
