import React, { useState, useEffect } from 'react';
import { TrendingDown, Heart, Brain, Smile, ArrowUp, Activity, Calendar } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';

const Dashboard = () => {
  // State for all data
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    moodScore: 0,
    stressLevel: 'Loading...',
    wellnessScore: 0,
    activityScore: 0,
  });
  const [chartData, setChartData] = useState([]);
  const [recentActivity, setRecentActivity] = useState(null);
  const [journalCount, setJournalCount] = useState(0);

  useEffect(() => {
    fetchAllData();
  }, []);

  // Fetch ALL data from backend
  const fetchAllData = async () => {
    const userId = localStorage.getItem('user_id');
    setLoading(true);

    try {
      // Fetch all APIs in parallel for speed
      const [moodsRes, statsRes, exercisesRes, journalsRes] = await Promise.all([
        fetch(`http://127.0.0.1:5000/api/moods/${userId}`),
        fetch(`http://127.0.0.1:5000/api/stats/${userId}`),
        fetch(`http://127.0.0.1:5000/api/exercises/${userId}`),
        fetch(`http://127.0.0.1:5000/api/journals/${userId}`),
      ]);

      const moods = await moodsRes.json();
      const statsData = await statsRes.json();
      const exercises = await exercisesRes.json();
      const journals = await journalsRes.json();

      // Calculate all stats
      const moodScore = calculateMoodScore(moods);
      const stressLevel = calculateStressLevel(moods);
      const wellnessScore = calculateWellnessScore(statsData);
      const activityScore = statsData.exercise.percentage || 0;

      setStats({
        moodScore,
        stressLevel,
        wellnessScore,
        activityScore,
      });

      // Prepare chart data (last 7 days)
      setChartData(prepareChartData(moods, exercises));

      // Recent activity
      if (exercises.length > 0) {
        setRecentActivity(exercises[0]);
      }

      // Journal count
      setJournalCount(journals.length);

      setLoading(false);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
      setLoading(false);
    }
  };

  // Calculate mood score (0-10)
  const calculateMoodScore = (moods) => {
    if (!moods || moods.length === 0) return 0;
    const moodValues = { happy: 10, neutral: 7, stressed: 4, burnout: 2 };
    const total = moods.reduce((sum, m) => sum + (moodValues[m.mood] || 5), 0);
    return (total / moods.length).toFixed(1);
  };

  // Calculate stress level based on recent moods
  const calculateStressLevel = (moods) => {
    if (!moods || moods.length === 0) return 'Unknown';
    const last7 = moods.slice(-7);
    const stressedCount = last7.filter(m => m.mood === 'stressed' || m.mood === 'burnout').length;
    
    if (stressedCount >= 5) return 'High';
    if (stressedCount >= 3) return 'Medium';
    return 'Low';
  };

  // Calculate wellness score from exercise/sleep/meditation
  const calculateWellnessScore = (statsData) => {
    if (!statsData) return 0;
    const { exercise, sleep, meditation } = statsData;
    return Math.round((exercise.percentage + sleep.percentage + meditation.percentage) / 3);
  };

  // Prepare data for weekly chart
  const prepareChartData = (moods, exercises) => {
    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    const last7Days = moods.slice(-7);
    const last7Exercises = exercises.slice(-7);

    return days.map((day, index) => {
      const mood = last7Days[index];
      const exercise = last7Exercises[index];

      const moodValues = { happy: 85, neutral: 65, stressed: 45, burnout: 25 };
      const wellnessScore = mood ? moodValues[mood.mood] || 50 : 50;
      const stressScore = mood ? (100 - wellnessScore) : 50;

      return {
        day,
        wellness: wellnessScore,
        stress: stressScore,
        activity: exercise ? exercise.duration : 0,
      };
    });
  };

  const statCards = [
    {
      label: 'Mood Score',
      value: loading ? '...' : stats.moodScore,
      subtitle: 'out of 10',
      icon: Smile,
      color: 'from-yellow-400 to-orange-500',
      bgColor: 'from-yellow-50 to-orange-50',
      trend: stats.moodScore >= 7 ? '+12%' : '-5%',
      trendUp: stats.moodScore >= 7,
    },
    {
      label: 'Stress Level',
      value: loading ? '...' : stats.stressLevel,
      subtitle: stats.stressLevel === 'Low' ? 'Great job!' : stats.stressLevel === 'Medium' ? 'Watch out' : 'Need attention',
      icon: TrendingDown,
      color: stats.stressLevel === 'Low' ? 'from-emerald-400 to-green-500' : stats.stressLevel === 'Medium' ? 'from-yellow-400 to-orange-500' : 'from-orange-400 to-red-500',
      bgColor: stats.stressLevel === 'Low' ? 'from-emerald-50 to-green-50' : stats.stressLevel === 'Medium' ? 'from-yellow-50 to-orange-50' : 'from-orange-50 to-red-50',
      trend: stats.stressLevel === 'Low' ? '-8%' : '+3%',
      trendUp: false,
    },
    {
      label: 'Mental Wellness',
      value: loading ? '...' : `${stats.wellnessScore}%`,
      subtitle: stats.wellnessScore >= 70 ? 'Great progress' : stats.wellnessScore >= 50 ? 'Keep going' : 'Start small',
      icon: Brain,
      color: 'from-blue-400 to-indigo-500',
      bgColor: 'from-blue-50 to-indigo-50',
      trend: stats.wellnessScore >= 60 ? '+15%' : '+5%',
      trendUp: true,
    },
    {
      label: 'Activity Score',
      value: loading ? '...' : `${stats.activityScore}%`,
      subtitle: stats.activityScore >= 70 ? 'Keep it up!' : stats.activityScore >= 50 ? 'Almost there' : 'Let\'s start',
      icon: Heart,
      color: 'from-pink-400 to-rose-500',
      bgColor: 'from-pink-50 to-rose-50',
      trend: stats.activityScore >= 60 ? '+5%' : '+2%',
      trendUp: true,
    },
  ];

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-slate-800 to-slate-600 bg-clip-text text-transparent mb-2">
            Welcome to WellnessHub 👋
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
            {loading 
              ? 'Loading your wellness data...' 
              : `You've logged ${journalCount} journal entries and your wellness score is ${stats.wellnessScore}%. Keep nurturing your wellbeing journey!`
            }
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

      {/* Stats Grid - REAL DATA FROM BACKEND */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat, index) => {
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

      {/* Weekly Wellness Chart - REAL DATA */}
      <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-slate-200/60">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-slate-800 mb-1">Weekly Wellness Trends</h2>
            <p className="text-slate-600">Your stress levels and wellness scores from backend data</p>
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
          {loading || chartData.length === 0 ? (
            <div className="h-full flex items-center justify-center text-slate-400">
              <div className="text-center">
                <Activity className="w-16 h-16 mx-auto mb-3 animate-pulse" />
                <p className="text-lg">Loading your wellness data...</p>
              </div>
            </div>
          ) : (
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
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
          )}
        </div>
      </div>

      {/* Recent Activity Summary */}
      {recentActivity && (
        <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-6 border border-purple-100">
          <div className="flex items-center gap-3 mb-3">
            <div className="bg-gradient-to-br from-purple-400 to-pink-500 rounded-xl p-2">
              <Activity className="w-5 h-5 text-white" />
            </div>
            <h3 className="text-lg font-bold text-slate-800">Latest Activity</h3>
          </div>
          <div className="grid grid-cols-3 gap-4">
            <div className="bg-white rounded-xl p-4">
              <p className="text-sm text-slate-600 mb-1">Type</p>
              <p className="text-lg font-bold text-slate-800">{recentActivity.exercise_type || 'Exercise'}</p>
            </div>
            <div className="bg-white rounded-xl p-4">
              <p className="text-sm text-slate-600 mb-1">Duration</p>
              <p className="text-lg font-bold text-slate-800">{recentActivity.duration} min</p>
            </div>
            <div className="bg-white rounded-xl p-4">
              <p className="text-sm text-slate-600 mb-1">Date</p>
              <p className="text-lg font-bold text-slate-800">{new Date(recentActivity.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</p>
            </div>
          </div>
        </div>
      )}

      {/* Quick Stats Footer */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-5 border border-blue-100">
          <p className="text-sm text-slate-600 mb-1">Journal Entries</p>
          <p className="text-3xl font-bold text-slate-800">{loading ? '...' : journalCount}</p>
          <p className="text-xs text-slate-500 mt-1">Total logged</p>
        </div>
        <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl p-5 border border-emerald-100">
          <p className="text-sm text-slate-600 mb-1">Wellness Goal</p>
          <p className="text-3xl font-bold text-slate-800">{loading ? '...' : stats.wellnessScore}%</p>
          <p className="text-xs text-slate-500 mt-1">Current progress</p>
        </div>
        <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl p-5 border border-amber-100">
          <p className="text-sm text-slate-600 mb-1">Active Days</p>
          <p className="text-3xl font-bold text-slate-800">{loading ? '...' : chartData.filter(d => d.activity > 0).length}</p>
          <p className="text-xs text-slate-500 mt-1">This week</p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;