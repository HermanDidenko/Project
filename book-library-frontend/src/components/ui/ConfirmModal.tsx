import React from "react";

type Props = {
  title?: string;
  message: string;
  onConfirm: () => void;
  onCancel: () => void;
};

export default function ConfirmModal({
  title = "Confirm",
  message,
  onConfirm,
  onCancel,
}: Props) {
  return (
    <>
      <style>{`
        @keyframes cmFadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes cmSlideUp {
          from { transform: translateY(10px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
      `}</style>
      <div className="fixed inset-0 bg-[rgba(0,0,0,0.6)] flex items-center justify-center z-[999] backdrop-blur-[2px] animate-[cmFadeIn_0.2s_ease]">
        <div
          className="bg-[linear-gradient(135deg,#ffffff,#f9f3f0)] p-[28px] rounded-[14px] w-[320px] shadow-[0_12px_32px_rgba(0,0,0,0.2)] border border-[rgba(243,212,199,0.3)] animate-[cmSlideUp_0.3s_cubic-bezier(0.4,0,0.2,1)]"
          onClick={(e) => e.stopPropagation()}
        >
          <h3 className="m-0 mb-[12px] text-[#4a3a30] text-[16px] font-bold text-center">{title}</h3>
          <p className="text-[#5a4a40] text-[14px] leading-[1.5] m-0 mb-[20px] text-center">{message}</p>

          <div className="flex justify-end gap-[12px] mt-[20px]">
            <button
              className="px-[16px] py-[10px] rounded-[8px] border-none cursor-pointer font-semibold text-[14px] transition-all duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] bg-[linear-gradient(135deg,#d3d3d3,#bcbcbc)] text-[#333] shadow-[0_2px_6px_rgba(0,0,0,0.1)] hover:shadow-[0_4px_10px_rgba(0,0,0,0.15)] hover:-translate-y-[1px]"
              onClick={onCancel}
            >
              Cancel
            </button>
            <button
              className="px-[16px] py-[10px] rounded-[8px] border-none cursor-pointer font-semibold text-[14px] transition-all duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] bg-[linear-gradient(135deg,#c62828,#ad1f1f)] text-[#fff] shadow-[0_4px_12px_rgba(198,40,40,0.2)] hover:shadow-[0_6px_16px_rgba(198,40,40,0.3)] hover:-translate-y-[1px]"
              onClick={onConfirm}
            >
              Delete
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
