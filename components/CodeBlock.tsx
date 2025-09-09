
import React from 'react';
import type { CodeSnippet } from '../types';
import FeedbackCard from './FeedbackCard';

interface CodeBlockProps {
  snippet: CodeSnippet;
}

const SyntaxHighlighter: React.FC<{ code: string }> = ({ code }) => {
    const highlight = (line: string) => {
        return line
            .replace(/\b(function|const|let|return|for|if|else)\b/g, '<span class="text-pink-400">$1</span>')
            .replace(/\b(true|false|null)\b/g, '<span class="text-indigo-400">$1</span>')
            .replace(/(\.|\(|\)|\[|\]|\{|\}|,)/g, '<span class="text-gray-400">$1</span>')
            .replace(/('.*?')/g, '<span class="text-emerald-300">$1</span>')
            .replace(/(\/\/.*)/g, '<span class="text-gray-500">$1</span>');
    };
    
    return (
        <>
            {code.trim().split('\n').map((line, i) => (
                <span key={i} dangerouslySetInnerHTML={{ __html: highlight(line) || '&nbsp;' }} />
            ))}
        </>
    );
};


const CodeBlock: React.FC<CodeBlockProps> = ({ snippet }) => {
  const lines = snippet.code.trim().split('\n');

  return (
    <div>
      <div className="bg-gray-900 rounded-t-lg px-4 py-2 border-b border-gray-700">
        <h3 className="text-sm font-semibold text-gray-300">{snippet.title}</h3>
      </div>
      <div className="bg-gray-900/50 rounded-b-lg text-sm font-mono overflow-x-auto">
        <div className="flex">
          <div className="text-right text-gray-500 pr-4 pt-4 select-none">
            {lines.map((_, index) => (
              <div key={index}>{index + 1}</div>
            ))}
          </div>
          <pre className="flex-1 p-4">
            <code>
              {lines.map((line, index) => {
                const isHighlighted = snippet.highlightedLines?.includes(index + 1);
                const hasComment = snippet.inlineComment?.line === index + 1;

                return (
                  <div key={index} className={`block ${isHighlighted ? 'bg-indigo-900/50 -mx-4 px-4' : ''}`}>
                    <SyntaxHighlighter code={line} />
                    {hasComment && snippet.inlineComment && (
                        <div className="mt-2 mb-2 -ml-4">
                            <FeedbackCard
                                feedback={{
                                    type: 'inline',
                                    author: { name: 'coderabbitai', avatar: 'coderabbit' },
                                    content: snippet.inlineComment.comment,
                                }}
                            />
                        </div>
                    )}
                  </div>
                );
              })}
            </code>
          </pre>
        </div>
      </div>
    </div>
  );
};

export default CodeBlock;
