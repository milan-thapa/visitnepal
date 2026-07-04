"use client";

import { forwardRef, useState } from "react";
import { Eye, EyeOff, AlertCircle, Check } from "lucide-react";

interface FormInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  success?: boolean;
  helperText?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  onRightIconClick?: () => void;
}

const FormInput = forwardRef<HTMLInputElement, FormInputProps>(
  ({ label, error, success, helperText, leftIcon, rightIcon, onRightIconClick, className = "", ...props }, ref) => {
    const [showPassword, setShowPassword] = useState(false);
    const isPassword = props.type === "password";

    return (
      <div className="space-y-1.5 sm:space-y-2">
        {label && (
          <label className="block text-xs sm:text-sm font-medium text-gray-700">
            {label}
            {props.required && <span className="text-red-500 ml-1">*</span>}
          </label>
        )}
        
        <div className="relative">
          {leftIcon && (
            <div className="absolute left-2.5 sm:left-3 top-1/2 -translate-y-1/2 text-gray-400">
              {leftIcon}
            </div>
          )}
          
          <input
            ref={ref}
            type={isPassword && showPassword ? "text" : props.type}
            className={`w-full px-3 sm:px-4 py-2 sm:py-2.5 rounded-xl border transition-all duration-200 ${
              error
                ? "border-red-300 focus:border-red-500 focus:ring-red-500/20"
                : success
                ? "border-green-300 focus:border-green-500 focus:ring-green-500/20"
                : "border-gray-200 focus:border-blue-500 focus:ring-blue-500/20"
            } ${leftIcon ? "pl-9 sm:pl-10" : ""} ${rightIcon || isPassword ? "pr-9 sm:pr-10" : ""} ${
              error ? "bg-red-50" : "bg-white"
            } focus:outline-none focus:ring-2 text-xs sm:text-sm ${className}`}
            {...props}
          />
          
          {(rightIcon || isPassword) && (
            <button
              type="button"
              onClick={() => {
                if (isPassword) {
                  setShowPassword(!showPassword);
                } else if (onRightIconClick) {
                  onRightIconClick();
                }
              }}
              className="absolute right-2.5 sm:right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
            >
              {isPassword ? (
                showPassword ? (
                  <EyeOff className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                ) : (
                  <Eye className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                )
              ) : (
                rightIcon
              )}
            </button>
          )}
          
          {error && (
            <div className="absolute right-8 sm:right-10 top-1/2 -translate-y-1/2 text-red-500">
              <AlertCircle className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
            </div>
          )}
          
          {success && !error && (
            <div className="absolute right-8 sm:right-10 top-1/2 -translate-y-1/2 text-green-500">
              <Check className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
            </div>
          )}
        </div>
        
        {helperText && !error && (
          <p className="text-[10px] sm:text-xs text-gray-500">{helperText}</p>
        )}
        
        {error && (
          <p className="text-[10px] sm:text-xs text-red-600 flex items-center gap-1">
            <AlertCircle className="h-2.5 w-2.5 sm:h-3 sm:w-3" />
            {error}
          </p>
        )}
      </div>
    );
  }
);

FormInput.displayName = "FormInput";

export default FormInput;
