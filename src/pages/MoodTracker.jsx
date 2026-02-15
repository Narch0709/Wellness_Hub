import React, { useState, useEffect } from 'react';
import { Smile, Meh, Frown, CloudRain, Calendar } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const MoodTracker = () => {
  const [selectedMood, setSelectedMood] = useState(null);

  const moods = [
    {
      id: 'happy',
      label: 'Happy',
      icon: Smile,
      color: 'from-emerald-400 to-green-500',
      bgColor: 'bg-emerald-50',
      emoji: '😊',
    },
    {
      id: 'neutral',
      label: 'Neutral',
      icon: Meh,
      color: 'from-blue-400 to-cyan-500',
      bgColor: 'bg-blue-50',
      emoji: '😐',
    },
    {
      id: 'stressed',
      label: 'Stressed',
      icon: Frown,
      color: 'from-orange-400 to-amber-500',
      bgColor: 'bg-orange-50',
      emoji: '😰',
    },
    {
      id: 'burnout',
      label: 'Burnout',
      icon: CloudRain,
      color: 'from-rose-400 to-red-500',
      bgColor: 'bg-rose-50',
      emoji: '😞',
    },
  ];

  // Placeholder mood history data
  const [moodHistory, setMoodHistory] = useState([]);


  
  const handleMoodSelect = (moodId) => {
  setSelectedMood(moodId);
};

useEffect(() => {
  const fetchMoods = async () => {
    const userId = localStorage.getItem("user_id");

    try {
      const res = await fetch(
        `http://127.0.0.1:5000/api/moods/${userId}`
      );

      const data = await res.json();

      console.log("Fetched moods:", data);

      const formatted = {};

data.forEach((entry) => {
  const date = entry.date;

  if (!formatted[date]) {
    formatted[date] = {
      date,
      happy: 0,
      neutral: 0,
      stressed: 0,
      burnout: 0
    };
  }

  formatted[date][entry.mood] += 1;
});

setMoodHistory(Object.values(formatted));

    } catch (error) {
      console.error("Error fetching moods:", error);
    }
  };

  fetchMoods();
}, []);


  const saveMood = async () => {
  if (!selectedMood) {
    alert("Select a mood first");
    return;
  }

  try {
    await fetch("http://127.0.0.1:5000/api/moods", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
  user_id: localStorage.getItem("user_id"),
  mood: selectedMood,
  note: ""
})


    });

    alert("Mood saved successfully!");
  } catch (error) {
    console.error(error);
    alert("Error saving mood");
  }
};


  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-bold bg-gradient-to-r from-slate-800 to-slate-600 bg-clip-text text-transparent mb-2">
          Mood Tracker 💭
        </h1>
        <p className="text-slate-600 text-lg">
          How are you feeling today? Track your emotional wellbeing
        </p>
      </div>

      {/* Today's Mood Selection */}
      <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-slate-200/60">
        <div className="flex items-center gap-3 mb-6">
          <div className="bg-gradient-to-br from-purple-400 to-pink-500 rounded-xl p-2.5">
            <Calendar className="w-5 h-5 text-white" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-slate-800">How are you feeling today?</h2>
            <p className="text-slate-600">Select your current mood to track your emotional journey</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {moods.map((mood) => {
            const Icon = mood.icon;
            const isSelected = selectedMood === mood.id;
            
            return (
              <button
                key={mood.id}
                onClick={() => handleMoodSelect(mood.id)}
                className={`
                  relative group p-6 rounded-2xl transition-all duration-300
                  ${isSelected 
                    ? `bg-gradient-to-br ${mood.color} shadow-2xl scale-105` 
                    : `${mood.bgColor} hover:scale-105 hover:shadow-xl`
                  }
                  border-2 ${isSelected ? 'border-white' : 'border-transparent'}
                `}
              >
                <div className="flex flex-col items-center gap-3">
                  <div className={`
                    text-5xl transition-transform duration-300
                    ${isSelected ? 'scale-110' : 'group-hover:scale-110'}
                  `}>
                    {mood.emoji}
                  </div>
                  <p className={`
                    font-semibold text-lg
                    ${isSelected ? 'text-white' : 'text-slate-800'}
                  `}>
                    {mood.label}
                  </p>
                </div>
                {isSelected && (
                  <div className="absolute inset-0 bg-white/20 rounded-2xl animate-pulse" />
                )}
              </button>
            );
          })}
        </div>

        {selectedMood && (
          <div className="bg-gradient-to-br from-blue-50 to-emerald-50 rounded-2xl p-6 border border-blue-100">
            <p className="text-slate-700 mb-4">
              <span className="font-semibold">Great job logging your mood!</span> Your feelings are valid and tracking them helps build emotional awareness.
            </p>
            <div className="flex gap-3">
              <button
                onClick={saveMood}
                className="bg-gradient-to-r from-emerald-400 to-blue-500 text-white font-semibold px-6 py-3 rounded-xl hover:shadow-lg transition-all duration-300 hover:scale-105"
              >
              Save Mood Entry
              </button>


              <button className="bg-white text-slate-700 font-semibold px-6 py-3 rounded-xl hover:shadow-lg transition-all duration-300 border border-slate-200">
                Add Notes
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Mood History Visualization */}
      <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-slate-200/60">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-slate-800 mb-1">Your Mood Journey</h2>
          <p className="text-slate-600">Weekly mood patterns and emotional trends</p>
        </div>

        <div className="h-96">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={moodHistory}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis 
                dataKey="date" 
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
              <Bar dataKey="happy" stackId="a" fill="#10b981" radius={[0, 0, 0, 0]} />
              <Bar dataKey="neutral" stackId="a" fill="#3b82f6" radius={[0, 0, 0, 0]} />
              <Bar dataKey="stressed" stackId="a" fill="#f59e0b" radius={[0, 0, 0, 0]} />
              <Bar dataKey="burnout" stackId="a" fill="#f43f5e" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
          <div className="bg-emerald-50 rounded-xl p-4 border border-emerald-100">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-3 h-3 bg-emerald-500 rounded-full" />
              <span className="text-sm font-semibold text-slate-700">Happy</span>
            </div>
            <p className="text-2xl font-bold text-slate-800">27 days</p>
            <p className="text-xs text-slate-600">This month</p>
          </div>
          <div className="bg-blue-50 rounded-xl p-4 border border-blue-100">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-3 h-3 bg-blue-500 rounded-full" />
              <span className="text-sm font-semibold text-slate-700">Neutral</span>
            </div>
            <p className="text-2xl font-bold text-slate-800">12 days</p>
            <p className="text-xs text-slate-600">This month</p>
          </div>
          <div className="bg-orange-50 rounded-xl p-4 border border-orange-100">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-3 h-3 bg-orange-500 rounded-full" />
              <span className="text-sm font-semibold text-slate-700">Stressed</span>
            </div>
            <p className="text-2xl font-bold text-slate-800">8 days</p>
            <p className="text-xs text-slate-600">This month</p>
          </div>
          <div className="bg-rose-50 rounded-xl p-4 border border-rose-100">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-3 h-3 bg-rose-500 rounded-full" />
              <span className="text-sm font-semibold text-slate-700">Burnout</span>
            </div>
            <p className="text-2xl font-bold text-slate-800">3 days</p>
            <p className="text-xs text-slate-600">This month</p>
          </div>
        </div>
      </div>

      {/* Mood Insights */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl p-6 shadow-xl text-white">
          <h3 className="text-xl font-bold mb-2">🌟 Positive Trend!</h3>
          <p className="text-white/90 mb-4">
            You've had more happy days this week compared to last week. Keep up the great work!
          </p>
          <button className="bg-white text-purple-600 font-semibold px-5 py-2.5 rounded-lg hover:shadow-lg transition-all duration-300 text-sm">
            View Tips
          </button>
        </div>
        <div className="bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl p-6 shadow-xl text-white">
          <h3 className="text-xl font-bold mb-2">💡 Suggestion</h3>
          <p className="text-white/90 mb-4">
            Try our meditation exercises when feeling stressed. It can help reduce anxiety by up to 30%.
          </p>
          <button className="bg-white text-blue-600 font-semibold px-5 py-2.5 rounded-lg hover:shadow-lg transition-all duration-300 text-sm">
            Start Meditation
          </button>
        </div>
      </div>
    </div>
  );
};

export default MoodTracker;
