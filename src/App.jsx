/* eslint-disable no-unused-vars */
// App.jsx - REMOVE CONNECTION MESSAGES
import React, { useState, useEffect, useRef } from 'react';
import Navbar from './components/Navbar';
import ChatMessages from './components/ChatMessages';
import ChatInput from './components/ChatInput';
import { sendMessageToAPI,  } from './services/chatService';

function App() {
  const [isDarkMode, setIsDarkMode] = useState(() => {
    return localStorage.getItem('theme') === 'dark' || 
           window.matchMedia('(prefers-color-scheme: dark)').matches;
  });
  
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState(() => {
    const saved = localStorage.getItem('chatMessages');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        localStorage.removeItem('chatMessages');
        return getWelcomeMessage();
      }
    }
    return getWelcomeMessage();
  });
  
  const [isTyping, setIsTyping] = useState(false);
  const [isConnected, setIsConnected] = useState(false);
  const chatContainerRef = useRef(null);

  // Helper function for welcome message
// In App.jsx, update getWelcomeMessage function:
function getWelcomeMessage() {
  return [
    { 
      id: 1, 
      text: `Hi! I'm Lumina, your Ambo University assistant. How can I help you today?`, 
      isUser: false, 
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ];
}
  // Initialize and test connection (silently in background)
  useEffect(() => {
    const initialize = async () => {
      try {
        // Clean up any old connection messages from localStorage
        if (messages.length > 1) {
          const cleanedMessages = messages.filter(msg => 
            !msg.text.includes('System Ready') && 
            !msg.text.includes('Connection Issue') &&
            !msg.text.includes('AI assistant connected')
          );
          
          if (cleanedMessages.length < messages.length) {
            setMessages(cleanedMessages);
            localStorage.setItem('chatMessages', JSON.stringify(cleanedMessages));
          }
        }
      } catch (error) {
        setIsConnected(false);
      }
    };
    
    initialize();
  }, []);

  // Save messages to localStorage
  useEffect(() => {
    if (messages.length > 1) {
      localStorage.setItem('chatMessages', JSON.stringify(messages));
    }
  }, [messages]);

  // Toggle theme
  const toggleTheme = () => {
    const newMode = !isDarkMode;
    setIsDarkMode(newMode);
    localStorage.setItem('theme', newMode ? 'dark' : 'light');
  };

  // Toggle mobile menu
  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  // Handle New Chat
  const handleNewChat = () => {
    if (window.confirm('Start a new chat? This will clear the current conversation.')) {
      setMessages(getWelcomeMessage());
      localStorage.removeItem('chatMessages');
    }
  };

  // Handle sending messages
  const handleSendMessage = async () => {
    if (!message.trim()) return;

    const userMessage = {
      id: Date.now(),
      text: message,
      isUser: true,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMessage]);
    setMessage('');
    setIsTyping(true);

    try {
      const aiResponse = await sendMessageToAPI(message);
      
      const botMessage = {
        id: Date.now() + 1,
        text: aiResponse,
        isUser: false,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      
      setMessages(prev => [...prev, botMessage]);
    } catch (error) {
      setMessages(prev => [...prev, {
        id: Date.now() + 1,
        text: `**❌ Error**\n\nSorry, I encountered an unexpected error.\n\nPlease try again in a moment.`,
        isUser: false,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }]);
    } finally {
      setIsTyping(false);
    }
  };

  // Handle Enter key
  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  // Scroll to bottom
  useEffect(() => {
    if (chatContainerRef.current) {
      const scrollToBottom = () => {
        chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
      };
      
      setTimeout(scrollToBottom, 100);
    }
  }, [messages, isTyping]);

  return (
    <div className={`${isDarkMode ? 'dark' : ''}`}>
      <div className={`fixed inset-0 overflow-hidden transition-colors duration-300 ${
        isDarkMode ? 'bg-black' : 'bg-white'
      }`}>
        
        {/* Your Beautiful Navbar - REMOVED connection status */}
        <div className="absolute top-0 left-0 right-0 z-20">
          <Navbar 
            isDarkMode={isDarkMode}
            toggleTheme={toggleTheme}
            toggleMobileMenu={toggleMobileMenu}
            isMobileMenuOpen={isMobileMenuOpen}
            onNewChat={handleNewChat}
          />
        </div>

        {/* Chat Messages Area */}
        <ChatMessages 
          messages={messages}
          chatContainerRef={chatContainerRef}
          isDarkMode={isDarkMode}
          isTyping={isTyping}
        />

        {/* Chat Input Area */}
        <ChatInput 
          message={message}
          setMessage={setMessage}
          handleSendMessage={handleSendMessage}
          handleKeyPress={handleKeyPress}
          isDarkMode={isDarkMode}
        />

        {/* Mobile Floating Action Button */}
        <div className="absolute bottom-24 right-4 md:hidden">
          <button
            onClick={handleNewChat}
            className={`p-4 rounded-full shadow-lg ${
              isDarkMode
                ? 'bg-gray-800 text-gray-300 hover:bg-gray-700 border border-gray-700'
                : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
            }`}
            title="New Chat"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;