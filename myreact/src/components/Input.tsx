import React from "react";

const Input = ({ id, label, type = "text", value, placeholder, onChange }) => (
  <div className="flex flex-col gap-2 w-full">
    <label htmlFor={id} className="font-semibold text-black text-sm">
      {label}
    </label>
    <input
      id={id}
      type={type}
      value={value}
      placeholder={placeholder}
      onChange={onChange}
      className="h-12 px-4 rounded-lg border border-gray-300 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-primary"
    />
  </div>
);

export default Input;
