import React, { useState } from "react";

type Props = {
    onAdd: (name: string) => Promise<void>;
    onClose: () => void;
};

export default function AddPublisher({ onAdd, onClose }: Props) {
    const [name, setName] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!name.trim()) return;

        setLoading(true);
        await onAdd(name.trim());
        setLoading(false);
        setName("");
    };

    return (
        <>
            <style>{`
                @keyframes apFadeIn {
                    from { opacity: 0; }
                    to { opacity: 1; }
                }
                @keyframes apSlideUp {
                    from { transform: translateY(20px); opacity: 0; }
                    to { transform: translateY(0); opacity: 1; }
                }
            `}</style>
            <div 
                className="fixed inset-0 bg-[rgba(0,0,0,0.6)] backdrop-blur-[4px] flex justify-center items-center z-[1000] animate-[apFadeIn_0.25s_ease]" 
            >
                <div
                    className="bg-[rgba(243,212,199,0.15)] backdrop-blur-[10px] border border-[rgba(243,212,199,0.2)] rounded-[14px] p-[32px] w-[90%] max-w-[450px] shadow-[0_16px_40px_rgba(0,0,0,0.4)] relative box-border animate-[apSlideUp_0.3s_ease-out] text-[#e0e0e0]"
                    onClick={(e) => e.stopPropagation()}
                >
                    <button
                        type="button"
                        className="absolute top-[16px] right-[16px] bg-transparent border-none text-[1.25rem] leading-[1] text-[rgba(243,212,199,0.6)] cursor-pointer p-[8px] rounded-[8px] flex items-center justify-center transition-all duration-200 ease-in-out hover:bg-[rgba(243,212,199,0.1)] hover:text-[#fff]"
                        onClick={onClose}
                        aria-label="Close modal"
                    >
                        ✕
                    </button>

                    <h2 className="m-0 mb-[24px] text-[1.5rem] font-semibold text-[rgba(243,212,199,0.9)] text-center">
                        Add Publisher
                    </h2>

                    <form className="flex flex-col gap-[20px]" onSubmit={handleSubmit}>
                        <div className="flex flex-col">
                            <input
                                type="text"
                                className="w-full px-[12px] py-[10px] rounded-[6px] border border-[rgba(243,212,199,0.4)] text-[14px] text-[#fff] bg-[rgba(0,0,0,0.2)] box-border transition-all duration-200 ease-in-out outline-none placeholder:text-[rgba(243,212,199,0.6)] focus:border-[#f28e67] focus:bg-[rgba(0,0,0,0.4)] focus:shadow-[0_0_6px_rgba(242,142,103,0.5)]"
                                placeholder="Publisher name"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                required
                            />
                        </div>

                        <div className="flex gap-[12px] mt-[8px]">
                            <button
                                type="button"
                                className="flex-1 px-[16px] py-[10px] rounded-[8px] text-[14px] font-semibold cursor-pointer border border-[rgba(243,212,199,0.3)] transition-all duration-300 ease-in-out bg-[rgba(243,212,199,0.1)] text-[#f3d4c7] backdrop-blur-[4px] hover:bg-[rgba(243,212,199,0.2)] hover:border-[rgba(243,212,199,0.5)] hover:text-[#fff] hover:-translate-y-[2px] hover:shadow-[0_4px_8px_rgba(0,0,0,0.2)] active:bg-[rgba(243,212,199,0.15)] active:translate-y-0"
                                onClick={onClose}
                            >
                                Cancel
                            </button>
                            <button 
                                type="submit" 
                                className="flex-1 px-[16px] py-[10px] rounded-[8px] text-[14px] font-semibold cursor-pointer border-none transition-all duration-300 ease-in-out bg-[#f28e67] text-[#fff] shadow-[0_2px_8px_rgba(0,0,0,0.15)] [&:hover:not(:disabled)]:bg-[#e07247] [&:hover:not(:disabled)]:-translate-y-[2px] [&:hover:not(:disabled)]:shadow-[0_4px_12px_rgba(242,142,103,0.3)] [&:active:not(:disabled)]:translate-y-0 [&:active:not(:disabled)]:shadow-[0_1px_4px_rgba(0,0,0,0.15)] disabled:opacity-70 disabled:cursor-not-allowed"
                                disabled={loading}
                            >
                                {loading ? "Adding..." : "Add"}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </>
    );
}
