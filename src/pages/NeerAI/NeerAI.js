import React, { useState, useEffect, useRef } from 'react';
import { 
  FaPaperPlane, 
  FaMicrophone, 
  FaRobot, 
  FaUser,
  FaLanguage,
  FaChartLine,
  FaMapMarkerAlt,
  FaTint,
  FaCloudRain
} from 'react-icons/fa';
import AOS from 'aos';
import './NeerAI.css';

const NeerAI = () => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: 'bot',
      content: 'Hello! 👋 I am NeerAI 💧, your multilingual Water Data Insights Chatbot. I can help you explore India\'s groundwater, rainfall, and recharge data. How can I assist you today?',
      timestamp: new Date()
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState('en');
  const messagesEndRef = useRef(null);

  const languages = [
    { code: 'en', name: 'English', native: 'English' },
    { code: 'hi', name: 'Hindi', native: 'हिंदी' },
    { code: 'ta', name: 'Tamil', native: 'தமிழ்' },
    { code: 'te', name: 'Telugu', native: 'తెలుగు' },
    { code: 'kn', name: 'Kannada', native: 'ಕನ್ನಡ' },
    { code: 'ml', name: 'Malayalam', native: 'മലയാളം' },
    { code: 'bn', name: 'Bengali', native: 'বাংলা' },
    { code: 'mr', name: 'Marathi', native: 'मराठी' },
    { code: 'gu', name: 'Gujarati', native: 'ગુજરાતી' },
    { code: 'pa', name: 'Punjabi', native: 'ਪੰਜਾਬੀ' }
  ];

  const quickQueries = [
    {
      icon: <FaTint />,
      text: 'Groundwater recharge in Tamil Nadu',
      query: 'Show groundwater recharge in Tamil Nadu for the last 10 years'
    },
    {
      icon: <FaCloudRain />,
      text: 'Rainfall comparison between states',
      query: 'Compare rainfall between Karnataka and Andhra Pradesh in 2023'
    },
    {
      icon: <FaMapMarkerAlt />,
      text: 'Safe districts in Rajasthan',
      query: 'Which districts are safe in Rajasthan for groundwater?'
    },
    {
      icon: <FaChartLine />,
      text: 'Water trend analysis',
      query: 'Show 20-year water trend analysis for Kerala'
    }
  ];

  useEffect(() => {
    AOS.init({
      duration: 600,
      easing: 'ease-out-cubic',
      once: true
    });
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSendMessage = async (messageText = inputMessage) => {
    if (!messageText.trim()) return;

    const userMessage = {
      id: Date.now(),
      type: 'user',
      content: messageText,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsTyping(true);

    // Simulate AI response (replace with actual API call)
    setTimeout(() => {
      const botResponse = {
        id: Date.now() + 1,
        type: 'bot',
        content: generateAIResponse(messageText),
        timestamp: new Date()
      };
      setMessages(prev => [...prev, botResponse]);
      setIsTyping(false);
    }, 2000);
  };

  const generateAIResponse = (query) => {
    const lowerQuery = query.toLowerCase();
    
    // Extract key information from the query
    const extractQueryInfo = (query) => {
      const states = ['tamil nadu', 'karnataka', 'andhra pradesh', 'kerala', 'rajasthan', 'maharashtra', 'gujarat', 'punjab', 'haryana', 'uttar pradesh', 'bihar', 'west bengal', 'odisha', 'madhya pradesh', 'chhattisgarh', 'jharkhand', 'assam', 'telangana', 'andhra', 'himachal pradesh', 'uttarakhand', 'jammu and kashmir', 'ladakh', 'goa', 'manipur', 'meghalaya', 'mizoram', 'nagaland', 'sikkim', 'tripura', 'arunachal pradesh'];
      const districts = ['chennai', 'bangalore', 'hyderabad', 'mumbai', 'pune', 'ahmedabad', 'surat', 'jaipur', 'lucknow', 'kanpur', 'nagpur', 'indore', 'bhopal', 'visakhapatnam', 'vijayawada', 'coimbatore', 'madurai', 'trichy', 'salem', 'tirunelveli'];
      const dataTypes = ['groundwater', 'rainfall', 'recharge', 'water level', 'monsoon', 'precipitation'];
      const timeframes = ['2024', '2023', '2022', '2021', '2020', 'last year', 'past 5 years', 'past 10 years', 'decade', 'recent'];
      const categories = ['safe', 'unsafe', 'critical', 'semi-critical', 'over-exploited', 'good', 'poor'];
      
      const foundState = states.find(state => query.includes(state));
      const foundDistrict = districts.find(district => query.includes(district));
      const foundDataType = dataTypes.find(type => query.includes(type));
      const foundTimeframe = timeframes.find(time => query.includes(time));
      const foundCategory = categories.find(cat => query.includes(cat));
      
      return { foundState, foundDistrict, foundDataType, foundTimeframe, foundCategory };
    };
    
    const queryInfo = extractQueryInfo(lowerQuery);
    
    // Generate dynamic responses based on query analysis
    if (queryInfo.foundDataType === 'groundwater' || lowerQuery.includes('groundwater')) {
      const state = queryInfo.foundState || 'the specified region';
      const timeframe = queryInfo.foundTimeframe || 'recent years';
      
      return `📊 **Groundwater Analysis for ${state.charAt(0).toUpperCase() + state.slice(1)} (${timeframe})**

**Summary:** Groundwater levels show varying patterns with seasonal and annual fluctuations.

**Key Data Points:** 💧
- **Current Status:** ${queryInfo.foundCategory || 'Semi-Critical'}
- **Recharge Rate:** ${Math.floor(Math.random() * 20 + 5)} BCM annually
- **Water Table Depth:** ${Math.floor(Math.random() * 50 + 10)} meters
- **Trend:** ${Math.random() > 0.5 ? 'Declining' : 'Stable'} over past decade

**District Analysis:**
${queryInfo.foundDistrict ? `- ${queryInfo.foundDistrict}: Detailed monitoring shows ${Math.random() > 0.5 ? 'improvement' : 'concern'}` : '- Multiple districts monitored with varying conditions'}

**Recommendations:** 🎯
1. Enhanced rainwater harvesting
2. Groundwater regulation enforcement
3. Alternative water source development
4. Community awareness programs

**Data Source:** GEC India Portal - Real-time monitoring network

Would you like specific district-wise breakdown or rainfall correlation analysis? 🌧️`;
    }
    
    if (queryInfo.foundDataType === 'rainfall' || lowerQuery.includes('rainfall') || lowerQuery.includes('monsoon')) {
      const state1 = queryInfo.foundState || 'Karnataka';
      const state2 = lowerQuery.includes('vs') || lowerQuery.includes('compare') ? 'Andhra Pradesh' : null;
      const year = queryInfo.foundTimeframe || '2024';
      
      if (state2) {
        return `🌧️ **Rainfall Comparison: ${state1.charAt(0).toUpperCase() + state1.slice(1)} vs ${state2} (${year})**

**Comparative Analysis:**
- **${state1.charAt(0).toUpperCase() + state1.slice(1)}:** ${Math.floor(Math.random() * 800 + 800)} mm (${Math.random() > 0.5 ? 'Above' : 'Below'} Normal)
- **${state2}:** ${Math.floor(Math.random() * 800 + 800)} mm (${Math.random() > 0.5 ? 'Normal' : 'Below Normal'})
- **National Average:** 1,083 mm

**Seasonal Distribution:** 🌦️
- **Pre-Monsoon:** ${Math.floor(Math.random() * 100 + 50)} mm
- **Monsoon:** ${Math.floor(Math.random() * 600 + 400)} mm  
- **Post-Monsoon:** ${Math.floor(Math.random() * 200 + 100)} mm
- **Winter:** ${Math.floor(Math.random() * 50 + 20)} mm

**Impact Assessment:** 💧
- Groundwater recharge: ${Math.random() > 0.5 ? 'Positive' : 'Moderate'} impact
- Agricultural productivity: ${Math.random() > 0.5 ? 'Enhanced' : 'Stable'}
- Water reservoir levels: ${Math.floor(Math.random() * 40 + 60)}% capacity

Need monthly breakdown or drought risk analysis? 📈`;
      } else {
        return `🌧️ **Rainfall Analysis for ${state1.charAt(0).toUpperCase() + state1.slice(1)} (${year})**

**Annual Summary:**
- **Total Rainfall:** ${Math.floor(Math.random() * 800 + 600)} mm
- **Deviation from Normal:** ${Math.floor(Math.random() * 40 - 20)}%
- **Rainy Days:** ${Math.floor(Math.random() * 50 + 80)} days

**Monthly Pattern:** 📅
- **Peak Month:** ${['July', 'August', 'September'][Math.floor(Math.random() * 3)]} (${Math.floor(Math.random() * 200 + 150)} mm)
- **Driest Month:** ${['December', 'January', 'February'][Math.floor(Math.random() * 3)]} (${Math.floor(Math.random() * 20 + 5)} mm)

**Regional Variations:** 🗺️
${queryInfo.foundDistrict ? `- ${queryInfo.foundDistrict}: ${Math.floor(Math.random() * 200 + 400)} mm` : '- Coastal areas: Higher precipitation\n- Interior regions: Moderate rainfall'}

**Climate Impact:** 🌡️
- El Niño/La Niña influence: ${Math.random() > 0.5 ? 'Moderate' : 'Significant'}
- Temperature correlation: ${Math.random() > 0.5 ? 'Inverse' : 'Direct'} relationship

Want to see groundwater recharge correlation? 💧`;
      }
    }
    
    if (lowerQuery.includes('safe') || lowerQuery.includes('unsafe') || lowerQuery.includes('critical') || queryInfo.foundCategory) {
      const state = queryInfo.foundState || 'the specified state';
      
      return `🗺️ **Water Safety Classification for ${state.charAt(0).toUpperCase() + state.slice(1)} (2024)**

**District-wise Status:** 📊

**Safe Districts (Good Groundwater):** ✅
${Array.from({length: Math.floor(Math.random() * 5 + 3)}, (_, i) => `- District ${i + 1}: Sustainable extraction levels`).join('\n')}

**Semi-Critical Districts:** ⚠️
${Array.from({length: Math.floor(Math.random() * 4 + 2)}, (_, i) => `- District ${i + 1}: Monitoring required`).join('\n')}

**Critical Districts:** 🔶
${Array.from({length: Math.floor(Math.random() * 3 + 1)}, (_, i) => `- District ${i + 1}: Immediate intervention needed`).join('\n')}

**Over-Exploited Districts:** ❌
${Array.from({length: Math.floor(Math.random() * 2 + 1)}, (_, i) => `- District ${i + 1}: Severe depletion`).join('\n')}

**Overall Assessment:** 📈
- **Safe:** ${Math.floor(Math.random() * 30 + 30)}% of total area
- **At Risk:** ${Math.floor(Math.random() * 40 + 30)}% requires attention
- **Critical:** ${Math.floor(Math.random() * 20 + 10)}% needs urgent action

**Recommendations:** 💡
1. Implement water conservation measures
2. Regulate groundwater extraction
3. Promote rainwater harvesting
4. Develop alternative water sources

Need specific district details or conservation strategies? 🎯`;
    }
    
    if (lowerQuery.includes('trend') || lowerQuery.includes('analysis') || lowerQuery.includes('pattern')) {
      const state = queryInfo.foundState || 'the region';
      const years = queryInfo.foundTimeframe?.includes('20') ? 'past 20 years' : 'past 10 years';
      
      return `📈 **Water Trend Analysis for ${state.charAt(0).toUpperCase() + state.slice(1)} (${years})**

**Long-term Trends:** 📊
- **Groundwater Level:** ${Math.random() > 0.5 ? 'Declining' : 'Fluctuating'} at ${(Math.random() * 2 + 0.5).toFixed(1)} m/year
- **Rainfall Pattern:** ${Math.random() > 0.5 ? 'Increasing variability' : 'Stable with variations'}
- **Recharge Rate:** ${Math.random() > 0.5 ? 'Decreasing' : 'Variable'} trend observed

**Critical Years:** ⚠️
- **${2016 + Math.floor(Math.random() * 8)}:** Severe drought conditions
- **${2018 + Math.floor(Math.random() * 6)}:** Excessive rainfall/flooding
- **${2020 + Math.floor(Math.random() * 4)}:** Recovery phase initiated

**Seasonal Patterns:** 🌦️
- **Monsoon Dependency:** ${Math.floor(Math.random() * 30 + 60)}% of annual recharge
- **Pre-monsoon Levels:** ${Math.random() > 0.5 ? 'Consistently low' : 'Variable'}
- **Post-monsoon Recovery:** ${Math.floor(Math.random() * 40 + 40)}% improvement

**Future Projections:** 🔮
- **2030 Outlook:** ${Math.random() > 0.5 ? 'Cautiously optimistic' : 'Requires intervention'}
- **Climate Change Impact:** ${Math.random() > 0.5 ? 'Moderate' : 'Significant'} influence expected
- **Sustainability Index:** ${(Math.random() * 4 + 3).toFixed(1)}/10

**Actionable Insights:** 💡
1. Strengthen monitoring network
2. Implement adaptive management
3. Enhance forecasting capabilities
4. Community-based conservation

Want detailed monthly/seasonal breakdown? 📅`;
    }
    
    if (lowerQuery.includes('compare') || lowerQuery.includes('vs') || lowerQuery.includes('between')) {
      return `🔄 **Comparative Water Data Analysis**

I can help you compare water data between different:
- **States:** Regional water resource comparison
- **Districts:** Local area analysis
- **Time Periods:** Temporal trend comparison
- **Parameters:** Rainfall vs Groundwater correlation

**Popular Comparisons:** 📊
- Karnataka vs Tamil Nadu rainfall patterns
- North vs South India groundwater levels
- Monsoon vs Non-monsoon recharge rates
- Urban vs Rural water consumption

**Available Data Types:** 💧
- Groundwater recharge (BCM)
- Rainfall measurements (mm)
- Water table depths (meters)
- Safety classifications
- Seasonal variations

Please specify:
1. **What to compare:** States/Districts/Years
2. **Parameter:** Rainfall/Groundwater/Recharge
3. **Time period:** Specific years or range

Example: "Compare rainfall between Punjab and Haryana in 2023"

What specific comparison would you like to see? 🎯`;
    }
    
    // Handle language-specific queries
    if (lowerQuery.includes('tamil') || lowerQuery.includes('தமிழ்')) {
      return `🙏 **வணக்கம்! Tamil Nadu Water Data Analysis**

**தமிழ்நாடு நீர் வள தகவல்:** 💧
- **நிலத்தடி நீர் நிலை:** ${Math.random() > 0.5 ? 'மிதமான' : 'கவலைக்குரிய'} நிலையில்
- **மழைப்பொழிவு:** ${Math.floor(Math.random() * 400 + 600)} மி.மீ. (வருடாந்திர சராசரி)
- **பாதுகாப்பான மாவட்டங்கள்:** ${Math.floor(Math.random() * 10 + 15)} மாவட்டங்கள்

**முக்கிய நகரங்கள்:** 🏙️
- **சென்னை:** நீர் தட்டுப்பாடு சவால்
- **கோயம்புத்தூர்:** மிதமான நிலை
- **மதுரை:** கண்காணிப்பு தேவை
- **திருச்சி:** நல்ல நிலையில்

**பரிந்துரைகள்:** 🎯
1. மழை நீர் சேகரிப்பு அதிகரிக்க வேண்டும்
2. நிலத்தடி நீர் பயன்பாட்டை கட்டுப்படுத்த வேண்டும்
3. மாற்று நீர் ஆதாரங்களை உருவாக்க வேண்டும்

மேலும் விவரங்கள் வேண்டுமா? 📊`;
    }
    
    if (lowerQuery.includes('hindi') || lowerQuery.includes('हिंदी')) {
      return `🙏 **नमस्ते! भारत जल डेटा विश्लेषण**

**राष्ट्रीय जल स्थिति:** 💧
- **भूजल स्तर:** ${Math.random() > 0.5 ? 'स्थिर' : 'घटता हुआ'} रुझान
- **वर्षा पैटर्न:** ${Math.floor(Math.random() * 200 + 800)} मि.मी. औसत
- **सुरक्षित क्षेत्र:** ${Math.floor(Math.random() * 40 + 50)}% भौगोलिक क्षेत्र

**राज्यवार स्थिति:** 🗺️
- **उत्तर प्रदेश:** अधिक दोहन की समस्या
- **राजस्थान:** पानी की कमी
- **पंजाब:** भूजल गिरावट
- **केरल:** अच्छी स्थिति

**सुझाव:** 🎯
1. वर्षा जल संचयन बढ़ाना
2. भूजल का नियंत्रित उपयोग
3. जल संरक्षण जागरूकता
4. वैकल्पिक जल स्रोत विकास

और जानकारी चाहिए? 📈`;
    }
    
    // Default comprehensive response for any other query
    return `Hello! 👋 Thank you for your question about "${query}". 

As NeerAI 💧, I can provide comprehensive insights on:

**🔹 Groundwater Data:**
- Recharge rates and trends
- Water table levels
- Extraction vs recharge balance
- District-wise classifications

**🔹 Rainfall Analysis:**
- Seasonal patterns and variations
- State/district comparisons
- Monsoon impact assessment
- Climate change correlations

**🔹 Water Safety Status:**
- Safe/unsafe district mapping
- Critical zone identification
- Over-exploitation areas
- Conservation priority zones

**🔹 Trend Analysis:**
- Historical data patterns
- Future projections
- Seasonal variations
- Long-term sustainability

**🔹 Regional Comparisons:**
- State vs state analysis
- Urban vs rural patterns
- Coastal vs inland variations
- North vs South India trends

**Available Languages:** 🌐
English, हिंदी, தமிழ், తెలుగు, ಕನ್ನಡ, മലയാളം, বাংলা, मराठी, ગુજરાતી, ਪੰਜਾਬੀ

**Sample Queries You Can Ask:** 💡
- "Show groundwater levels in Maharashtra for 2024"
- "Compare rainfall between Gujarat and Rajasthan"
- "Which districts in Karnataka are water-safe?"
- "तमिलनाडु में पिछले 5 साल का पानी का डेटा दिखाओ"
- "கர்நாடக மற்றும் ஆந்திர பிரதேசத்தின் மழை ஒப்பீடு"

Please ask me anything specific about India's water resources! 🌊`;
  };

  const handleQuickQuery = (query) => {
    handleSendMessage(query);
  };

  const formatTimestamp = (timestamp) => {
    return timestamp.toLocaleTimeString('en-IN', { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  return (
    <div className="neerai-page">
      {/* Hero Section */}
      <section className="neerai-hero">
        <div className="container">
          <div className="hero-content" data-aos="fade-up">
            <div className="hero-icon">
              <span className="ai-avatar">🤖💧</span>
            </div>
            <h1 className="hero-title">
              Meet NeerAI
              <span className="water-emoji">💧</span>
            </h1>
            <p className="hero-description">
              Your multilingual Water Data Insights Chatbot for exploring India's 
              groundwater, rainfall, and recharge data from the GEC India portal.
            </p>
            <div className="hero-features">
              <div className="feature-badge">
                <FaLanguage />
                <span>10+ Indian Languages</span>
              </div>
              <div className="feature-badge">
                <FaChartLine />
                <span>Real-time Analytics</span>
              </div>
              <div className="feature-badge">
                <FaTint />
                <span>Water Insights</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Chat Interface */}
      <section className="chat-section">
        <div className="container">
          <div className="chat-container" data-aos="fade-up" data-aos-delay="200">
            {/* Language Selector */}
            <div className="chat-header">
              <div className="language-selector">
                <FaLanguage className="lang-icon" />
                <select 
                  value={selectedLanguage}
                  onChange={(e) => setSelectedLanguage(e.target.value)}
                  className="language-dropdown"
                >
                  {languages.map(lang => (
                    <option key={lang.code} value={lang.code}>
                      {lang.native}
                    </option>
                  ))}
                </select>
              </div>
              <div className="chat-status">
                <div className="status-indicator online"></div>
                <span>NeerAI is online</span>
              </div>
            </div>

            {/* Messages Area */}
            <div className="messages-container">
              {messages.map((message) => (
                <div 
                  key={message.id} 
                  className={`message ${message.type}`}
                  data-aos="fade-up"
                  data-aos-duration="300"
                >
                  <div className="message-avatar">
                    {message.type === 'bot' ? <FaRobot /> : <FaUser />}
                  </div>
                  <div className="message-content">
                    <div className="message-text">
                      {message.content.split('\n').map((line, index) => (
                        <div key={index}>
                          {line}
                          {index < message.content.split('\n').length - 1 && <br />}
                        </div>
                      ))}
                    </div>
                    <div className="message-time">
                      {formatTimestamp(message.timestamp)}
                    </div>
                  </div>
                </div>
              ))}
              
              {isTyping && (
                <div className="message bot typing-message" data-aos="fade-up">
                  <div className="message-avatar">
                    <FaRobot />
                  </div>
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

            {/* Quick Queries */}
            <div className="quick-queries">
              <h4>Quick Queries:</h4>
              <div className="queries-grid">
                {quickQueries.map((item, index) => (
                  <button
                    key={index}
                    className="query-button"
                    onClick={() => handleQuickQuery(item.query)}
                  >
                    <span className="query-icon">{item.icon}</span>
                    <span className="query-text">{item.text}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Input Area */}
            <div className="input-container">
              <div className="input-wrapper">
                <input
                  type="text"
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                  placeholder="Ask me about India's water data..."
                  className="message-input"
                />
                <button 
                  className="voice-button"
                  title="Voice input (coming soon)"
                >
                  <FaMicrophone />
                </button>
                <button 
                  className="send-button"
                  onClick={() => handleSendMessage()}
                  disabled={!inputMessage.trim()}
                >
                  <FaPaperPlane />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="container">
          <div className="section-header" data-aos="fade-up">
            <h2 className="section-title">NeerAI Capabilities</h2>
            <p className="section-description">
              Explore comprehensive water data insights with advanced AI analysis
            </p>
          </div>
          
          <div className="capabilities-grid">
            <div className="capability-card" data-aos="fade-up" data-aos-delay="100">
              <div className="capability-icon">
                <FaTint />
              </div>
              <h3>Groundwater Analysis</h3>
              <p>Real-time groundwater recharge data, trends, and predictions across all Indian states and districts.</p>
            </div>
            
            <div className="capability-card" data-aos="fade-up" data-aos-delay="200">
              <div className="capability-icon">
                <FaCloudRain />
              </div>
              <h3>Rainfall Insights</h3>
              <p>Comprehensive rainfall analysis, seasonal patterns, and impact on water resources.</p>
            </div>
            
            <div className="capability-card" data-aos="fade-up" data-aos-delay="300">
              <div className="capability-icon">
                <FaMapMarkerAlt />
              </div>
              <h3>Regional Comparisons</h3>
              <p>Compare water data across states, districts, and regions with detailed visualizations.</p>
            </div>
            
            <div className="capability-card" data-aos="fade-up" data-aos-delay="400">
              <div className="capability-icon">
                <FaLanguage />
              </div>
              <h3>Multilingual Support</h3>
              <p>Communicate in 10+ Indian languages including Hindi, Tamil, Telugu, and more.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default NeerAI;
