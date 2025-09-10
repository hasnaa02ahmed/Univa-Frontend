import React from "react";

type ButtonProps = {
  children: React.ReactNode;
  type?: "button" | "submit" | "reset";
  onClick?: () => void;
  fullWidth?: boolean;
};

const Button = ({ children, type = "button", onClick, fullWidth }: ButtonProps) => (
  <button
    type={type}
    onClick={onClick}
    className={`${
      fullWidth ? "w-full" : "w-auto"
    } h-12 bg-primary text-white font-semibold rounded-lg hover:bg-[#015958] transition`}
  >
    {children}
  </button>
);

export default Button;
