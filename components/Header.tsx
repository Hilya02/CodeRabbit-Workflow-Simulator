
import React from 'react';
import CodeRabbitIcon from './icons/CodeRabbitIcon';

const Header: React.FC = () => {
  return (
    <header className="bg-gray-800/50 backdrop-blur-sm sticky top-0 z-10">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-3">
            <CodeRabbitIcon className="h-8 w-8 text-pink-500" />
            <h1 className="text-xl font-bold text-white">
              CodeRabbit Workflow Simulator
            </h1>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
