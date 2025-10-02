import type { ReactNode } from "react";

interface ButtonProps {
  children: ReactNode;
  onClick?: () => void;
  variant?: "primary" | "secondary";
  size?: "sm" | "md" | "lg";
  className?: string;
}

export const Button = ({
  children,
  onClick,
  variant = "primary",
  size = "md",
  className = "",
}: ButtonProps) => {
  // base styles
  const baseClasses = "border cursor-pointer transition-colors duration-200";

  const variants: Record<string, string> = {
    primary:
      "bg-purple-400 text-blue-800 border-purple-400 hover:bg-[#a4afe0] hover:scale-102",
    secondary:
      "text-purple-400 border-purple-400 hover:bg-purple-400/5 hover:scale-102",
  };

  const sizes: Record<string, string> = {
    sm: "px-2 py-1 text-sm",
    md: "px-4 py-2 text-base",
    lg: "px-6 py-3 text-lg",
  };

  return (
    <button
      onClick={onClick}
      className={`h-full ${baseClasses} ${variants[variant]} ${sizes[size]} ${className}`}
    >
      {children}
    </button>
  );
};
