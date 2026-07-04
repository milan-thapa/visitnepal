"use client";

import { useState, ReactNode } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "./button";

export interface Step {
  id: string;
  title: string;
  description?: string;
  content: ReactNode;
  isOptional?: boolean;
  validate?: () => boolean | Promise<boolean>;
}

interface MultiStepWizardProps {
  steps: Step[];
  onSubmit: () => void | Promise<void>;
  isSubmitting?: boolean;
  submitButtonText?: string;
  submitButtonIcon?: ReactNode;
  onCancel?: () => void;
  showStepNumbers?: boolean;
  orientation?: "horizontal" | "vertical";
}

export default function MultiStepWizard({
  steps,
  onSubmit,
  isSubmitting = false,
  submitButtonText = "Submit",
  submitButtonIcon,
  onCancel,
}: MultiStepWizardProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [completedSteps, setCompletedSteps] = useState<Set<number>>(new Set());
  const [stepErrors, setStepErrors] = useState<Record<number, string>>({});

  const currentStepData = steps[currentStep];
  const isLastStep = currentStep === steps.length - 1;
  const isFirstStep = currentStep === 0;

  const validateCurrentStep = async (): Promise<boolean> => {
    if (currentStepData.validate) {
      try {
        const isValid = await currentStepData.validate();
        if (!isValid) {
          setStepErrors({ ...stepErrors, [currentStep]: "Please fix the errors before proceeding" });
          return false;
        }
      } catch {
        setStepErrors({ ...stepErrors, [currentStep]: "Validation failed" });
        return false;
      }
    }
    setStepErrors({ ...stepErrors, [currentStep]: "" });
    return true;
  };

  const handleNext = async () => {
    const isValid = await validateCurrentStep();
    if (!isValid) return;

    const newCompleted = new Set(completedSteps);
    newCompleted.add(currentStep);
    setCompletedSteps(newCompleted);

    if (!isLastStep) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleBack = () => {
    if (!isFirstStep) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = async () => {
    const isValid = await validateCurrentStep();
    if (isValid) {
      await onSubmit();
    }
  };

  const progressPercentage = ((currentStep + 1) / steps.length) * 100;

  return (
    <div className="w-full">
      {/* Progress Bar */}
      <div className="mb-6 sm:mb-8">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs sm:text-sm font-medium text-gray-700">
            Step {currentStep + 1} of {steps.length}
          </span>
          <span className="text-xs sm:text-sm font-medium text-gray-500">
            {Math.round(progressPercentage)}% complete
          </span>
        </div>
        <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-black transition-all duration-300"
            initial={{ width: 0 }}
            animate={{ width: `${progressPercentage}%` }}
            transition={{ duration: 0.5 }}
          />
        </div>
      </div>

      {/* Step Content */}
      <div className="relative">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            className="bg-white rounded-xl shadow-sm p-4 sm:p-6"
          >
            <div className="mb-4 sm:mb-6">
              <h2 className="text-lg sm:text-xl font-semibold text-gray-900 mb-2">
                {currentStepData.title}
                {currentStepData.isOptional && (
                  <span className="ml-2 text-xs sm:text-sm font-normal text-gray-500">(Optional)</span>
                )}
              </h2>
              {currentStepData.description && (
                <p className="text-gray-600 text-sm sm:text-base">{currentStepData.description}</p>
              )}
            </div>

            {stepErrors[currentStep] && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-3 sm:mb-4 p-2.5 sm:p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-xs sm:text-sm"
              >
                {stepErrors[currentStep]}
              </motion.div>
            )}

            <div className="space-y-4 sm:space-y-6">{currentStepData.content}</div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navigation Buttons */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-0 mt-4 sm:mt-6">
        <div className="flex items-center gap-2 sm:gap-3 w-full sm:w-auto">
          {!isFirstStep && (
            <Button
              type="button"
              variant="outline"
              onClick={handleBack}
              disabled={isSubmitting}
              className="w-full sm:w-auto"
            >
              <ChevronLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
          )}
          {onCancel && (
            <Button
              type="button"
              variant="ghost"
              onClick={onCancel}
              disabled={isSubmitting}
              className="w-full sm:w-auto"
            >
              Cancel
            </Button>
          )}
        </div>

        <Button
          type={isLastStep ? "submit" : "button"}
          onClick={isLastStep ? handleSubmit : handleNext}
          disabled={isSubmitting}
          className="bg-black hover:bg-gray-800 text-white w-full sm:w-auto"
        >
          {isSubmitting ? (
            "Processing..."
          ) : isLastStep ? (
            <>
              {submitButtonIcon}
              {submitButtonText}
            </>
          ) : (
            <>
              Next
              <ChevronRight className="w-4 h-4 ml-2" />
            </>
          )}
        </Button>
      </div>
    </div>
  );
}
