import React from 'react';

const ResultCard = ({ result }) => {
  const isFake = result.prediction === 'FAKE';
  
  const bgColor = isFake ? 'bg-gradient-to-br from-red-50 to-red-100' : 'bg-gradient-to-br from-green-50 to-green-100';
  const borderColor = isFake ? 'border-red-500' : 'border-green-500';
  const textColor = isFake ? 'text-red-700' : 'text-green-700';
  const icon = isFake ? '❌' : '✅';
  const accentColor = isFake ? 'bg-red-500' : 'bg-green-500';

  return (
    <div className={`${bgColor} border-l-4 ${borderColor} rounded-xl p-6 shadow-2xl transform transition-all duration-500 hover:scale-[1.02]`}>
      {/* Header Section */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-4">
          <div className={`text-5xl animate-bounce-slow ${isFake ? 'animate-shake' : ''}`}>
            {icon}
          </div>
          <div>
            <p className="text-sm text-gray-600 font-medium uppercase tracking-wide">Prediction Result</p>
            <h2 className={`text-4xl font-bold ${textColor}`}>
              {result.prediction}
            </h2>
          </div>
        </div>
        
        <div className="text-right bg-white rounded-lg p-4 shadow-md">
          <p className="text-xs text-gray-500 font-medium uppercase tracking-wide">Confidence</p>
          <p className={`text-4xl font-bold ${textColor} mt-1`}>
            {result.confidence}%
          </p>
          <div className="mt-2 flex items-center justify-end gap-1">
            {[...Array(5)].map((_, i) => (
              <div
                key={i}
                className={`w-2 h-2 rounded-full ${
                  i < Math.floor(result.confidence / 20) ? accentColor : 'bg-gray-300'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
      
      {/* Confidence Bar */}
      <div className="mb-6">
        <div className="flex justify-between text-xs text-gray-600 mb-2">
          <span>Confidence Level</span>
          <span className="font-semibold">{result.confidence >= 80 ? 'High' : result.confidence >= 50 ? 'Medium' : 'Low'}</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden shadow-inner">
          <div
            className={`h-full ${accentColor} transition-all duration-1000 ease-out relative overflow-hidden`}
            style={{ width: `${result.confidence}%` }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-30 animate-shimmer"></div>
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="border-t-2 border-gray-300 my-6"></div>
      
      {/* Message Section */}
      <div className={`text-lg ${textColor} font-medium mb-4 flex items-start gap-2`}>
        <span className="text-2xl">{isFake ? '⚠️' : '✓'}</span>
        <p>{result.message}</p>
      </div>
      
      {/* Info Box */}
      <div className="bg-white rounded-lg p-5 shadow-md border-l-4 border-gray-300">
        <div className="flex items-start gap-3">
          <div className="text-2xl">{isFake ? '🚨' : '📰'}</div>
          <div className="flex-1">
            <p className="text-sm text-gray-700 leading-relaxed">
              {isFake ? (
                <>
                  <strong className="text-red-600">Warning:</strong> This article exhibits characteristics commonly found in fake news, including sensational language, lack of credible sources, or misleading information. 
                  <span className="block mt-2 text-gray-600">
                    ✓ Verify from multiple reliable sources<br/>
                    ✓ Check the publication date and author<br/>
                    ✓ Look for corroborating evidence
                  </span>
                </>
              ) : (
                <>
                  <strong className="text-green-600">Analysis:</strong> This article appears to be legitimate based on its content patterns, structure, and language characteristics. 
                  <span className="block mt-2 text-gray-600">
                    ✓ Cross-reference with trusted sources<br/>
                    ✓ Verify specific claims independently<br/>
                    ✓ Consider the publication's reputation
                  </span>
                </>
              )}
            </p>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-3 mt-6">
        <button className="flex-1 bg-white hover:bg-gray-50 text-gray-700 font-medium py-2 px-4 rounded-lg border-2 border-gray-300 transition-all transform hover:scale-105 active:scale-95 flex items-center justify-center gap-2">
          <span>📋</span> Copy Result
        </button>
        <button className="flex-1 bg-white hover:bg-gray-50 text-gray-700 font-medium py-2 px-4 rounded-lg border-2 border-gray-300 transition-all transform hover:scale-105 active:scale-95 flex items-center justify-center gap-2">
          <span>📤</span> Share
        </button>
      </div>
    </div>
  );
};

export default ResultCard;
