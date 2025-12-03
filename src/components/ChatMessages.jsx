/* eslint-disable no-useless-escape */
import React, { useState, useEffect } from 'react';

const ChatMessages = ({ messages, chatContainerRef, isDarkMode, isTyping }) => {
  const [typingDots, setTypingDots] = useState(0);
  const [lastUserMessageId, setLastUserMessageId] = useState(null);
  const [streamingText, setStreamingText] = useState('');

  // Typing animation
  useEffect(() => {
    if (isTyping) {
      const interval = setInterval(() => {
        setTypingDots((prev) => (prev + 1) % 4);
      }, 300);
      return () => clearInterval(interval);
    } else {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setTypingDots(0);
    }
  }, [isTyping]);
// AI character-by-character streaming
useEffect(() => {
  const lastMessage = messages[messages.length - 1];

  // Only animate AI messages
  if (!lastMessage || lastMessage.isUser) return;

  let i = 0;
  setStreamingText('');

  const interval = setInterval(() => {
    i++;
    setStreamingText(lastMessage.text.slice(0, i));

    if (i >= lastMessage.text.length) clearInterval(interval);
  }, 5); // typing speed

  return () => clearInterval(interval);
}, [messages]);

  // Track last user message to improve scrolling
  useEffect(() => {
    const userMessages = messages.filter(msg => msg.isUser);
    if (userMessages.length > 0) {
      setLastUserMessageId(userMessages[userMessages.length - 1].id);
    }
  }, [messages]);

  // Auto-scroll handling - ONLY scroll for user messages, NOT AI responses
  useEffect(() => {
    if (!chatContainerRef.current || !lastUserMessageId) return;

    const lastUserMessageElement = document.getElementById(`message-${lastUserMessageId}`);
    if (lastUserMessageElement) {
      // Scroll to show the user message near the top (just below navbar)
      const navbarHeight = 80; // Approximate navbar height
      const messageOffset = lastUserMessageElement.offsetTop - navbarHeight - 20;
      
      // Smooth scroll to show user message comfortably below navbar
      chatContainerRef.current.scrollTo({
        top: messageOffset,
        behavior: 'smooth'
      });
    }
  }, [lastUserMessageId, chatContainerRef]);

  // Function to render links in messages
  const renderMessageWithLinks = (text) => {
    const urlRegex = /(https?:\/\/[^\s]+)/g;
    const parts = text.split(urlRegex);
    
    return parts.map((part, index) => {
      if (urlRegex.test(part)) {
        return (
          <a
            key={index}
            href={part}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center gap-1 ${
              isDarkMode 
                ? 'text-blue-400 hover:text-blue-300' 
                : 'text-blue-600 hover:text-blue-500'
            } underline underline-offset-2`}
            onClick={(e) => e.stopPropagation()}
          >
            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
              <path d="M11 3a1 1 0 100 2h2.586l-6.293 6.293a1 1 0 101.414 1.414L15 6.414V9a1 1 0 102 0V4a1 1 0 00-1-1h-5z" />
              <path d="M5 5a2 2 0 00-2 2v8a2 2 0 002 2h8a2 2 0 002-2v-3a1 1 0 10-2 0v3H5V7h3a1 1 0 000-2H5z" />
            </svg>
            {part.replace('https://', '').replace('http://', '').split('/')[0]}
          </a>
        );
      }
      return renderFormattedText(part);
    });
  };

  // Function to render bold text (**text**) and italic (*text*)
  const renderFormattedText = (text) => {
    // First handle bold text
    const boldRegex = /\*\*(.*?)\*\*/g;
    const parts = text.split(boldRegex);
    
    return parts.map((part, index) => {
      if (index % 2 === 1) {
        // Bold text
        return <strong key={index} className="font-semibold">{part}</strong>;
      }
      
      // Handle italic text within non-bold parts
      const italicRegex = /\*(.*?)\*/g;
      const italicParts = part.split(italicRegex);
      
      return italicParts.map((italicPart, italicIndex) => {
        if (italicIndex % 2 === 1) {
          // Italic text
          return <em key={`${index}-${italicIndex}`} className="italic">{italicPart}</em>;
        }
        return italicPart;
      });
    });
  };

  // Function to render numbered lists
  const renderNumberedList = (text) => {
    const lines = text.split('\n');
    return lines.map((line, lineIndex) => {
      // Check if line starts with a number and period
      const numberedMatch = line.match(/^(\d+)\.\s+(.*)/);
      if (numberedMatch) {
        return (
          <div key={lineIndex} className="flex items-start gap-3 ml-1 mb-1">
            <span className={`flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-xs ${
              isDarkMode 
                ? 'bg-gray-700 text-gray-300' 
                : 'bg-gray-200 text-gray-700'
            }`}>
              {numberedMatch[1]}
            </span>
            <span>{renderMessageWithLinks(numberedMatch[2])}</span>
          </div>
        );
      }
      
      // Check for bullet points
      if (line.trim().startsWith('- ') || line.trim().startsWith('• ')) {
        return (
          <div key={lineIndex} className="flex items-start gap-3 ml-1 mb-1">
            <span className={`mt-1.5 flex-shrink-0 w-1.5 h-1.5 rounded-full ${
              isDarkMode ? 'bg-gray-500' : 'bg-gray-400'
            }`}></span>
            <span>{renderMessageWithLinks(line.replace(/^[-\•]\s+/, ''))}</span>
          </div>
        );
      }
      
      return (
        <div key={lineIndex} className="mb-1">
          {renderMessageWithLinks(line)}
        </div>
      );
    });
  };

  // Custom scrollbar styles for chat
  const scrollbarStyles = `
    .chat-custom-scrollbar::-webkit-scrollbar {
      width: 4px;
    }
    
    .chat-custom-scrollbar::-webkit-scrollbar-track {
      background: transparent;
    }
    
    .chat-custom-scrollbar::-webkit-scrollbar-thumb {
      background: rgba(0, 0, 0, 0.08);
      border-radius: 2px;
    }
    
    .chat-custom-scrollbar::-webkit-scrollbar-thumb:hover {
      background: rgba(0, 0, 0, 0.12);
    }
    
    .dark .chat-custom-scrollbar::-webkit-scrollbar-thumb {
      background: rgba(255, 255, 255, 0.08);
    }
    
    .dark .chat-custom-scrollbar::-webkit-scrollbar-thumb:hover {
      background: rgba(255, 255, 255, 0.12);
    }
    
    .chat-custom-scrollbar {
      scrollbar-width: thin;
      scrollbar-color: rgba(0, 0, 0, 0.08) transparent;
    }
    
    .dark .chat-custom-scrollbar {
      scrollbar-color: rgba(255, 255, 255, 0.08) transparent;
    }
  `;

  return (
    <>
      <style>{scrollbarStyles}</style>
      
      <div 
        ref={chatContainerRef}
        className="chat-custom-scrollbar absolute top-0 bottom-0 left-0 right-0 overflow-y-auto px-4 overflow-x-hidden"
      >
        <div className="max-w-3xl mx-auto pt-28 pb-32 px-2 sm:px-4"> {/* Increased top padding to push content below navbar */}
          {/* Welcome message */}
          {messages.length <= 1 && !isTyping && (
            <div className="text-center mb-12 pt-8">
              <div className={`inline-block rounded-full px-6 py-3 ${
                isDarkMode 
                  ? 'bg-[#2a2a2a] text-[#aaaaaa] border border-[#333333]' 
                  : 'bg-[#f5f5f5] text-[#666666] border border-[#e5e5e5]'
              }`}>
                <p className="text-sm font-medium">
                  <span className="opacity-70">💬</span> Ask Lumina about campus locations, departments, or anything else!
                </p>
              </div>
            </div>
          )}

          {/* Messages */}
          {messages.map((msg, index) => (
            <div 
              id={`message-${msg.id}`}
              key={msg.id}
              className={`mb-8 ${msg.isUser ? 'text-right' : 'text-left'}`}
            >
              <div className={`inline-block max-w-[85%] ${msg.isUser ? 'ml-auto' : ''}`}>
                {/* Message bubble */}
                <div className={`relative rounded-2xl px-5 py-4 ${
                  msg.isUser 
                  ? isDarkMode 
                    ? 'bg-black text-white border border-[#333333]' 
                    : 'bg-black text-white border border-[#1a1a1a]'
                  : isDarkMode 
                    ? 'bg-[#1a1a1a] text-[#f0f0f0] border border-[#2a2a2a]' 
                    : 'bg-[#f5f5f5] text-[#333333] border border-[#e5e5e5]'
                }`}>
                  <div className="whitespace-pre-wrap leading-relaxed text-[15px] tracking-[0.01em]">
                    {!msg.isUser && index === messages.length - 1
  ? renderNumberedList(streamingText)
  : renderNumberedList(msg.text)}
                  </div>
                  
                  {/* Message status indicator for user messages */}
                  {msg.isUser && index === messages.length - 1 && (
                    <div className="absolute -bottom-2 right-3">
                      <svg className="w-3 h-3" viewBox="0 0 12 12" fill="none">
                        <circle cx="6" cy="6" r="5" fill="#22c55e" stroke={isDarkMode ? "#1a1a1a" : "#f5f5f5"} strokeWidth="1"/>
                        <path d="M4 6L5.5 7.5L8 4.5" stroke="white" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </div>
                  )}
                </div>
                
                {/* Timestamp */}
                <div className={`mt-2 text-xs ${msg.isUser ? 'text-right' : 'text-left'} ${
                  isDarkMode ? 'text-[#888888]' : 'text-[#666666]'
                }`}>
                  {msg.timestamp}
                </div>
              </div>
            </div>
          ))}

          {/* AI Typing Indicator */}
          {isTyping && (
            <div className="text-left mb-8">
              <div className="inline-block max-w-[85%]">
                <div className={`relative rounded-2xl px-5 py-4 ${
                  isDarkMode 
                    ? 'bg-[#1a1a1a] text-[#f0f0f0] border border-[#2a2a2a]' 
                    : 'bg-[#f5f5f5] text-[#333333] border border-[#e5e5e5]'
                }`}>
                  <div className="flex items-center space-x-3">
                    <div className="flex space-x-1">
                      <div className={`w-2 h-2 rounded-full ${
                        isDarkMode ? 'bg-[#aaaaaa]' : 'bg-[#666666]'
                      } ${typingDots >= 1 ? 'opacity-100' : 'opacity-40'} transition-opacity duration-200`}></div>
                      <div className={`w-2 h-2 rounded-full ${
                        isDarkMode ? 'bg-[#aaaaaa]' : 'bg-[#666666]'
                      } ${typingDots >= 2 ? 'opacity-100' : 'opacity-40'} transition-opacity duration-200 delay-75`}></div>
                      <div className={`w-2 h-2 rounded-full ${
                        isDarkMode ? 'bg-[#aaaaaa]' : 'bg-[#666666]'
                      } ${typingDots >= 3 ? 'opacity-100' : 'opacity-40'} transition-opacity duration-200 delay-150`}></div>
                    </div>
                    <span className={`text-sm ${isDarkMode ? 'text-[#aaaaaa]' : 'text-[#666666]'}`}>
                      Lumina is thinking...
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}
          
          {/* Breathing space at bottom */}
          <div className="min-h-[40px]"></div> {/* Reduced breathing space */}
        </div>
      </div>
    </>
  );
};

export default ChatMessages;