import React, { useRef } from 'react';

const ChatInput = ({ message, setMessage, handleSendMessage, isDarkMode }) => {
  const textareaRef = useRef(null);

  const handleInputChange = (e) => {
    setMessage(e.target.value);
    
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      const newHeight = Math.min(textareaRef.current.scrollHeight, 120);
      textareaRef.current.style.height = `${newHeight}px`;
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  // Custom scrollbar styles
  const scrollbarStyles = `
    /* Beautiful custom scrollbar */
    .custom-scrollbar::-webkit-scrollbar {
      width: 4px;
    }
    
    .custom-scrollbar::-webkit-scrollbar-track {
      background: transparent;
    }
    
    .custom-scrollbar::-webkit-scrollbar-thumb {
      background: rgba(0, 0, 0, 0.1);
      border-radius: 2px;
    }
    
    .custom-scrollbar::-webkit-scrollbar-thumb:hover {
      background: rgba(0, 0, 0, 0.2);
    }
    
    .dark .custom-scrollbar::-webkit-scrollbar-thumb {
      background: rgba(255, 255, 255, 0.1);
    }
    
    .dark .custom-scrollbar::-webkit-scrollbar-thumb:hover {
      background: rgba(255, 255, 255, 0.2);
    }
    
    /* Firefox scrollbar */
    .custom-scrollbar {
      scrollbar-width: thin;
      scrollbar-color: rgba(0, 0, 0, 0.1) transparent;
    }
    
    .dark .custom-scrollbar {
      scrollbar-color: rgba(255, 255, 255, 0.1) transparent;
    }
  `;

  return (
    <>
      {/* Inject custom scrollbar styles */}
      <style>{scrollbarStyles}</style>
      
      <div className={`fixed bottom-0 left-0 right-0 ${
        isDarkMode 
          ? 'bg-gradient-to-t from-black via-black/95 to-transparent' 
          : 'bg-gradient-to-t from-white via-white/95 to-transparent'
      }`}>
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 pb-6 pt-4">
          {/* Beautiful floating container */}
          <div className={`relative rounded-2xl transition-all duration-300 ${
            isDarkMode 
              ? 'bg-[#1a1a1a] backdrop-blur-sm border border-[#2a2a2a] shadow-2xl shadow-black/20' 
              : 'bg-white backdrop-blur-sm border border-[#e5e5e5] shadow-2xl shadow-gray-200/30'
          }`}>
            {/* Subtle glow effect on focus */}
            <div className={`absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 ${
              message.trim() 
                ? isDarkMode ? 'bg-white/5' : 'bg-black/5' 
                : ''
            }`}></div>
            
            <div className="relative flex items-end p-5">
              {/* Elegant text area with custom scrollbar */}
              <div className="flex-grow relative">
                <textarea
                  ref={textareaRef}
                  value={message}
                  onChange={handleInputChange}
                  onKeyDown={handleKeyPress}
                  placeholder=" " // Empty placeholder for floating label
                  rows="1"
                  className={`w-full resize-none outline-none pr-14 text-base leading-relaxed custom-scrollbar ${
                    isDarkMode 
                      ? 'bg-transparent text-white' 
                      : 'bg-transparent text-[#1a1a1a]'
                  }`}
                  style={{
                    minHeight: '28px',
                    maxHeight: '120px',
                    paddingTop: '8px'
                  }}
                />
                
                {/* Floating label with proper spacing */}
                <label className={`absolute left-0 -top-2.5 text-xs font-medium transition-all duration-200 ${
                  message 
                    ? isDarkMode ? 'text-[#888888]' : 'text-[#666666]'
                    : 'text-transparent'
                }`}>
                  Message
                </label>
                
                {/* Visible placeholder with true gray */}
                <div className={`absolute left-0 top-0 text-base pointer-events-none pt-2 ${
                  message ? 'opacity-0' : 'opacity-70'
                } ${isDarkMode ? 'text-[#888888]' : 'text-[#666666]'}`}>
                  Type your message...
                </div>
              </div>

              {/* Send button with true colors */}
              <button
                onClick={handleSendMessage}
                disabled={!message.trim()}
                className={`absolute right-5 bottom-5 flex items-center justify-center rounded-full p-3 transition-all duration-300 ${
                  message.trim()
                    ? isDarkMode
                      ? 'bg-white text-black hover:bg-[#f0f0f0] active:scale-95 shadow-lg'
                      : 'bg-black text-white hover:bg-[#333333] active:scale-95 shadow-lg'
                    : isDarkMode
                      ? 'bg-[#2a2a2a] text-[#666666]'
                      : 'bg-[#f5f5f5] text-[#999999]'
                } ${message.trim() ? 'opacity-100' : 'opacity-50'}`}
              >
                <svg 
                  className="w-5 h-5" 
                  viewBox="0 0 24 24" 
                  fill="none"
                >
                  <path 
                    d="M22 2L11 13"
                    stroke="currentColor" 
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path 
                    d="M22 2L15 22L11 13L2 9L22 2Z"
                    stroke="currentColor" 
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    fill={message.trim() ? "currentColor" : "none"}
                  />
                </svg>
              </button>
            </div>

            {/* Bottom status bar with custom grays */}
            <div className={`px-5 py-3 border-t ${
              isDarkMode 
                ? 'border-[#2a2a2a]' 
                : 'border-[#f0f0f0]'
            }`}>
              <div className="flex justify-between items-center">
                <div className="flex items-center space-x-4">
                  {/* Character counter */}
                  <div className={`text-xs font-medium ${
                    isDarkMode ? 'text-[#888888]' : 'text-[#666666]'
                  }`}>
                    {message.length}/1000
                  </div>
                  
                  {/* Beautiful dot separator */}
                  <div className={`w-1 h-1 rounded-full ${
                    isDarkMode ? 'bg-[#444444]' : 'bg-[#e0e0e0]'
                  }`}></div>
                  
                  {/* Status with breathing room */}
                  <div className={`text-xs ${
                    isDarkMode ? 'text-[#aaaaaa]' : 'text-[#555555]'
                  }`}>
                    {message.trim() ? 'Ready to send' : 'Start typing...'}
                  </div>
                </div>
                
                {/* Keyboard hint */}
                <div className={`hidden sm:flex items-center space-x-2 text-xs ${
                  isDarkMode ? 'text-[#888888]' : 'text-[#666666]'
                }`}>
                  <span>Press</span>
                  <kbd className={`px-2 py-1 rounded font-sans ${
                    isDarkMode 
                      ? 'bg-[#2a2a2a] text-[#cccccc]' 
                      : 'bg-[#f5f5f5] text-[#555555]'
                  }`}>
                    Enter
                  </kbd>
                  <span>to send</span>
                </div>
              </div>
            </div>
          </div>

          {/* Footer note with proper spacing */}
          <div className="mt-5 text-center">
            <p className={`text-xs ${
              isDarkMode ? 'text-[#888888]' : 'text-[#666666]'
            }`}>
              Press <span className="font-medium text-[#888888] dark:text-[#aaaaaa]">Shift + Enter</span> for new line
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default ChatInput;