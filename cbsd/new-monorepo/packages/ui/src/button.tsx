import React from "react";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  label: string;
};

export function Button({ label, className = "", ...props }: ButtonProps) {
  return (
    <button
      className={`rounded-md bg-black px-4 py-2 text-white hover:bg-zinc-800 ${className}`}
      {...props}
    >
      {label}
    </button>
  );
}
