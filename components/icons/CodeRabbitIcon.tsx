
import React from 'react';

const CodeRabbitIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    {...props}
  >
    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm3.5 12.5c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zm-7 0c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zM12 8c-.83 0-1.5-.67-1.5-1.5S11.17 5 12 5s1.5.67 1.5 1.5S12.83 8 12 8zm0 10.5c-2.76 0-5-2.24-5-5h10c0 2.76-2.24 5-5 5z" />
    <path d="M9.5 5c0-1.1.9-2 2-2s2 .9 2 2h-4zM14.5 5c0-1.1.9-2 2-2s2 .9 2 2h-4z" transform="translate(-2.5 -1) rotate(15 12 4)" />
    <path d="M4.5 5c0-1.1.9-2 2-2s2 .9 2 2h-4z" transform="translate(2.5 -1) rotate(-15 12 4)"/>
  </svg>
);

export default CodeRabbitIcon;
