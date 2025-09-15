import React, { useState } from "react";

export interface InputFieldProps {
  value?: string; 
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  label?: string;
  placeholder?: string;
  helperText?: string;
  errorMessage?: string;
  disabled?: boolean;
  invalid?: boolean;
  loading?: boolean;
  variant?: "filled" | "outlined" | "ghost";
  size?: "sm" | "md" | "lg";
  type?: "text" | "password";
  clearable?: boolean;
  passwordToggle?: boolean;
}

const InputField: React.FC<InputFieldProps> = ({
  value,
  onChange,
  label,
  placeholder,
  helperText,
  errorMessage,
  disabled = false,
  invalid = false,
  loading = false,
  variant = "outlined",
  size = "md",
  type = "text",
  clearable = false,
  passwordToggle = false,
}) => {
  const [internalValue, setInternalValue] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const isControlled = value !== undefined;
  const inputValue = isControlled ? value! : internalValue;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (disabled) return;
    if (isControlled) {
      onChange?.(e);
    } else {
      setInternalValue(e.target.value);
    }
  };

  const handleClear = () => {
    const emptyEvent = { target: { value: "" } } as React.ChangeEvent<HTMLInputElement>;
    if (isControlled) {
      onChange?.(emptyEvent);
    } else {
      setInternalValue("");
    }
  };
 
  const sizeClass =
    size === "sm"
      ? "px-2 py-1 text-sm"
      : size === "lg"
      ? "px-4 py-3 text-lg"
      : "px-3 py-2 text-base";

  
  const variantClass =
    variant === "filled"
      ? "bg-gray-100 border border-transparent focus:border-blue-500"
      : variant === "ghost"
      ? "bg-transparent border-b border-gray-300 focus:border-blue-500 rounded-none"
      : "bg-transparent border border-gray-300 focus:border-blue-500";

  const inputType =
    type === "password" && passwordToggle
      ? showPassword
        ? "text"
        : "password"
      : type;

  return (
    <div className="flex flex-col gap-1 w-full">
      {label && (
        <label className="text-sm font-medium text-gray-700">{label}</label>
      )}

      <div className="relative flex items-center">
        <input
          type={inputType}
          value={inputValue}
          onChange={handleChange}
          placeholder={placeholder}
          disabled={disabled || loading}
          className={`w-full rounded-md outline-none transition 
            ${sizeClass} ${variantClass}
            ${disabled ? "opacity-50 cursor-not-allowed" : ""}
            ${invalid ? "border-red-500 focus:border-red-500" : ""}
          `}
        />

      
        {clearable && inputValue && !disabled && !loading && (
          <button
            type="button"
            onClick={handleClear}
            className="absolute right-2 text-gray-500 hover:text-gray-700 text-sm"
          >
            ✕
          </button>
        )}

     
        {type === "password" && passwordToggle && (
          <button
            type="button"
            onClick={() => setShowPassword((p) => !p)}
            className="absolute right-2 mr-6 text-gray-500 hover:text-gray-700 text-sm"
          >
            {showPassword ? "Hide" : "Show"}
          </button>
        )}

   
        {loading && (
          <div className="absolute right-2 h-4 w-4 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
        )}
      </div>

    
      {!invalid && helperText && (
        <p className="text-xs text-gray-500">{helperText}</p>
      )}
      {invalid && errorMessage && (
        <p className="text-xs text-red-500">{errorMessage}</p>
      )}
    </div>
  );
};

export default InputField;
