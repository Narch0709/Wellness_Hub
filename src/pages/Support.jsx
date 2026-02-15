import React, { useState } from 'react';
import { Phone, MessageCircle, Mail, Clock, AlertCircle, Heart, Users, Video } from 'lucide-react';

const Support = () => {
  const [requestType, setRequestType] = useState('');
  const [urgency, setUrgency] = useState('');

  const emergencyContacts = [
    {
      id: 1,
      title: 'National Crisis Hotline',
      number: '988',
      description: '24/7 suicide and crisis support',
      icon: Phone,
      color: 'from-rose-500 to-red-600',
      urgent: true,
    },
    {
      id: 2,
      title: 'Mental Health Support',
      number: '1-800-662-4357',
      description: 'SAMHSA National Helpline',
      icon: Heart,
      color: 'from-purple-500 to-pink-600',
      urgent: true,
    },
    {
      id: 3,
      title: 'Crisis Text Line',
      number: 'Text HOME to 741741',
      description: 'Free 24/7 text support',
      icon: MessageCircle,
      color: 'from-blue-500 to-cyan-600',
      urgent: false,
    },
  ];

  const supportOptions = [
    {
      id: 1,
      title: 'Live Chat Support',
      description: 'Connect with a wellness counselor in real-time',
      icon: MessageCircle,
      color: 'from-emerald-400 to-green-500',
      availability: 'Available now',
      responseTime: 'Instant',
    },
    {
      id: 2,
      title: 'Video Consultation',
      description: 'Schedule a virtual session with a therapist',
      icon: Video,
      color: 'from-blue-400 to-indigo-500',
      availability: 'Book appointment',
      responseTime: 'Within 24 hours',
    },
    {
      id: 3,
      title: 'Email Support',
      description: 'Send your concerns via secure email',
      icon: Mail,
      color: 'from-purple-400 to-pink-500',
      availability: 'Always open',
      responseTime: 'Within 48 hours',
    },
    {
      id: 4,
      title: 'Peer Support Group',
      description: 'Join community support sessions',
      icon: Users,
      color: 'from-orange-400 to-red-500',
      availability: 'Next session: Today 6 PM',
      responseTime: 'Group sessions',
    },
  ];

  const requestTypes = [
    'Mental Health Concern',
    'Stress Management',
    'Work-Life Balance',
    'Anxiety Support',
    'General Wellness',
    'Other',
  ];

  const urgencyLevels = [
    { value: 'low', label: 'Low - General inquiry', color: 'emerald' },
    { value: 'medium', label: 'Medium - Need support soon', color: 'yellow' },
    { value: 'high', label: 'High - Urgent support needed', color: 'rose' },
  ];

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-bold bg-gradient-to-r from-slate-800 to-slate-600 bg-clip-text text-transparent mb-2">
          Support 🤝
        </h1>
        <p className="text-slate-600 text-lg">
          You're not alone. We're here to help 24/7
        </p>
      </div>

      {/* Crisis Alert Banner */}
      <div className="bg-gradient-to-r from-rose-500 to-red-600 rounded-3xl p-8 shadow-2xl text-white">
        <div className="flex items-start gap-4">
          <div className="bg-white/20 backdrop-blur-sm rounded-full p-4">
            <AlertCircle className="w-8 h-8" />
          </div>
          <div className="flex-1">
            <h2 className="text-3xl font-bold mb-3">In Crisis? Get Immediate Help</h2>
            <p className="text-white/90 text-lg mb-4">
              If you're experiencing a mental health emergency, please reach out immediately. 
              Help is available 24/7, and you don't have to face this alone.
            </p>
            <div className="flex flex-wrap gap-3">
              <button className="bg-white text-rose-600 font-bold px-6 py-3 rounded-xl hover:shadow-xl transition-all duration-300 hover:scale-105">
                Call Crisis Hotline
              </button>
              <button className="bg-white/20 backdrop-blur-sm text-white font-semibold px-6 py-3 rounded-xl hover:bg-white/30 transition-all duration-300">
                Crisis Text Line
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Emergency Contacts */}
      <div>
        <h2 className="text-2xl font-bold text-slate-800 mb-4">Emergency Helplines</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {emergencyContacts.map((contact) => {
            const Icon = contact.icon;
            return (
              <div
                key={contact.id}
                className={`
                  bg-gradient-to-br ${contact.color} rounded-2xl p-6 shadow-xl text-white
                  hover:shadow-2xl transition-all duration-300 hover:scale-105
                `}
              >
                <div className="bg-white/20 backdrop-blur-sm rounded-xl p-3 w-fit mb-4">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold mb-2">{contact.title}</h3>
                <p className="text-3xl font-bold mb-2">{contact.number}</p>
                <p className="text-white/90 text-sm">{contact.description}</p>
                {contact.urgent && (
                  <div className="mt-4 bg-white/20 backdrop-blur-sm rounded-lg px-3 py-1.5 inline-block">
                    <span className="text-xs font-bold">24/7 AVAILABLE</span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Support Options */}
      <div>
        <h2 className="text-2xl font-bold text-slate-800 mb-4">Professional Support Options</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {supportOptions.map((option) => {
            const Icon = option.icon;
            return (
              <div
                key={option.id}
                className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-xl border border-slate-200/60 hover:shadow-2xl transition-all duration-300 hover:-translate-y-1"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className={`bg-gradient-to-br ${option.color} rounded-xl p-3 shadow-lg`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <div className="bg-emerald-50 px-3 py-1 rounded-full">
                    <div className="flex items-center gap-1">
                      <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                      <span className="text-xs font-semibold text-emerald-700">{option.availability}</span>
                    </div>
                  </div>
                </div>

                <h3 className="text-xl font-bold text-slate-800 mb-2">{option.title}</h3>
                <p className="text-slate-600 mb-4">{option.description}</p>

                <div className="flex items-center gap-2 text-sm text-slate-500 mb-4">
                  <Clock className="w-4 h-4" />
                  <span>Response time: {option.responseTime}</span>
                </div>

                <button className="w-full bg-gradient-to-r from-emerald-400 to-blue-500 text-white font-semibold py-3 rounded-xl hover:shadow-lg transition-all duration-300 hover:scale-105">
                  Get Support
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Support Request Form */}
      <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-slate-200/60">
        <h2 className="text-2xl font-bold text-slate-800 mb-6">Request Support</h2>

        <div className="space-y-6">
          {/* Request Type */}
          <div>
            <label className="block text-lg font-bold text-slate-800 mb-3">
              What do you need help with?
            </label>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {requestTypes.map((type) => (
                <button
                  key={type}
                  onClick={() => setRequestType(type)}
                  className={`
                    px-4 py-3 rounded-xl font-semibold transition-all duration-300
                    ${requestType === type
                      ? 'bg-gradient-to-r from-emerald-400 to-blue-500 text-white shadow-lg scale-105'
                      : 'bg-slate-50 text-slate-700 hover:bg-slate-100 border border-slate-200'
                    }
                  `}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          {/* Urgency Level */}
          <div>
            <label className="block text-lg font-bold text-slate-800 mb-3">
              How urgent is this?
            </label>
            <div className="space-y-3">
              {urgencyLevels.map((level) => (
                <button
                  key={level.value}
                  onClick={() => setUrgency(level.value)}
                  className={`
                    w-full flex items-center justify-between p-4 rounded-xl font-semibold transition-all duration-300
                    ${urgency === level.value
                      ? `bg-${level.color}-100 border-2 border-${level.color}-400 shadow-lg`
                      : 'bg-slate-50 border-2 border-slate-200 hover:bg-slate-100'
                    }
                  `}
                >
                  <span className={urgency === level.value ? `text-${level.color}-700` : 'text-slate-700'}>
                    {level.label}
                  </span>
                  {urgency === level.value && (
                    <div className={`w-6 h-6 bg-${level.color}-500 rounded-full flex items-center justify-center`}>
                      <div className="w-2 h-2 bg-white rounded-full" />
                    </div>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Message */}
          <div>
            <label className="block text-lg font-bold text-slate-800 mb-3">
              Tell us more (optional)
            </label>
            <textarea
              placeholder="Share any additional details that might help us support you better..."
              rows={6}
              className="w-full px-5 py-4 bg-slate-50 border-2 border-slate-200 rounded-xl focus:outline-none focus:border-blue-400 focus:bg-white transition-all duration-300 text-slate-800 placeholder-slate-400 resize-none"
            />
          </div>

          {/* Submit */}
          <div className="flex gap-4">
            <button
              disabled={!requestType || !urgency}
              className="flex-1 bg-gradient-to-r from-emerald-400 to-blue-500 text-white font-bold py-4 px-6 rounded-xl hover:shadow-xl transition-all duration-300 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
            >
              Submit Support Request
            </button>
          </div>
        </div>
      </div>

      {/* Additional Resources */}
      <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl p-8 border border-blue-100">
        <h3 className="text-xl font-bold text-slate-800 mb-4">Additional Resources</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-white rounded-xl p-4">
            <h4 className="font-bold text-slate-800 mb-2">📚 Self-Help Library</h4>
            <p className="text-slate-600 text-sm mb-3">
              Access our collection of articles, videos, and guides
            </p>
            <button className="text-blue-600 font-semibold text-sm hover:underline">
              Browse Resources →
            </button>
          </div>
          <div className="bg-white rounded-xl p-4">
            <h4 className="font-bold text-slate-800 mb-2">🧘 Wellness Workshops</h4>
            <p className="text-slate-600 text-sm mb-3">
              Join live workshops on stress management and mindfulness
            </p>
            <button className="text-blue-600 font-semibold text-sm hover:underline">
              View Schedule →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Support;
