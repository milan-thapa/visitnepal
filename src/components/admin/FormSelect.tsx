"use client";

import { forwardRef } from "react";
import { ChevronDown, AlertCircle } from "lucide-react";

interface FormSelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
  helperText?: string;
  options: { value: string; label: string }[];
}

const FormSelect = forwardRef<HTMLSelectElement, FormSelectProps>(
  ({ label, error, helperText, options, className = "", ...props }, ref) => {
    return (
      <div className="space-y-1.5 sm:space-y-2">
        {label && (
          <label className="block text-xs sm:text-sm font-medium text-gray-700">
            {label}
            {props.required && <span className="text-red-500 ml-1">*</span>}
          </label>
        )}
        
        <div className="relative">
          <select
            ref={ref}
            className={`w-full px-3 sm:px-4 py-2 sm:py-2.5 pr-9 sm:pr-10 rounded-xl border appearance-none transition-all duration-200 ${
              error
                ? "border-red-300 focus:border-red-500 focus:ring-red-500/20 bg-red-50"
                : "border-gray-200 focus:border-blue-500 focus:ring-blue-500/20 bg-white"
            } focus:outline-none focus:ring-2 text-xs sm:text-sm ${className}`}
            {...props}
          >
            {options.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          
          <ChevronDown className="absolute right-2.5 sm:right-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 sm:h-4 sm:w-4 text-gray-400 pointer-events-none" />
          
          {error && (
            <div className="absolute right-8 sm:right-10 top-1/2 -translate-y-1/2 text-red-500">
              <AlertCircle className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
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

FormSelect.displayName = "FormSelect";

export default FormSelect;
