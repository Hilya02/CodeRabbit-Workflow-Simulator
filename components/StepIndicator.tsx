
import React from 'react';
import type { Step } from '../types';

interface StepIndicatorProps {
  steps: Step[];
  currentStep: number;
  setCurrentStep: (step: number) => void;
}

const StepIndicator: React.FC<StepIndicatorProps> = ({ steps, currentStep, setCurrentStep }) => {
  return (
    <nav className="p-4 bg-gray-800 rounded-lg">
      <ol className="space-y-2">
        {steps.map((step) => {
          const isCompleted = step.id < currentStep;
          const isActive = step.id === currentStep;

          return (
            <li key={step.id}>
              <button
                onClick={() => setCurrentStep(step.id)}
                className={`w-full text-left p-3 rounded-md transition-colors duration-200 flex items-center space-x-4 ${
                  isActive
                    ? 'bg-indigo-600 text-white shadow-md'
                    : isCompleted
                    ? 'bg-gray-700/50 text-gray-300 hover:bg-gray-700'
                    : 'text-gray-400 hover:bg-gray-700'
                }`}
              >
                <div
                  className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center font-bold ${
                    isActive ? 'bg-white text-indigo-600' : isCompleted ? 'bg-indigo-500 text-white' : 'bg-gray-700 text-gray-300'
                  }`}
                >
                  {isCompleted ? '✔' : step.id}
                </div>
                <div>
                  <div className="text-sm font-semibold">{`STEP ${step.id}`}</div>
                  <div className="text-md">{step.shortTitle}</div>
                </div>
              </button>
            </li>
          );
        })}
      </ol>
    </nav>
  );
};

export default StepIndicator;
