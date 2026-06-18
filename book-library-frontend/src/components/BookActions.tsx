import React from "react";

type Props = {
  onEdit?: () => void;
  onDelete?: () => void;
};

export default function BookActions({ onEdit, onDelete }: Props) {
  return (
    <div className="mt-auto pt-[16px] flex gap-[10px] flex-wrap">
      {onEdit && (
        <button 
          className="flex-1 min-w-[80px] px-[10px] py-[8px] text-[13px] font-semibold rounded-[8px] border-none cursor-pointer transition-all duration-300 ease-in-out bg-[#f28e67] text-[#fff] shadow-[0_2px_8px_rgba(0,0,0,0.15)] hover:bg-[#e07247] hover:-translate-y-[1px] hover:shadow-[0_4px_12px_rgba(242,142,103,0.3)] active:translate-y-0 active:shadow-[0_1px_4px_rgba(0,0,0,0.15)] backdrop-blur-[4px]"
          onClick={onEdit}
        >
          Edit
        </button>
      )}

      {onDelete && (
        <button 
          className="flex-1 min-w-[80px] px-[10px] py-[8px] text-[13px] font-semibold rounded-[8px] border-none cursor-pointer transition-all duration-300 ease-in-out bg-[#d95757] text-[#fff] shadow-[0_2px_8px_rgba(0,0,0,0.15)] hover:bg-[#c24a4a] hover:-translate-y-[1px] hover:shadow-[0_4px_12px_rgba(217,87,87,0.3)] active:translate-y-0 active:shadow-[0_1px_4px_rgba(0,0,0,0.15)] backdrop-blur-[4px]"
          onClick={onDelete}
        >
          Delete
        </button>
      )}
    </div>
  );
}
