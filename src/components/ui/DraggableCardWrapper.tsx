"use client";

import { useDraggable } from "@dnd-kit/core";
import { motion } from "framer-motion";

interface DraggableCardWrapperProps {
  id: string;
  children: React.ReactNode;
  isDragDisabled?: boolean;
}

export default function DraggableCardWrapper({
  id,
  children,
  isDragDisabled = false,
}: DraggableCardWrapperProps) {
  const { attributes, listeners, setNodeRef, transform, isDragging } =
    useDraggable({
      id,
      disabled: isDragDisabled,
    });

  const style = transform
    ? {
        transform: `translate3d(${transform.x}px, ${transform.y}px, 0)`,
      }
    : undefined;

  return (
    <motion.div
      ref={setNodeRef}
      style={style}
      {...listeners}
      {...attributes}
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{
        opacity: isDragging ? 0.8 : 1,
        scale: isDragging ? 1.05 : 1,
      }}
      transition={{ duration: 0.2 }}
      className="touch-none"
    >
      {children}
    </motion.div>
  );
}
