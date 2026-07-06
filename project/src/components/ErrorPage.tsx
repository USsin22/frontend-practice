import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Home, RefreshCw } from 'lucide-react';

interface ErrorPageProps {
  error?: Error;
  resetError?: () => void;
}

export const ErrorPage: React.FC<ErrorPageProps> = ({ error, resetError }) => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center p-4">
      <div className="max-w-2xl w-full bg-gray-800 rounded-lg shadow-xl p-8 relative overflow-hidden">
        <div className="relative z-10">
          <h1 className="text-4xl font-bold text-white mb-4">Oops! Something went wrong</h1>
          <p className="text-gray-300 mb-6">
            {error?.message || "We encountered an unexpected error. Don't worry, you can try the following:"}
          </p>
          
          <div className="space-y-4">
            <div className="flex flex-wrap gap-4">
              <button
                onClick={() => navigate('/')}
                className="flex items-center px-6 py-3 bg-[var(--color-primary)] text-white rounded-lg hover:bg-[var(--color-primary)]/80 transition-colors"
              >
                <Home className="w-5 h-5 mr-2" />
                Return Home
              </button>
              
              {resetError && (
                <button
                  onClick={resetError}
                  className="flex items-center px-6 py-3 bg-[var(--color-secondary)] text-white rounded-lg hover:bg-[var(--color-secondary)]/80 transition-colors"
                >
                  <RefreshCw className="w-5 h-5 mr-2" />
                  Try Again
                </button>
              )}
            </div>
            
            <div className="mt-8 p-4 bg-gray-700/50 rounded-lg">
              <h2 className="text-lg font-semibold text-white mb-2">Quick Navigation</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                <a href="#about" className="text-gray-300 hover:text-white transition-colors">About</a>
                <a href="#skills" className="text-gray-300 hover:text-white transition-colors">Skills</a>
                <a href="#projects" className="text-gray-300 hover:text-white transition-colors">Projects</a>
                <a href="#contact" className="text-gray-300 hover:text-white transition-colors">Contact</a>
              </div>
            </div>
          </div>
        </div>
        
        {/* Background decoration */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-secondary)] opacity-10 rounded-full transform translate-x-16 -translate-y-16"></div>
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-gradient-to-tr from-[var(--color-secondary)] to-[var(--color-primary)] opacity-10 rounded-full transform -translate-x-16 translate-y-16"></div>
      </div>
    </div>
  );
};