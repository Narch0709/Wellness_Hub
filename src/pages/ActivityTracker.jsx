import React from 'react';
import { Dumbbell, Moon, Brain, Target, TrendingUp, Award } from 'lucide-react';

const ActivityTracker = () => {
  const activities = [
    {
      id: 1,
      title: 'Exercise',
      icon: Dumbbell,
      current: 180,
      goal: 300,
      unit: 'minutes',
      color: 'from-orange-400 to-red-500',
      bgColor: 'from-orange-50 to-red-50',
      streak: 5,
    },
    {
      id: 2,
      title: 'Sleep',
      icon: Moon,
      current: 49,
      goal: 56,
      unit: 'hours',
      color: 'from-indigo-400 to-purple-500',
      bgColor: 'from-indigo-50 to-purple-50',
      streak: 7,
    },
    {
      id: 3,
      title: 'Meditation',
      icon: Brain,
      current: 85,
      goal: 140,
      unit: 'minutes',
      color: 'from-emerald-400 to-teal-500',
      bgColor: 'from-emerald-50 to-teal-50',
      streak: 3,
    },
  ];

  const weeklyGoals = [
    { day: 'Mon', exercise: 45, sleep: 7, meditation: 20 },
    { day: 'Tue', exercise: 30, sleep: 6.5, meditation: 15 },
    { day: 'Wed', exercise: 60, sleep: 8, meditation: 25 },
    { day: 'Thu', exercise: 45, sleep: 7.5, meditation: 20 },
    { day: 'Fri', exercise: 0, sleep: 7, meditation: 10 },
    { day: 'Sat', exercise: 0, sleep: 8.5, meditation: 0 },
    { day: 'Sun', exercise: 0, sleep: 9, meditation: 0 },
  ];

  const achievements = [
    { id: 1, title: '7-Day Streak', icon: '🔥', unlocked: true },
    { id: 2, title: 'Early Bird', icon: '🌅', unlocked: true },
    { id: 3, title: 'Workout Warrior', icon: '💪', unlocked: false },
    { id: 4, title: 'Zen Master', icon: '🧘', unlocked: true },
  ];

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-bold bg-gradient-to-r from-slate-800 to-slate-600 bg-clip-text text-transparent mb-2">
          Activity Tracker 🎯
        </h1>
        <p className="text-slate-600 text-lg">
          Monitor your physical and mental wellness activities
        </p>
      </div>

      {/* Weekly Summary Card */}
      <div className="bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 rounded-3xl p-8 shadow-2xl text-white">
        <div className="flex items-start justify-between mb-6">
          <div>
            <h2 className="text-3xl font-bold mb-2">This Week's Progress</h2>
            <p className="text-white/90 text-lg">You're on track to meet your wellness goals!</p>
          </div>
          <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-4">
            <TrendingUp className="w-8 h-8" />
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
            <p className="text-white/80 text-sm mb-1">Total Exercise</p>
            <p className="text-3xl font-bold">180 min</p>
            <p className="text-white/70 text-sm mt-1">60% of weekly goal</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
            <p className="text-white/80 text-sm mb-1">Avg Sleep</p>
            <p className="text-3xl font-bold">7.5 hrs</p>
            <p className="text-white/70 text-sm mt-1">Good quality</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
            <p className="text-white/80 text-sm mb-1">Meditation</p>
            <p className="text-3xl font-bold">85 min</p>
            <p className="text-white/70 text-sm mt-1">61% of weekly goal</p>
          </div>
        </div>
      </div>

      {/* Activity Progress Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {activities.map((activity) => {
          const Icon = activity.icon;
          const percentage = Math.round((activity.current / activity.goal) * 100);
          
          return (
            <div
              key={activity.id}
              className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-xl border border-slate-200/60 hover:shadow-2xl transition-all duration-300 hover:-translate-y-1"
            >
              <div className="flex items-start justify-between mb-4">
                <div className={`bg-gradient-to-br ${activity.color} rounded-xl p-3 shadow-lg`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <div className="flex items-center gap-1 bg-orange-50 px-3 py-1 rounded-full">
                  <span className="text-orange-600 font-bold text-sm">{activity.streak}</span>
                  <span className="text-orange-600 text-sm">🔥</span>
                </div>
              </div>

              <h3 className="text-xl font-bold text-slate-800 mb-1">{activity.title}</h3>
              <p className="text-slate-600 text-sm mb-4">Weekly goal tracking</p>

              {/* Progress Bar */}
              <div className="mb-4">
                <div className="flex justify-between text-sm mb-2">
                  <span className="font-semibold text-slate-700">
                    {activity.current} {activity.unit}
                  </span>
                  <span className="font-semibold text-slate-500">
                    {activity.goal} {activity.unit}
                  </span>
                </div>
                <div className="h-3 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className={`h-full bg-gradient-to-r ${activity.color} rounded-full transition-all duration-500`}
                    style={{ width: `${Math.min(percentage, 100)}%` }}
                  />
                </div>
                <p className="text-right text-sm font-bold text-slate-700 mt-2">{percentage}%</p>
              </div>

              {/* Stats */}
              <div className={`bg-gradient-to-br ${activity.bgColor} rounded-xl p-3 border border-slate-100`}>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-600">Remaining</span>
                  <span className="font-bold text-slate-800">
                    {activity.goal - activity.current} {activity.unit}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Weekly Calendar View */}
      <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-slate-200/60">
        <div className="flex items-center gap-3 mb-6">
          <div className="bg-gradient-to-br from-cyan-400 to-blue-500 rounded-xl p-2.5">
            <Target className="w-5 h-5 text-white" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-slate-800">Daily Activity Log</h2>
            <p className="text-slate-600">Your activity breakdown for this week</p>
          </div>
        </div>

        <div className="grid grid-cols-7 gap-3">
          {weeklyGoals.map((day, index) => {
            const isToday = index === 3; // Thursday as example
            const hasData = day.exercise > 0 || day.meditation > 0;
            
            return (
              <div
                key={day.day}
                className={`
                  rounded-xl p-4 transition-all duration-300
                  ${isToday 
                    ? 'bg-gradient-to-br from-emerald-400 to-blue-500 shadow-lg scale-105 text-white' 
                    : hasData
                    ? 'bg-slate-50 hover:bg-slate-100 border border-slate-200'
                    : 'bg-slate-50/50 border border-slate-100'
                  }
                `}
              >
                <p className={`text-xs font-bold mb-3 text-center ${isToday ? 'text-white' : 'text-slate-600'}`}>
                  {day.day}
                </p>
                
                <div className="space-y-2">
                  {/* Exercise */}
                  {day.exercise > 0 && (
                    <div className={`${isToday ? 'bg-white/20' : 'bg-orange-100'} rounded-lg p-2`}>
                      <p className={`text-xs font-semibold ${isToday ? 'text-white' : 'text-orange-700'}`}>
                        {day.exercise}m
                      </p>
                      <p className={`text-xs ${isToday ? 'text-white/80' : 'text-orange-600'}`}>Exercise</p>
                    </div>
                  )}
                  
                  {/* Sleep */}
                  <div className={`${isToday ? 'bg-white/20' : 'bg-indigo-100'} rounded-lg p-2`}>
                    <p className={`text-xs font-semibold ${isToday ? 'text-white' : 'text-indigo-700'}`}>
                      {day.sleep}h
                    </p>
                    <p className={`text-xs ${isToday ? 'text-white/80' : 'text-indigo-600'}`}>Sleep</p>
                  </div>
                  
                  {/* Meditation */}
                  {day.meditation > 0 && (
                    <div className={`${isToday ? 'bg-white/20' : 'bg-emerald-100'} rounded-lg p-2`}>
                      <p className={`text-xs font-semibold ${isToday ? 'text-white' : 'text-emerald-700'}`}>
                        {day.meditation}m
                      </p>
                      <p className={`text-xs ${isToday ? 'text-white/80' : 'text-emerald-600'}`}>Meditate</p>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Achievements */}
      <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-slate-200/60">
        <div className="flex items-center gap-3 mb-6">
          <div className="bg-gradient-to-br from-yellow-400 to-orange-500 rounded-xl p-2.5">
            <Award className="w-5 h-5 text-white" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-slate-800">Achievements</h2>
            <p className="text-slate-600">Celebrate your wellness milestones</p>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {achievements.map((achievement) => (
            <div
              key={achievement.id}
              className={`
                rounded-xl p-6 text-center transition-all duration-300
                ${achievement.unlocked
                  ? 'bg-gradient-to-br from-yellow-50 to-orange-50 border-2 border-yellow-200 hover:scale-105'
                  : 'bg-slate-50 border-2 border-slate-200 opacity-50'
                }
              `}
            >
              <div className="text-4xl mb-2">{achievement.icon}</div>
              <p className={`font-bold text-sm ${achievement.unlocked ? 'text-slate-800' : 'text-slate-400'}`}>
                {achievement.title}
              </p>
              {achievement.unlocked && (
                <p className="text-xs text-emerald-600 font-semibold mt-1">Unlocked!</p>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ActivityTracker;
