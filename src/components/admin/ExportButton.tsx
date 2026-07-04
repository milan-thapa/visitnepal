"use client";

import { ReactNode } from "react";

interface ExportButtonProps {
  data: string;
  filename: string;
  children: ReactNode;
  className?: string;
}

export default function ExportButton({ data, filename, children, className }: ExportButtonProps) {
  const handleExport = () => {
    const blob = new Blob([data], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <button onClick={handleExport} className={className}>
      {children}
    </button>
  );
}
