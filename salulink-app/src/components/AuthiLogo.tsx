import React from 'react';

const AuthiLogo: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center mb-8">
      {/* Authi 1.0 Logo */}
      <div className="relative w-32 h-32 mb-4">
        {/* Background circles with gradients */}
        <div className="absolute inset-0 rounded-full bg-gradient-to-br from-purple-400 via-pink-400 to-blue-400 opacity-20"></div>
        <div className="absolute inset-2 rounded-full bg-gradient-to-br from-purple-300 via-pink-300 to-blue-300 opacity-30"></div>
        <div className="absolute inset-4 rounded-full bg-gradient-to-br from-purple-200 via-pink-200 to-blue-200 opacity-40"></div>
        
        {/* Central content */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center mb-2">
              <span className="text-white font-bold text-lg">A</span>
            </div>
          </div>
        </div>
      </div>
      
      {/* Authi 1.0 Text */}
      <h1 className="text-3xl font-light text-gray-800">Authi 1.0</h1>
      <p className="text-sm text-gray-500 mt-1">Clinical Analysis Assistant</p>
    </div>
  );
};

export default AuthiLogo;
