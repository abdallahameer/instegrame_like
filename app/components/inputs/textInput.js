"use client";

import { LuSearch as SearchIcon } from "react-icons/lu";

export default function TextInput({
  className = "",
  placeholder = "Search",
  value = "",
  onChange = () => {},
  inputClassName = "",
  type = "text",
  name = "",
}) {
  return (
    <div
      className={`flex bg-[#121212] p-2 rounded-md items-center w-full ${className}`}
    >
      <input
        value={value}
        onChange={onChange}
        className={`
        w-full h-full
        border-none
        focus:border-none
        focus:outline-none
        focus:ring-0
        text-sm
        ${inputClassName}
      `}
        type={type}
        name={name}
      />
      <div className="flex items-center gap-1 text-[#a8a8a8]">
        <p>{placeholder ? placeholder : "search"}</p>
        <SearchIcon className="w-6 h-6" />
      </div>
    </div>
  );
}
