import React from 'react';
import { TrendingDown, Heart, Brain, Smile, ArrowUp } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from 'recharts';

const Dashboard = () => {
  // Placeholder data for stress trends
  const stressData = [
    { day: 'Mon', stress: 45, wellness: 65 },
    { day: 'Tue', stress: 52, wellness: 58 },
    { day: 'Wed', stress: 38, wellness: 72 },
    { day: 'Thu', stress: 65, wellness: 48 },
    { day: 'Fri', stress: 42, wellness: 68 },
    { day: 'Sat', stress: 28, wellness: 82 },
    { day: 'Sun', stress: 25, wellness: 85 },
  ];

  const stats = [
    {
      label: 'Mood Score',
      value: '7.8',
      subtitle: 'out of 10',
      icon: Smile,
      color: 'from-yellow-400 to-orange-500',
      bgColor: 'from-yellow-50 to-orange-50',
      trend: '+12%',
      trendUp: true,
    },
    {
      label: 'Stress Level',
      value: 'Low',
      subtitle: 'Trending down',
      icon: TrendingDown,
      color: 'from-emerald-400 to-green-500',
      bgColor: 'from-emerald-50 to-green-50',
      trend: '-8%',
      trendUp: false,
    },
    {
      label: 'Mental Wellness',
      value: '82%',
      subtitle: 'Great progress',
      icon: Brain,
      color: 'from-blue-400 to-indigo-500',
      bgColor: 'from-blue-50 to-indigo-50',
      trend: '+15%',
      trendUp: true,
    },
    {
      label: 'Activity Score',
      value: '68%',
      subtitle: 'Keep it up!',
      icon: Heart,
      color: 'from-pink-400 to-rose-500',
      bgColor: 'from-pink-50 to-rose-50',
      trend: '+5%',
      trendUp: true,
    },
  ];

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-slate-800 to-slate-600 bg-clip-text text-transparent mb-2">
            Welcome Back! 👋
          </h1>
          <p className="text-slate-600 text-lg">
            Here's your wellness overview for today
          </p>
        </div>
        <div className="text-right">
          <p className="text-sm text-slate-500 font-medium">Today</p>
          <p className="text-xl font-bold text-slate-800">
            {new Date().toLocaleDateString('en-US', { 
              weekday: 'long', 
              month: 'short', 
              day: 'numeric' 
            })}
          </p>
        </div>
      </div>

      {/* Motivational Card */}
      <div className="relative overflow-hidden bg-gradient-to-br from-emerald-400 via-blue-500 to-purple-500 rounded-3xl p-8 shadow-2xl">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/5 rounded-full blur-3xl" />
        <div className="relative z-10">
          <div className="flex items-start justify-between mb-4">
            <div className="bg-white/20 backdrop-blur-sm rounded-2xl px-4 py-2">
              <p className="text-white/90 text-sm font-semibold">💡 Daily Insight</p>
            </div>
            <div className="bg-white/20 backdrop-blur-sm rounded-full p-3">
              <Brain className="w-6 h-6 text-white" />
            </div>
          </div>
          <h2 className="text-3xl font-bold text-white mb-3">
            Your Mental Health Matters
          </h2>
          <p className="text-white/90 text-lg mb-6 max-w-2xl leading-relaxed">
            Taking small steps every day towards better mental health creates lasting positive change. 
            You're doing great—keep nurturing your wellbeing journey.
          </p>
          <div className="flex gap-3">
            <button className="bg-white text-emerald-600 font-semibold px-6 py-3 rounded-xl hover:shadow-xl transition-all duration-300 hover:scale-105">
              Explore Resources
            </button>
            <button className="bg-white/20 backdrop-blur-sm text-white font-semibold px-6 py-3 rounded-xl hover:bg-white/30 transition-all duration-300">
              Track Mood
            </button>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div
              key={index}
              className="relative group bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 border border-slate-200/60 overflow-hidden"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${stat.bgColor} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
              <div className="relative z-10">
                <div className="flex items-start justify-between mb-4">
                  <div className={`bg-gradient-to-br ${stat.color} rounded-xl p-3 shadow-lg`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <div className={`flex items-center gap-1 text-sm font-semibold ${stat.trendUp ? 'text-emerald-600' : 'text-rose-600'}`}>
                    <ArrowUp className={`w-4 h-4 ${!stat.trendUp && 'rotate-180'}`} />
                    {stat.trend}
                  </div>
                </div>
                <h3 className="text-slate-600 text-sm font-medium mb-2">{stat.label}</h3>
                <div className="flex items-end gap-2 mb-1">
                  <p className="text-4xl font-bold text-slate-800">{stat.value}</p>
                </div>
                <p className="text-slate-500 text-sm">{stat.subtitle}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Stress Trend Chart */}
      <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-slate-200/60">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-slate-800 mb-1">Weekly Wellness Trends</h2>
            <p className="text-slate-600">Your stress levels and wellness scores over the past week</p>
          </div>
          <div className="flex gap-6">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-rose-500 rounded-full" />
              <span className="text-sm text-slate-600 font-medium">Stress Level</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-emerald-500 rounded-full" />
              <span className="text-sm text-slate-600 font-medium">Wellness Score</span>
            </div>
          </div>
        </div>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={stressData}>
              <defs>
                <linearGradient id="stressGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#f43f5e" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#f43f5e" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="wellnessGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis 
                dataKey="day" 
                stroke="#64748b" 
                style={{ fontSize: '14px', fontWeight: '500' }}
              />
              <YAxis 
                stroke="#64748b" 
                style={{ fontSize: '14px', fontWeight: '500' }}
              />
              <Tooltip 
                contentStyle={{
                  backgroundColor: 'rgba(255, 255, 255, 0.95)',
                  border: 'none',
                  borderRadius: '12px',
                  boxShadow: '0 10px 40px rgba(0,0,0,0.1)',
                  padding: '12px'
                }}
              />
              <Area 
                type="monotone" 
                dataKey="stress" 
                stroke="#f43f5e" 
                strokeWidth={3}
                fill="url(#stressGradient)" 
              />
              <Area 
                type="monotone" 
                dataKey="wellness" 
                stroke="#10b981" 
                strokeWidth={3}
                fill="url(#wellnessGradient)" 
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
