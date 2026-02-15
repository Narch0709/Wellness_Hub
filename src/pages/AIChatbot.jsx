import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, AlertCircle, Phone, Sparkles, Heart } from 'lucide-react';

const AIChatbot = () => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: 'bot',
      text: "Hello! 👋 I'm your wellness companion. I'm here to provide emotional support and guidance. How are you feeling today?",
      timestamp: new Date().toISOString(),
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Predefined responses for mental wellness support
  const getBotResponse = (userMessage) => {
    const message = userMessage.toLowerCase();

    // Stress-related responses
    if (message.includes('stress') || message.includes('stressed')) {
      return "I understand you're feeling stressed. Remember, it's completely normal to feel this way sometimes. Here are some quick techniques that might help:\n\n✨ Take 5 deep breaths - inhale for 4, hold for 4, exhale for 4\n🧘 Try a 5-minute mindfulness exercise\n🚶 Take a short walk outside\n💬 Talk to someone you trust\n\nWould you like me to guide you through a breathing exercise?";
    }

    // Anxiety-related responses
    if (message.includes('anxious') || message.includes('anxiety') || message.includes('worried')) {
      return "Anxiety can feel overwhelming, but you're not alone in this. Here are some grounding techniques:\n\n1️⃣ Name 5 things you can see\n2️⃣ 4 things you can touch\n3️⃣ 3 things you can hear\n4️⃣ 2 things you can smell\n5️⃣ 1 thing you can taste\n\nThis 5-4-3-2-1 technique can help bring you back to the present moment. How are you feeling right now?";
    }

    // Burnout-related responses
    if (message.includes('burnout') || message.includes('overwhelm') || message.includes('exhausted')) {
      return "Burnout is a serious concern, and I'm glad you're reaching out. Some signs you might need extra support:\n\n🔴 Constant fatigue and low energy\n🔴 Decreased motivation\n🔴 Difficulty concentrating\n🔴 Physical symptoms like headaches\n\nImmediate steps:\n✅ Take breaks regularly\n✅ Set clear boundaries\n✅ Prioritize rest\n✅ Consider speaking with a professional\n\nWould you like to explore our wellness resources or connect with support services?";
    }

    // Sleep-related responses
    if (message.includes('sleep') || message.includes('insomnia') || message.includes('tired')) {
      return "Quality sleep is essential for mental wellness. Here are some sleep hygiene tips:\n\n🌙 Maintain a consistent sleep schedule\n📱 Avoid screens 1 hour before bed\n🧘 Practice relaxation techniques\n☕ Limit caffeine after 2 PM\n🌡️ Keep your room cool and dark\n\nHave you tried creating a bedtime routine?";
    }

    // Depression-related responses (with crisis support)
    if (message.includes('depressed') || message.includes('depression') || message.includes('sad') || message.includes('hopeless')) {
      return "I hear that you're going through a difficult time. These feelings are valid, and it's brave of you to share them. Please know:\n\n💙 You matter and your feelings are important\n💙 This is temporary, even though it doesn't feel that way\n💙 Professional support can make a real difference\n\n⚠️ If you're experiencing thoughts of self-harm, please reach out for immediate help:\n📞 National Crisis Hotline: 988\n📱 Crisis Text Line: Text HOME to 741741\n\nWould you like me to connect you with professional support resources?";
    }

    // Crisis keywords
    if (message.includes('suicide') || message.includes('kill myself') || message.includes('end it') || message.includes('self-harm')) {
      return "🚨 I'm very concerned about what you've shared. Your safety is the top priority.\n\nPlease reach out for immediate help:\n\n📞 National Suicide Prevention Lifeline: 988\n📱 Crisis Text Line: Text HOME to 741741\n🏥 Or call 911 for emergency services\n\nThese services are available 24/7 with trained professionals who care and want to help. You don't have to face this alone.\n\nWould you like me to provide additional emergency resources?";
    }

    // Work-life balance
    if (message.includes('work') || message.includes('balance') || message.includes('busy')) {
      return "Maintaining work-life balance is crucial for your well-being. Here are some strategies:\n\n⚖️ Set clear work hours and stick to them\n📵 Create technology-free time\n🎯 Learn to say 'no' to non-essential tasks\n🎨 Make time for hobbies and activities you enjoy\n👥 Spend quality time with loved ones\n\nWhat aspect of work-life balance would you like to focus on?";
    }

    // Positive emotions
    if (message.includes('happy') || message.includes('good') || message.includes('great') || message.includes('better')) {
      return "That's wonderful to hear! 🌟 I'm so glad you're feeling positive. Remember to:\n\n✨ Acknowledge and celebrate these moments\n📝 Keep a gratitude journal\n💪 Build on this positive momentum\n🤝 Share your joy with others\n\nWhat's contributing to your positive feelings today?";
    }

    // Meditation and mindfulness
    if (message.includes('meditat') || message.includes('mindful')) {
      return "Meditation and mindfulness are excellent practices for mental wellness! 🧘\n\nFor beginners, try this simple 5-minute practice:\n1. Find a quiet, comfortable space\n2. Close your eyes and focus on your breath\n3. Notice thoughts without judgment\n4. Gently return focus to breathing\n5. Start with just 5 minutes daily\n\nWould you like access to our guided meditation library?";
    }

    // General wellness
    if (message.includes('help') || message.includes('support')) {
      return "I'm here to support you! 💚 I can help with:\n\n🧠 Stress management techniques\n😌 Anxiety coping strategies\n💤 Sleep improvement tips\n🏃 Exercise and activity suggestions\n🧘 Meditation guidance\n📚 Wellness resource recommendations\n🆘 Emergency support connections\n\nWhat would be most helpful for you right now?";
    }

    // Default response
    return "Thank you for sharing that with me. I'm here to listen and support you. Could you tell me more about what you're experiencing? I can provide:\n\n• Stress relief techniques\n• Coping strategies\n• Wellness resources\n• Professional support connections\n\nWhat would be most helpful for you?";
  };

  const handleSendMessage = () => {
    if (inputMessage.trim() === '') return;

    // Add user message
    const userMessage = {
      id: messages.length + 1,
      type: 'user',
      text: inputMessage,
      timestamp: new Date().toISOString(),
    };

    setMessages([...messages, userMessage]);
    setInputMessage('');
    setIsTyping(true);

    // Simulate bot typing and response
    setTimeout(() => {
      const botResponse = {
        id: messages.length + 2,
        type: 'bot',
        text: getBotResponse(inputMessage),
        timestamp: new Date().toISOString(),
      };
      setMessages(prev => [...prev, botResponse]);
      setIsTyping(false);
    }, 1500);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const quickActions = [
    { label: 'Feeling Stressed', icon: '😰' },
    { label: 'Need Relaxation Tips', icon: '🧘' },
    { label: 'Sleep Problems', icon: '😴' },
    { label: 'Work-Life Balance', icon: '⚖️' },
    { label: 'Feeling Anxious', icon: '😟' },
    { label: 'Need Emergency Support', icon: '🆘' },
  ];

  const handleQuickAction = (label) => {
    setInputMessage(label);
  };

  return (
    <div className="space-y-6 animate-fadeIn h-full flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-slate-800 to-slate-600 bg-clip-text text-transparent mb-2">
            AI Wellness Companion 🤖
          </h1>
          <p className="text-slate-600 text-lg">
            24/7 emotional support and mental wellness guidance
          </p>
        </div>
        <div className="bg-gradient-to-br from-emerald-400 to-blue-500 rounded-2xl p-4 shadow-lg">
          <Bot className="w-8 h-8 text-white" />
        </div>
      </div>

      {/* Emergency Support Banner */}
      <div className="bg-gradient-to-r from-rose-500 to-red-600 rounded-2xl p-6 shadow-xl text-white">
        <div className="flex items-start gap-4">
          <div className="bg-white/20 backdrop-blur-sm rounded-full p-3">
            <AlertCircle className="w-6 h-6" />
          </div>
          <div className="flex-1">
            <h3 className="text-xl font-bold mb-2">Need Immediate Help?</h3>
            <p className="text-white/90 mb-3">
              If you're in crisis or need urgent support, please reach out immediately:
            </p>
            <div className="flex flex-wrap gap-3">
              <button className="bg-white text-rose-600 font-bold px-5 py-2.5 rounded-xl hover:shadow-xl transition-all duration-300 hover:scale-105 flex items-center gap-2">
                <Phone className="w-4 h-4" />
                Call 988
              </button>
              <button className="bg-white/20 backdrop-blur-sm text-white font-semibold px-5 py-2.5 rounded-xl hover:bg-white/30 transition-all duration-300">
                Text HOME to 741741
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Chat Container */}
      <div className="flex-1 bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl border border-slate-200/60 flex flex-col overflow-hidden">
        {/* Chat Messages */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex gap-3 ${message.type === 'user' ? 'flex-row-reverse' : 'flex-row'}`}
            >
              {/* Avatar */}
              <div className={`
                flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center shadow-lg
                ${message.type === 'user' 
                  ? 'bg-gradient-to-br from-blue-400 to-indigo-500' 
                  : 'bg-gradient-to-br from-emerald-400 to-green-500'
                }
              `}>
                {message.type === 'user' ? (
                  <User className="w-5 h-5 text-white" />
                ) : (
                  <Bot className="w-5 h-5 text-white" />
                )}
              </div>

              {/* Message Bubble */}
              <div className={`
                max-w-2xl rounded-2xl px-5 py-3 shadow-md
                ${message.type === 'user'
                  ? 'bg-gradient-to-br from-blue-500 to-indigo-600 text-white'
                  : 'bg-slate-50 text-slate-800 border border-slate-200'
                }
              `}>
                <p className="whitespace-pre-line leading-relaxed">{message.text}</p>
                <p className={`text-xs mt-2 ${message.type === 'user' ? 'text-blue-100' : 'text-slate-400'}`}>
                  {new Date(message.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </p>
              </div>
            </div>
          ))}

          {/* Typing Indicator */}
          {isTyping && (
            <div className="flex gap-3">
              <div className="flex-shrink-0 w-10 h-10 bg-gradient-to-br from-emerald-400 to-green-500 rounded-xl flex items-center justify-center shadow-lg">
                <Bot className="w-5 h-5 text-white" />
              </div>
              <div className="bg-slate-50 rounded-2xl px-5 py-3 border border-slate-200">
                <div className="flex gap-1">
                  <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0s' }} />
                  <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                  <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }} />
                </div>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Quick Actions */}
        <div className="px-6 py-4 border-t border-slate-200 bg-slate-50/50">
          <p className="text-sm font-semibold text-slate-600 mb-3">Quick actions:</p>
          <div className="flex flex-wrap gap-2">
            {quickActions.map((action, index) => (
              <button
                key={index}
                onClick={() => handleQuickAction(action.label)}
                className="bg-white text-slate-700 px-4 py-2 rounded-xl text-sm font-medium hover:bg-gradient-to-r hover:from-emerald-400 hover:to-blue-500 hover:text-white transition-all duration-300 border border-slate-200 hover:border-transparent hover:scale-105 shadow-sm"
              >
                {action.icon} {action.label}
              </button>
            ))}
          </div>
        </div>

        {/* Input Area */}
        <div className="p-6 border-t border-slate-200 bg-white">
          <div className="flex gap-3">
            <textarea
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Type your message here... (Press Enter to send)"
              rows={1}
              className="flex-1 px-5 py-3 bg-slate-50 border-2 border-slate-200 rounded-xl focus:outline-none focus:border-blue-400 focus:bg-white transition-all duration-300 text-slate-800 placeholder-slate-400 resize-none"
            />
            <button
              onClick={handleSendMessage}
              disabled={inputMessage.trim() === ''}
              className="bg-gradient-to-r from-emerald-400 to-blue-500 text-white px-6 py-3 rounded-xl hover:shadow-lg transition-all duration-300 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 flex items-center gap-2"
            >
              <Send className="w-5 h-5" />
              <span className="font-semibold">Send</span>
            </button>
          </div>
          <p className="text-xs text-slate-500 mt-3 flex items-center gap-1">
            <Sparkles className="w-3 h-3" />
            This AI provides supportive guidance. For professional help, please consult a licensed therapist.
          </p>
        </div>
      </div>

      {/* Support Resources */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-5 border border-purple-100">
          <div className="flex items-center gap-3 mb-3">
            <Heart className="w-5 h-5 text-purple-600" />
            <h3 className="font-bold text-slate-800">24/7 Support</h3>
          </div>
          <p className="text-sm text-slate-600">
            Our AI companion is always available to listen and provide guidance.
          </p>
        </div>
        <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-5 border border-blue-100">
          <div className="flex items-center gap-3 mb-3">
            <Bot className="w-5 h-5 text-blue-600" />
            <h3 className="font-bold text-slate-800">Evidence-Based</h3>
          </div>
          <p className="text-sm text-slate-600">
            Responses based on proven mental health practices and techniques.
          </p>
        </div>
        <div className="bg-gradient-to-br from-emerald-50 to-green-50 rounded-2xl p-5 border border-emerald-100">
          <div className="flex items-center gap-3 mb-3">
            <AlertCircle className="w-5 h-5 text-emerald-600" />
            <h3 className="font-bold text-slate-800">Private & Safe</h3>
          </div>
          <p className="text-sm text-slate-600">
            Your conversations are confidential and secure.
          </p>
        </div>
      </div>
    </div>
  );
};

export default AIChatbot;
