import React from 'react';

interface LoadingSpinnerProps {
  text?: string;
  size?: 'small' | 'medium' | 'large';
}

const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({ 
  text = 'Loading...', 
  size = 'medium' 
}) => {
  const spinnerSize = {
    small: 'w-6 h-6',
    medium: 'w-10 h-10',
    large: 'w-16 h-16'
  };

  return (
    <div 
      role="status" 
      className="flex flex-col items-center justify-center"
      aria-label={text}
    >
      <div className={`${spinnerSize[size]} relative`}>
        <div className="absolute w-full h-full border-4 border-gray-700 rounded-full"></div>
        <div className="absolute w-full h-full border-4 border-t-[var(--color-first)] border-r-[var(--color-second)] rounded-full animate-spin"></div>
      </div>
      {text && (
        <p className="mt-4 text-gray-400 animate-pulse">{text}</p>
      )}
    </div>
  );
};

export default LoadingSpinner;