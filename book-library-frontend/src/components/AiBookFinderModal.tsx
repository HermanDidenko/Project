import React from "react";
import AiBookFinder from "./AiBookFinder";

type Props = {
  isOpen: boolean;
  onClose: () => void;
};

export default function AiBookFinderModal({ isOpen, onClose }: Props) {
  if (!isOpen) return null;

  return (
    <>
      <style>{`
        @keyframes aiFadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes aiSlideUp {
          from { transform: translateY(20px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
      `}</style>
      <div 
        className="fixed inset-0 bg-[rgba(0,0,0,0.6)] backdrop-blur-[4px] flex justify-center items-center z-[2000] animate-[aiFadeIn_0.25s_ease-in-out]" 
      >
        <div 
          className="bg-[rgba(243,212,199,0.15)] backdrop-blur-[10px] border border-[rgba(243,212,199,0.2)] rounded-[14px] p-[32px] w-[90%] max-w-[900px] max-h-[85vh] overflow-y-auto shadow-[0_16px_40px_rgba(0,0,0,0.4)] relative box-border text-[#e0e0e0] animate-[aiSlideUp_0.3s_ease-in-out]" 
          onClick={(e) => e.stopPropagation()}
        >
          <button 
            type="button"
            className="absolute top-[16px] right-[16px] bg-transparent border-none text-[1.25rem] leading-[1] text-[rgba(243,212,199,0.6)] cursor-pointer p-[8px] rounded-[8px] flex items-center justify-center transition-all duration-200 ease-in-out z-[10] hover:bg-[rgba(243,212,199,0.1)] hover:text-[#fff]" 
            onClick={onClose}
            aria-label="Close modal"
          >
            ✕
          </button>

          <AiBookFinder onClose={onClose} isOpen/>
        </div>
      </div>
    </>
  );
}
