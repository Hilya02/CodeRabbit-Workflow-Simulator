
import React, { useState } from 'react';
import Header from './components/Header';
import StepIndicator from './components/StepIndicator';
import CodeBlock from './components/CodeBlock';
import FeedbackCard from './components/FeedbackCard';
import { STEPS } from './constants';
import type { Step } from './types';
import GithubIcon from './components/icons/GithubIcon';

const App: React.FC = () => {
  const [currentStep, setCurrentStep] = useState<number>(1);
  const activeStep: Step | undefined = STEPS.find(step => step.id === currentStep);

  const goToNextStep = () => {
    setCurrentStep(prev => Math.min(prev + 1, STEPS.length));
  };

  const goToPrevStep = () => {
    setCurrentStep(prev => Math.max(prev - 1, 1));
  };

  return (
    <div className="min-h-screen bg-gray-900 font-sans">
      <Header />
      <main className="container mx-auto p-4 md:p-8">
        <div className="flex flex-col md:flex-row md:space-x-8">
          <aside className="md:w-1/4 mb-8 md:mb-0">
            <StepIndicator
              steps={STEPS}
              currentStep={currentStep}
              setCurrentStep={setCurrentStep}
            />
          </aside>
          <div className="md:w-3/4 animate-fade-in">
            {activeStep && (
              <div className="bg-gray-800 rounded-lg shadow-lg p-6 md:p-8">
                <h2 className="text-3xl font-bold text-white mb-2">
                  {activeStep.title}
                </h2>
                <p className="text-gray-400 mb-6 text-lg">
                  {activeStep.description}
                </p>

                <div className="space-y-6">
                  {activeStep.id === 4 && (
                     <div className="flex flex-col items-center justify-center p-8 bg-gray-900 rounded-lg text-center">
                        <GithubIcon className="w-24 h-24 text-gray-500 mb-4" />
                        <h3 className="text-xl font-semibold text-white">Pull Request Opened</h3>
                        <p className="text-gray-400 mt-2">CodeRabbit starts its review automatically...</p>
                     </div>
                  )}

                  {activeStep.codeBlocks?.map((snippet, index) => (
                    <CodeBlock key={index} snippet={snippet} />
                  ))}
                  
                  {activeStep.feedback?.map((feedbackItem, index) => (
                    <FeedbackCard key={index} feedback={feedbackItem} />
                  ))}
                </div>
                
                <div className="mt-8 pt-6 border-t border-gray-700 flex justify-between items-center">
                  <button
                    onClick={goToPrevStep}
                    disabled={currentStep === 1}
                    className="px-6 py-2 bg-gray-700 text-white font-semibold rounded-md hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    Previous
                  </button>
                  <button
                    onClick={goToNextStep}
                    disabled={currentStep === STEPS.length}
                    className="px-6 py-2 bg-indigo-600 text-white font-semibold rounded-md hover:bg-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    Next
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
      <footer className="text-center py-6 text-gray-500 text-sm">
        <p>A conceptual simulation. No actual code is being committed or reviewed.</p>
      </footer>
    </div>
  );
};

export default App;
