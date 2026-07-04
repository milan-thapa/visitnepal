"use client";

import { forwardRef } from "react";
import { AlertCircle } from "lucide-react";

interface FormTextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  helperText?: string;
  characterCount?: boolean;
  maxLength?: number;
}

const FormTextarea = forwardRef<HTMLTextAreaElement, FormTextareaProps>(
  ({ label, error, helperText, characterCount, maxLength, className = "", value, ...props }, ref) => {
    const currentLength = String(value || "").length;

    return (
      <div className="space-y-1.5 sm:space-y-2">
        {label && (
          <label className="block text-xs sm:text-sm font-medium text-gray-700">
            {label}
            {props.required && <span className="text-red-500 ml-1">*</span>}
          </label>
        )}
        
        <div className="relative">
          <textarea
            ref={ref}
            value={value}
            className={`w-full px-3 sm:px-4 py-2 sm:py-2.5 rounded-xl border transition-all duration-200 resize-none ${
              error
                ? "border-red-300 focus:border-red-500 focus:ring-red-500/20 bg-red-50"
                : "border-gray-200 focus:border-blue-500 focus:ring-blue-500/20 bg-white"
            } focus:outline-none focus:ring-2 text-xs sm:text-sm ${className}`}
            maxLength={maxLength}
            {...props}
          />
          
          {error && (
            <div className="absolute right-2.5 sm:right-3 top-2.5 sm:top-3 text-red-500">
              <AlertCircle className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
            </div>
          )}
        </div>
        
        <div className="flex items-center justify-between">
          {helperText && !error && (
            <p className="text-[10px] sm:text-xs text-gray-500">{helperText}</p>
          )}
          
          {characterCount && maxLength && (
            <p className={`text-[10px] sm:text-xs ${currentLength >= maxLength ? "text-red-600" : "text-gray-500"}`}>
              {currentLength}/{maxLength}
            </p>
          )}
        </div>
        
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

FormTextarea.displayName = "FormTextarea";

export default FormTextarea;
