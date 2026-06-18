import React from "react";
import Toast, { ToastType } from "./Toast";

export type ToastItem = {
  id: number;
  message: string;
  type?: ToastType;
};

type Props = {
  toasts: ToastItem[];
};

export default function ToastContainer({ toasts }: Props) {
  return (
    <div className="fixed top-5 right-5 z-[9999] pointer-events-none flex flex-col items-end">
      {toasts.map((t) => (
        <Toast
          key={t.id}
          message={t.message}
          type={t.type}
        />
      ))}
    </div>
  );
}
