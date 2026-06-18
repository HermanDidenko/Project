import React, { useContext } from "react";
import { AppContext } from "../state/AppContext";

type SearchBarProps = {
  publishers: { id: number; name: string }[];
  onSearch: () => void;
  onClearFilters: () => void;
};

export default function SearchBar({ publishers, onSearch, onClearFilters }: SearchBarProps) {
  const { state, dispatch } = useContext(AppContext);

  return (
    <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center justify-center gap-3 px-3.5 py-2.5 rounded-[10px] bg-[#f3d4c7]/15 backdrop-blur-[6px] border border-[#f3d4c7]/20 shadow-[0_4px_12px_rgba(0,0,0,0.1)] mx-auto mb-5 w-full sm:w-fit animate-in fade-in slide-in-from-bottom-1 duration-300">
      <div className="flex flex-wrap items-center gap-2 flex-auto">
        <input
          className="h-8 px-2.5 rounded-md border border-[#f3d4c7]/40 text-[13px] text-white bg-black/20 outline-none transition-all duration-200 focus:border-[#f28e67] focus:bg-black/40 focus:shadow-[0_0_6px_rgba(242,142,103,0.5)] placeholder:text-[#f3d4c7]/60 flex-1 w-full sm:flex-[1_1_160px] sm:w-[400px]"
          type="text"
          placeholder="Search..."
          value={state.searchTerm}
          onChange={(e) => dispatch({ type: "SET_SEARCH", payload: e.target.value })}
        />
        
        <div className="flex flex-row gap-2 flex-auto flex-nowrap w-full sm:w-auto">
          <select
            className="h-8 px-2.5 rounded-md border border-[#f3d4c7]/40 text-[13px] text-white bg-black/20 outline-none transition-all duration-200 focus:border-[#f28e67] focus:bg-black/40 focus:shadow-[0_0_6px_rgba(242,142,103,0.5)] flex-[1_1_50%] max-w-full sm:flex-[1_1_120px] sm:max-w-[150px] [&>option]:bg-[#1e130d] [&>option]:text-white"
            value={state.sortOption}
            onChange={(e) => dispatch({ type: "SET_SORT", payload: e.target.value })}
          >
            <option value="">Sort by...</option>
            <option value="title">Title</option>
            <option value="author">Author</option>
            <option value="year">Year</option>
          </select>

          <select
            className="h-8 px-2.5 rounded-md border border-[#f3d4c7]/40 text-[13px] text-white bg-black/20 outline-none transition-all duration-200 focus:border-[#f28e67] focus:bg-black/40 focus:shadow-[0_0_6px_rgba(242,142,103,0.5)] flex-[1_1_50%] max-w-full sm:flex-[1_1_120px] sm:max-w-[150px] [&>option]:bg-[#1e130d] [&>option]:text-white"
            value={state.publisherIdFilter || ""}
            onChange={(e) => dispatch({ type: "SET_PUBLISHER_FILTER", payload: e.target.value ? Number(e.target.value) : "" })}
          >
            <option value="">Publisher...</option>
            {publishers.map((p) => (
              <option key={p.id} value={p.id}>{p.name}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="flex flex-wrap gap-2 items-center shrink-0 justify-between sm:justify-normal w-full sm:w-auto">
        <button 
          className="h-8 px-3 rounded-md text-[13px] font-semibold cursor-pointer inline-flex items-center justify-center gap-1.5 transition-all duration-300 ease-in-out whitespace-nowrap flex-1 sm:flex-none bg-[#f3d4c7]/10 text-[#f3d4c7] border border-[#f3d4c7]/30 backdrop-blur-sm hover:bg-[#f3d4c7]/20 hover:border-[#f3d4c7]/50 hover:text-white hover:-translate-y-[1px] hover:shadow-[0_4px_8px_rgba(0,0,0,0.2)] active:bg-[#f3d4c7]/15 active:translate-y-0"
          onClick={onClearFilters}
        >
          🧹 Clean Filters
        </button>
        <button 
          className="h-8 px-3 rounded-md text-[13px] font-semibold cursor-pointer inline-flex items-center justify-center gap-1.5 transition-all duration-300 ease-in-out whitespace-nowrap flex-1 sm:flex-none border border-transparent bg-[#f28e67] text-white shadow-[0_2px_4px_rgba(0,0,0,0.15)] hover:bg-[#e07247] hover:-translate-y-[1px] hover:shadow-[0_4px_8px_rgba(242,142,103,0.3)] active:translate-y-0 active:shadow-[0_1px_2px_rgba(0,0,0,0.15)]"
          onClick={onSearch}
        >
          Search
        </button>
      </div>
    </div>
  );
}
