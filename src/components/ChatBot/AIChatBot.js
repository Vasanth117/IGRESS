import React, { useState, useRef, useEffect } from 'react';
import { 
  FaRobot, 
  FaPaperPlane, 
  FaMicrophone, 
  FaMicrophoneSlash,
  FaExpand,
  FaCompress,
  FaTimes,
  FaVolumeUp,
  FaVolumeOff,
  FaDownload,
  FaCopy,
  FaLightbulb
} from 'react-icons/fa';
import { MdSmartToy, MdTranslate } from 'react-icons/md';
import './AIChatBot.css';

const AIChatBot = ({ 
  selectedLocation, 
  mapData, 
  onVisualizationRequest,
  onLocationQuery,
  onDataRequest 
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: 'bot',
      content: 'Hello! I\'m your AI assistant for groundwater data analysis. I can help you explore data, create visualizations, and answer questions about water resources. How can I assist you today?',
      timestamp: new Date(),
      suggestions: [
        'Show groundwater levels in Maharashtra',
        'Compare rainfall data for 2023 vs 2024',
        'What are the critical zones in India?',
        'Generate a water quality report'
      ]
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [language, setLanguage] = useState('en');
  
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);
  const recognitionRef = useRef(null);
  const synthesisRef = useRef(null);

  // Sample AI responses and capabilities for future use
  // const aiCapabilities = {
  //   dataQuery: ['groundwater levels', 'rainfall data', 'water quality'],
  //   visualizations: ['charts', 'graphs', 'maps', 'trends'],
  //   locations: ['state', 'district', 'block', 'village'],
  //   analysis: ['trend analysis', 'correlation', 'prediction']
  // };

  const quickSuggestions = [
    'Show me the latest groundwater data',
    'What are the drought-prone areas?',
    'Generate a water quality report',
    'Compare this year with last year',
    'Show rainfall patterns',
    'Find critical groundwater zones',
    'Explain the data quality indicators',
    'What does this color coding mean?'
  ];

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    // Initialize speech recognition
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = false;
      recognitionRef.current.interimResults = false;
      recognitionRef.current.lang = language === 'hi' ? 'hi-IN' : 'en-US';

      recognitionRef.current.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        setInputText(transcript);
        setIsListening(false);
      };

      recognitionRef.current.onerror = () => {
        setIsListening(false);
      };

      recognitionRef.current.onend = () => {
        setIsListening(false);
      };
    }

    // Initialize speech synthesis
    if ('speechSynthesis' in window) {
      synthesisRef.current = window.speechSynthesis;
    }
  }, [language]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const processUserMessage = async (message) => {
    const lowerMessage = message.toLowerCase();
    
    // Simulate AI processing delay
    setIsTyping(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    let response = '';
    let suggestions = [];
    let actions = [];

    // Natural language processing simulation
    if (lowerMessage.includes('groundwater') || lowerMessage.includes('water level')) {
      response = `I found groundwater data for ${selectedLocation?.name || 'the selected region'}. The current groundwater development stage is showing moderate stress levels. Would you like me to show detailed charts or compare with neighboring areas?`;
      suggestions = [
        'Show detailed groundwater charts',
        'Compare with neighboring regions',
        'Show historical trends',
        'Generate assessment report'
      ];
      actions = ['visualization', 'comparison'];
    }
    else if (lowerMessage.includes('rainfall') || lowerMessage.includes('precipitation')) {
      response = `Here's the rainfall analysis for the region. The monsoon patterns show variations from the long-term average. I can create detailed precipitation charts and seasonal comparisons.`;
      suggestions = [
        'Show rainfall charts',
        'Compare seasonal patterns',
        'Analyze drought risk',
        'Show monsoon trends'
      ];
      actions = ['visualization'];
    }
    else if (lowerMessage.includes('critical') || lowerMessage.includes('drought')) {
      response = `I've identified several critical zones based on groundwater depletion rates and rainfall deficits. These areas require immediate attention for water conservation measures.`;
      suggestions = [
        'Show critical zones on map',
        'List conservation measures',
        'Show risk assessment',
        'Generate action plan'
      ];
      actions = ['mapping', 'analysis'];
    }
    else if (lowerMessage.includes('compare') || lowerMessage.includes('comparison')) {
      response = `I can help you compare data across different time periods, regions, or parameters. What specific comparison would you like to see?`;
      suggestions = [
        'Compare years (2023 vs 2024)',
        'Compare states/districts',
        'Compare water quality parameters',
        'Compare seasonal variations'
      ];
      actions = ['comparison'];
    }
    else if (lowerMessage.includes('report') || lowerMessage.includes('generate')) {
      response = `I can generate comprehensive reports with visualizations and analysis. What type of report do you need?`;
      suggestions = [
        'Water quality assessment report',
        'Groundwater status report',
        'Drought risk assessment',
        'Conservation planning report'
      ];
      actions = ['report'];
    }
    else if (lowerMessage.includes('chart') || lowerMessage.includes('graph') || lowerMessage.includes('visualization')) {
      response = `I'll create visualizations for your data. What type of chart would be most helpful?`;
      suggestions = [
        'Bar chart for comparisons',
        'Line chart for trends',
        'Pie chart for distributions',
        'Scatter plot for correlations'
      ];
      actions = ['visualization'];
    }
    else if (lowerMessage.includes('help') || lowerMessage.includes('what can you do')) {
      response = `I can help you with:
      
• **Data Analysis**: Explore groundwater, rainfall, and water quality data
• **Visualizations**: Create charts, graphs, and interactive maps
• **Comparisons**: Compare regions, time periods, and parameters
• **Reports**: Generate comprehensive assessment reports
• **Insights**: Provide data-driven insights and recommendations
• **Natural Language**: Ask questions in plain English or Hindi

Try asking me about specific locations, data types, or analysis you need!`;
      suggestions = quickSuggestions.slice(0, 4);
    }
    else {
      // General AI response
      response = `I understand you're asking about "${message}". Let me analyze the available data and provide relevant insights. Could you be more specific about what aspect you'd like to explore?`;
      suggestions = [
        'Show available data for this region',
        'Explain the current indicators',
        'Suggest analysis options',
        'Help me get started'
      ];
    }

    setIsTyping(false);
    
    const botMessage = {
      id: Date.now(),
      type: 'bot',
      content: response,
      timestamp: new Date(),
      suggestions,
      actions
    };

    setMessages(prev => [...prev, botMessage]);

    // Trigger actions if any
    if (actions.includes('visualization') && onVisualizationRequest) {
      onVisualizationRequest({ type: 'auto', query: message });
    }
    if (actions.includes('mapping') && onLocationQuery) {
      onLocationQuery({ type: 'critical-zones' });
    }
  };

  const handleSendMessage = async () => {
    if (!inputText.trim()) return;

    const userMessage = {
      id: Date.now(),
      type: 'user',
      content: inputText,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    const messageText = inputText;
    setInputText('');

    await processUserMessage(messageText);
  };

  const handleSuggestionClick = (suggestion) => {
    setInputText(suggestion);
    inputRef.current?.focus();
  };

  const handleVoiceInput = () => {
    if (!recognitionRef.current) {
      alert('Speech recognition not supported in this browser');
      return;
    }

    if (isListening) {
      recognitionRef.current.stop();
      setIsListening(false);
    } else {
      recognitionRef.current.start();
      setIsListening(true);
    }
  };

  const handleTextToSpeech = (text) => {
    if (!synthesisRef.current) {
      alert('Text-to-speech not supported in this browser');
      return;
    }

    if (isSpeaking) {
      synthesisRef.current.cancel();
      setIsSpeaking(false);
    } else {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = language === 'hi' ? 'hi-IN' : 'en-US';
      utterance.onend = () => setIsSpeaking(false);
      synthesisRef.current.speak(utterance);
      setIsSpeaking(true);
    }
  };

  const handleCopyMessage = (text) => {
    navigator.clipboard.writeText(text).then(() => {
      // Could show a toast notification
    });
  };

  const handleDownloadChat = () => {
    const chatContent = messages.map(msg => 
      `[${msg.timestamp.toLocaleString()}] ${msg.type.toUpperCase()}: ${msg.content}`
    ).join('\n\n');
    
    const blob = new Blob([chatContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `chat-history-${new Date().toISOString().split('T')[0]}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <>
      {/* Chat Toggle Button */}
      <button 
        className={`chat-toggle-btn ${isOpen ? 'active' : ''}`}
        onClick={() => setIsOpen(!isOpen)}
        title="AI Assistant"
      >
        <FaRobot />
        {!isOpen && <span className="notification-dot"></span>}
      </button>

      {/* Chat Interface */}
      {isOpen && (
        <div className={`ai-chatbot ${isExpanded ? 'expanded' : ''}`}>
          {/* Chat Header */}
          <div className="chat-header">
            <div className="header-info">
              <div className="bot-avatar">
                <MdSmartToy />
              </div>
              <div className="bot-details">
                <h4>AI Assistant</h4>
                <span className="status">Online • Ready to help</span>
              </div>
            </div>
            <div className="header-controls">
              <button 
                className="control-btn"
                onClick={() => setLanguage(language === 'en' ? 'hi' : 'en')}
                title={`Switch to ${language === 'en' ? 'Hindi' : 'English'}`}
              >
                <MdTranslate />
              </button>
              <button 
                className="control-btn"
                onClick={handleDownloadChat}
                title="Download Chat"
              >
                <FaDownload />
              </button>
              <button 
                className="control-btn"
                onClick={() => setIsExpanded(!isExpanded)}
                title={isExpanded ? 'Minimize' : 'Expand'}
              >
                {isExpanded ? <FaCompress /> : <FaExpand />}
              </button>
              <button 
                className="control-btn close-btn"
                onClick={() => setIsOpen(false)}
                title="Close"
              >
                <FaTimes />
              </button>
            </div>
          </div>

          {/* Chat Messages */}
          <div className="chat-messages">
            {messages.map(message => (
              <div key={message.id} className={`message ${message.type}`}>
                <div className="message-content">
                  <div className="message-text">
                    {message.content}
                  </div>
                  <div className="message-actions">
                    <button 
                      className="action-btn"
                      onClick={() => handleCopyMessage(message.content)}
                      title="Copy"
                    >
                      <FaCopy />
                    </button>
                    {message.type === 'bot' && (
                      <button 
                        className="action-btn"
                        onClick={() => handleTextToSpeech(message.content)}
                        title={isSpeaking ? 'Stop' : 'Read aloud'}
                      >
                        {isSpeaking ? <FaVolumeOff /> : <FaVolumeUp />}
                      </button>
                    )}
                  </div>
                </div>
                
                {message.suggestions && (
                  <div className="message-suggestions">
                    {message.suggestions.map((suggestion, index) => (
                      <button
                        key={index}
                        className="suggestion-btn"
                        onClick={() => handleSuggestionClick(suggestion)}
                      >
                        {suggestion}
                      </button>
                    ))}
                  </div>
                )}
                
                <div className="message-timestamp">
                  {message.timestamp.toLocaleTimeString()}
                </div>
              </div>
            ))}
            
            {isTyping && (
              <div className="message bot typing">
                <div className="message-content">
                  <div className="typing-indicator">
                    <span></span>
                    <span></span>
                    <span></span>
                  </div>
                </div>
              </div>
            )}
            
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Suggestions */}
          {messages.length === 1 && (
            <div className="quick-suggestions">
              <div className="suggestions-header">
                <FaLightbulb />
                <span>Try asking:</span>
              </div>
              <div className="suggestions-grid">
                {quickSuggestions.slice(0, 6).map((suggestion, index) => (
                  <button
                    key={index}
                    className="quick-suggestion"
                    onClick={() => handleSuggestionClick(suggestion)}
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Chat Input */}
          <div className="chat-input">
            <div className="input-container">
              <textarea
                ref={inputRef}
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder={language === 'hi' ? 'अपना प्रश्न यहाँ लिखें...' : 'Type your question here...'}
                rows="1"
                className="message-input"
              />
              <div className="input-actions">
                <button
                  className={`action-btn voice-btn ${isListening ? 'listening' : ''}`}
                  onClick={handleVoiceInput}
                  title={isListening ? 'Stop listening' : 'Voice input'}
                >
                  {isListening ? <FaMicrophoneSlash /> : <FaMicrophone />}
                </button>
                <button
                  className="action-btn send-btn"
                  onClick={handleSendMessage}
                  disabled={!inputText.trim()}
                  title="Send message"
                >
                  <FaPaperPlane />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default AIChatBot;
