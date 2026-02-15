import React, { useEffect, useState } from 'react';
import { Dumbbell, Moon, Brain, Target, TrendingUp, Award } from 'lucide-react';

const ActivityTracker = () => {
  const [activitiesData, setActivitiesData] = useState([]);

useEffect(() => {
  const fetchActivities = async () => {
    const user_id = localStorage.getItem("user_id");
    console.log("USER ID:", user_id);

    try {
      const res = await fetch(
        `http://127.0.0.1:5000/api/activity/${user_id}`
      );

      const data = await res.json();

      console.log("Fetched activities:", data);
      setActivitiesData(data);
    } catch (err) {
      console.error(err);
    }
  };

  fetchActivities();
}, []);

const activities = [
  {
    id: 1,
    title: "Exercise",
    icon: Dumbbell,
    current: activitiesData
      .filter(a => a.activity === "Exercise")
      .reduce((sum, a) => sum + a.duration, 0),
    goal: 300,
    unit: "minutes",
    color: "from-orange-400 to-red-500",
    bgColor: "from-orange-50 to-red-50",
    streak: 5,
  },
  {
    id: 2,
    title: "Sleep",
    icon: Moon,
    current: activitiesData
      .filter(a => a.activity === "Sleep")
      .reduce((sum, a) => sum + a.duration, 0),
    goal: 56,
    unit: "hours",
    color: "from-indigo-400 to-purple-500",
    bgColor: "from-indigo-50 to-purple-50",
    streak: 7,
  },
  {
    id: 3,
    title: "Meditation",
    icon: Brain,
    current: activitiesData
      .filter(a => a.activity === "Meditation")
      .reduce((sum, a) => sum + a.duration, 0),
    goal: 140,
    unit: "minutes",
    color: "from-emerald-400 to-teal-500",
    bgColor: "from-emerald-50 to-teal-50",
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
  {
    id: 1,
    title: "Workout Warrior",
    icon: "💪",
    unlocked:
      activitiesData
        .filter(a => a.activity === "Exercise")
        .reduce((sum, a) => sum + a.duration, 0) >= 300,
  },
  {
    id: 2,
    title: "Zen Master",
    icon: "🧘",
    unlocked:
      activitiesData
        .filter(a => a.activity === "Meditation")
        .reduce((sum, a) => sum + a.duration, 0) >= 100,
  },
  {
    id: 3,
    title: "Sleep Champion",
    icon: "🌙",
    unlocked:
      activitiesData
        .filter(a => a.activity === "Sleep")
        .reduce((sum, a) => sum + a.duration, 0) >= 50,
  },
  {
    id: 4,
    title: "Consistency Star",
    icon: "⭐",
    unlocked: activitiesData.length >= 7,
  },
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
            <p className="text-3xl font-bold">
  {activities.find(a => a.title === "Exercise")?.current} min
</p>

<p className="text-white/70 text-sm mt-1">
  {
    Math.round(
      (activities.find(a => a.title === "Exercise")?.current / 300) * 100
    )
  }% of weekly goal
</p>

          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
            <p className="text-white/80 text-sm mb-1">Avg Sleep</p>
            <p className="text-3xl font-bold">
  {activities.find(a => a.title === "Sleep")?.current} hrs
</p>

<p className="text-white/70 text-sm mt-1">
  {
    Math.min(
  Math.round(
    (activities.find(a => a.title === "Sleep")?.current / 56) * 100
  ),
  100
)

  }% of weekly goal
</p>

          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
            <p className="text-white/80 text-sm mb-1">Meditation</p>
            <p className="text-3xl font-bold">
  {activities.find(a => a.title === "Meditation")?.current} min
</p>

<p className="text-white/70 text-sm mt-1">
  {
    Math.round(
      (activities.find(a => a.title === "Meditation")?.current / 140) * 100
    )
  }% of weekly goal
</p>

          </div>
        </div>
      </div>

      {/* Activity Progress Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {activities.map((activity) => {
  const Icon = activity.icon;

  const percentage = Math.min(
    Math.round(
      (activity.current / activity.goal) * 100
    ),
    100
  );

          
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
                    {Math.max(activity.goal - activity.current, 0)}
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
                    {Math.max(activity.goal - activity.current, 0)} {activity.unit}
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
            const todayIndex = new Date().getDay(); // 0 = Sun
            const isToday = index === (todayIndex === 0 ? 6 : todayIndex - 1);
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

      <div className="bg-white p-4 rounded-xl">
        <div className="bg-white p-4 rounded-xl mb-4">
  <h2 className="font-bold mb-3">Log Activity</h2>

  {/* Activity type */}
  <select
    id="activityType"
    className="border p-2 rounded mr-2"
  >
    <option>Exercise</option>
    <option>Sleep</option>
    <option>Meditation</option>
  </select>

  {/* Duration */}
  <input
    id="duration"
    type="number"
    placeholder="Minutes / Hours"
    className="border p-2 rounded mr-2 w-32"
  />

  {/* Save button */}
  <button
    onClick={async () => {
      const activity =
        document.getElementById("activityType").value;

      const duration =
        document.getElementById("duration").value;

      await fetch("http://127.0.0.1:5000/api/activity", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          user_id: localStorage.getItem("user_id"),
          activity,
          duration,
        }),
      });

      alert("Activity saved!");
      setActivitiesData(prev => [
  ...prev,
  {
    activity,
    duration: Number(duration),
    date: new Date().toISOString().split("T")[0],
  },
]);

    }}
    className="bg-blue-500 text-white px-4 py-2 rounded"
  >
    Save
  </button>
</div>

  
</div>

      <div className="bg-white p-4 rounded-xl">
  <h2 className="font-bold mb-2">Saved Activities</h2>

  {activitiesData.map((a, i) => (
    <div key={i} className="border-b py-1">
      {a.activity} — {a.duration} min ({a.date})
    </div>
  ))}
</div>

    </div>
  );
};

export default ActivityTracker;


