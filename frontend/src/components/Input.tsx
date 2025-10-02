import type React from "react";

interface InputProps {
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onSubmit?: () => void;
  placeholder?: string;
  className?: string;
}

export const Input = ({
  value,
  onChange,
  onSubmit,
  placeholder,
  className = "",
}: InputProps) => {
  return (
    <div className={`relative w-full flex items-center gap-1 ${className}`}>
      <input
        type="text"
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className={`text-purple-600 w-full px-3 py-2 border border-purple-400 focus:outline-none focus:ring-purple-600`}
        onKeyDown={(e) => {
          if (e.key === "Enter" && onSubmit) onSubmit();
        }}
      />
    </div>
  );
};
