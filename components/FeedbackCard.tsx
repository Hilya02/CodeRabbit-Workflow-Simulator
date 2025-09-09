
import React from 'react';
import type { Feedback } from '../types';
import CodeRabbitIcon from './icons/CodeRabbitIcon';

interface FeedbackCardProps {
  feedback: Feedback;
}

const renderContent = (content: string) => {
    // Basic markdown-like formatting
    return content
        .split('\n')
        .map((line, index) => {
            if (line.startsWith('### ')) {
                return <h3 key={index} className="text-xl font-bold text-white mt-4 mb-2">{line.replace('### ', '')}</h3>;
            }
            if (line.startsWith('**') && line.endsWith('**')) {
                return <p key={index} className="font-bold text-gray-200 my-1">{line.replace(/\*\*/g, '')}</p>;
            }
            if (line.startsWith('- ')) {
                return <li key={index} className="ml-5 list-disc text-gray-300">{line.replace('- ', '')}</li>;
            }
            if(line.trim() === '') {
                return <br key={index}/>;
            }
            return <p key={index} className="text-gray-300 my-1">{line}</p>;
        });
};


const FeedbackCard: React.FC<FeedbackCardProps> = ({ feedback }) => {
  const isIDE = feedback.type === 'ide';
  const isInline = feedback.type === 'inline';

  const baseClasses = "rounded-lg flex space-x-4";
  const typeClasses = {
      summary: "bg-gray-700/50 p-5 border border-gray-600",
      ide: "bg-indigo-900/70 p-4 border border-indigo-700",
      inline: "bg-gray-700 p-4 border border-gray-600 w-full ml-4",
  };
  
  return (
    <div className={`${baseClasses} ${typeClasses[feedback.type]}`}>
      <div className="flex-shrink-0">
        <CodeRabbitIcon className="h-8 w-8 text-pink-500 rounded-full bg-gray-800 p-1" />
      </div>
      <div>
        <div className="flex items-center space-x-2">
          <span className="font-bold text-white">{feedback.author.name}</span>
          <span className="text-xs text-gray-400">commented</span>
        </div>
        <div className="mt-2 text-gray-300 prose prose-invert prose-sm">
          {renderContent(feedback.content)}
        </div>
      </div>
    </div>
  );
};

export default FeedbackCard;
