import React, { useState } from 'react';

const NewsInput = ({ value, onChange, onPredict, onClear, disabled }) => {
  const [charCount, setCharCount] = useState(0);
  const [isFocused, setIsFocused] = useState(false);

  const handleChange = (e) => {
    const text = e.target.value;
    onChange(text);
    setCharCount(text.length);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && e.ctrlKey && !disabled && value.trim()) {
      onPredict();
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-3">
        <label className="block text-gray-700 text-lg font-semibold">
          Enter News Article
        </label>
        <span className={`text-sm ${charCount > 0 ? 'text-blue-600' : 'text-gray-400'} transition-colors`}>
          {charCount} characters
        </span>
      </div>
      
      <div className="relative">
        <textarea
          value={value}
          onChange={handleChange}
          onKeyPress={handleKeyPress}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholder="Paste the news article text here... (Ctrl+Enter to analyze)"
          disabled={disabled}
          className={`w-full h-64 p-4 border-2 rounded-lg focus:outline-none resize-none text-gray-700 disabled:bg-gray-100 disabled:cursor-not-allowed transition-all duration-300 ${
            isFocused 
              ? 'border-blue-500 shadow-lg ring-4 ring-blue-100' 
              : 'border-gray-300 hover:border-gray-400'
          }`}
          rows="10"
        />
        {!value && !disabled && (
          <div className="absolute top-20 left-1/2 transform -translate-x-1/2 text-gray-400 pointer-events-none">
            <div className="text-center">
              <div className="text-4xl mb-2">📰</div>
              <p className="text-sm">Paste your article here</p>
            </div>
          </div>
        )}
      </div>
      
      <div className="flex gap-4 mt-6">
        <button
          onClick={onPredict}
          disabled={disabled || !value.trim()}
          className="flex-1 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold py-3 px-6 rounded-lg hover:from-blue-600 hover:to-purple-700 disabled:from-gray-300 disabled:to-gray-400 disabled:cursor-not-allowed transition-all transform hover:scale-105 hover:shadow-xl active:scale-95 shadow-lg relative overflow-hidden group"
        >
          <span className="relative z-10 flex items-center justify-center gap-2">
            {disabled ? (
              <>
                <svg className="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Analyzing...
              </>
            ) : (
              <>
                🔍 Analyze Article
              </>
            )}
          </span>
          <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-700 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left"></div>
        </button>
        
        <button
          onClick={onClear}
          disabled={disabled}
          className="px-6 py-3 border-2 border-gray-300 text-gray-700 font-semibold rounded-lg hover:bg-gray-50 hover:border-gray-400 disabled:opacity-50 disabled:cursor-not-allowed transition-all transform hover:scale-105 active:scale-95"
        >
          Clear
        </button>
      </div>
      
      <p className="text-xs text-gray-500 mt-3 text-center">
        💡 Tip: Press <kbd className="px-2 py-1 bg-gray-100 border border-gray-300 rounded text-xs">Ctrl</kbd> + <kbd className="px-2 py-1 bg-gray-100 border border-gray-300 rounded text-xs">Enter</kbd> to analyze quickly
      </p>
    </div>
  );
};

export default NewsInput;
