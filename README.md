# 🌟 MURUGA Wellness Platform - Employee Mental Health & Wellness Dashboard

The MURUGA Wellness Platform is a modern and responsive Employee Mental Health and Wellness Dashboard designed to promote workplace well-being and emotional balance. The interface follows a corporate wellness theme using calming colors such as soft blue, light green, white, and pastel gray, creating a peaceful, professional, and user-friendly environment.

## 🎯 Platform Overview

The platform features a **fixed left sidebar navigation** along with a **structured main content area** to ensure smooth accessibility and easy navigation. The sidebar includes essential menu options along with the platform logo and title for clear branding and consistency.

## 📋 Core Features

### 🏠 Dashboard (Main Landing Page)
The Dashboard serves as the central hub, providing:
- **Stress Trend Charts** - Visual representation of weekly wellness patterns
- **Wellness Summary Cards** - Real-time statistics and metrics
- **Motivational Messages** - Daily wellness affirmations and insights
- **Activity Overview** - Quick snapshot of mood, stress, and wellness scores
- **Clean Card-Based Layout** - Modern, organized presentation

### 💭 Mood Tracker
Enables employees to log and monitor their emotional well-being:
- **Daily Mood Selection** - Choose from Happy, Neutral, Stressed, or Burnout
- **Mood History Trends** - Visual graphs showing emotional patterns over time
- **Monthly Statistics** - Aggregated mood data and insights
- **Personalized Suggestions** - Contextual recommendations based on mood patterns
- **Interactive Emoji Interface** - Intuitive and engaging selection process

### 📚 Wellness Resources
Comprehensive mental health support materials:
- **Articles** - Evidence-based mental health content
- **Meditation Guides** - Step-by-step mindfulness exercises
- **Breathing Exercises** - Quick stress-relief techniques
- **Wellness Videos** - Educational and therapeutic content
- **Searchable Library** - Easy access to relevant resources
- **Category Filtering** - Organized by topic (Mental Health, Mindfulness, Growth, etc.)

### 🎯 Activity Tracker
Monitors healthy habits and lifestyle balance:
- **Exercise Tracking** - Monitor physical activity progress
- **Sleep Monitoring** - Track sleep patterns and quality
- **Meditation Sessions** - Log mindfulness practice
- **Break Routines** - Encourage regular rest periods
- **Visual Progress Indicators** - Clear progress bars and statistics
- **Achievement System** - Gamified wellness milestones
- **Weekly Calendar View** - Daily activity breakdown

### 💬 Feedback
Anonymous and secure feedback system:
- **Anonymous Submission** - Safe environment for honest feedback
- **Rating System** - Star-based experience evaluation
- **Category Selection** - Organized feedback types
- **Improvement Showcase** - Transparency on implemented changes
- **Multiple Feedback Types** - Bug reports, suggestions, reviews

### 🤖 AI Chatbot (NEW!)
Intelligent mental wellness companion providing:
- **24/7 Availability** - Always-on emotional support
- **Instant Guidance** - Real-time wellness advice
- **Interactive Conversations** - Natural language understanding
- **Evidence-Based Responses** - Proven mental health techniques
- **Crisis Detection** - Automatic identification of urgent needs
- **Quick Action Buttons** - Pre-defined support options
- **Emergency Resource Connection** - Immediate access to professional help

**AI Chatbot Capabilities:**
- Stress management techniques and breathing exercises
- Anxiety support with grounding methods
- Burnout recognition and recovery strategies
- Sleep improvement guidance
- Work-life balance recommendations
- Crisis intervention with emergency hotline referrals

### 🆘 "Need Support" Feature
Critical safety component integrated throughout:
- **Emergency Helpline Access** - National Crisis Hotline (988)
- **Crisis Text Line** - Text HOME to 741741
- **Professional Support Connections** - Licensed therapist referrals
- **24/7 Availability** - Round-the-clock access to help
- **Multiple Contact Methods** - Phone, text, video, email options

## 🎨 Design Philosophy

### Color Scheme
The platform uses a **calming corporate wellness theme** with:
- **Soft Blue** (#3b82f6, #60a5fa) - Trust, calm, professionalism
- **Light Green/Emerald** (#10b981, #34d399) - Growth, balance, wellness
- **White** (#ffffff) - Cleanliness, clarity, openness
- **Pastel Gray** (#f8fafc, #f1f5f9, #e2e8f0) - Subtle elegance, focus
- **Gradient Accents** - Blue-to-emerald transitions for depth

### Visual Design
- **Fixed Left Sidebar** - Consistent navigation always accessible
- **Card-Based Layout** - Modern, organized content presentation
- **Smooth Animations** - Gentle transitions and micro-interactions
- **Glass-Morphism Effects** - Contemporary backdrop blur styling
- **Responsive Design** - Seamless experience across all devices
- **Accessibility First** - High contrast, clear typography, intuitive flow

### User Experience Principles
- **Peaceful Environment** - Calming colors reduce stress
- **Professional Appearance** - Corporate-ready design
- **Easy Navigation** - Intuitive sidebar and clear pathways
- **Clear Branding** - Consistent logo and platform identity
- **Empathetic Tone** - Supportive, non-judgmental messaging
- **Privacy & Safety** - Anonymous options and confidential support

## 🛠️ Tech Stack

- **Framework:** React 18.2
- **Styling:** Tailwind CSS 3.4
- **Icons:** Lucide React
- **Charts:** Recharts 2.10
- **Build Tool:** Vite 5.0
- **Language:** JavaScript (JSX)

## 📁 Project Structure

```
MURUGA/muruga-app/
├── src/
│   ├── components/
│   │   └── Sidebar.jsx          # Fixed navigation sidebar
│   ├── pages/
│   │   ├── Dashboard.jsx        # Main landing page with charts
│   │   ├── MoodTracker.jsx      # Emotional tracking and history
│   │   ├── WellnessResources.jsx # Mental health resources library
│   │   ├── ActivityTracker.jsx  # Habit and activity monitoring
│   │   ├── Feedback.jsx         # Anonymous feedback system
│   │   ├── AIChatbot.jsx        # 🆕 AI wellness companion
│   │   └── Support.jsx          # Emergency and professional support
│   ├── App.jsx                  # Main app with routing
│   ├── main.jsx                 # Entry point
│   └── index.css                # Global styles and animations
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Navigate to the project directory:
```bash
cd MURUGA/muruga-app
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and visit:
```
http://localhost:5173
```

### Build for Production

```bash
npm run build
```

The production-ready files will be in the `dist` directory.

### Preview Production Build

```bash
npm run preview
```

## 🎨 Design Philosophy

- **Calming Color Palette:** Gradients of blue, emerald, and soft grays
- **Modern UI/UX:** Clean cards, smooth animations, intuitive navigation
- **Accessibility:** High contrast, clear typography, responsive design
- **User-Centric:** Focus on mental wellness and emotional support

## 🔧 Customization

### Colors
Edit `tailwind.config.js` to customize the color scheme:
```javascript
theme: {
  extend: {
    colors: {
      // Add your custom colors
    }
  }
}
```

### Components
All components are modular and can be easily customized in the `src/components/` and `src/pages/` directories.

## 📦 Dependencies

```json
{
  "react": "^18.2.0",
  "react-dom": "^18.2.0",
  "lucide-react": "^0.263.1",
  "recharts": "^2.10.3",
  "tailwindcss": "^3.4.0",
  "vite": "^5.0.8"
}
```

## 🎯 Key Components & Navigation

### Sidebar Navigation (Fixed Left)
The platform features a persistent sidebar with:
1. **Dashboard** - Overview and analytics
2. **Mood Tracker** - Emotional logging
3. **Wellness Resources** - Support materials
4. **Activity Tracker** - Habit monitoring
5. **Feedback** - Anonymous submissions
6. **AI Chatbot** - Intelligent support 🆕
7. **Support** - Emergency resources

### Page Components

**Dashboard (Main Landing)**
- Stress trend visualization with Recharts
- Four summary statistics cards (Mood Score, Stress Level, Mental Wellness, Activity Score)
- Motivational gradient banner with daily insights
- Weekly wellness trends chart (dual-line stress vs wellness)

**Mood Tracker**
- Four emoji-based mood selections
- Stacked bar chart showing weekly mood distribution
- Monthly mood statistics breakdown
- Personalized insights and suggestions cards

**Wellness Resources**
- Searchable resource library with 6+ categories
- Filter by type: Articles, Meditation, Videos
- Featured content showcase section
- Card-based resource presentation with durations

**Activity Tracker**
- Three main trackers: Exercise, Sleep, Meditation
- Visual progress bars with percentages
- 7-day activity calendar with daily breakdown
- Achievement badge system with unlockables

**Feedback**
- 5-star rating system
- Anonymous submission guarantee
- Category-based feedback organization
- Recent improvements transparency section

**AI Chatbot** 🆕
- Real-time conversational interface
- Quick action buttons for common concerns
- Crisis keyword detection with automatic emergency resources
- Evidence-based mental health guidance
- Typing indicators and message timestamps

**Support**
- Emergency helpline cards (988, Crisis Text Line)
- Multiple support channels (Chat, Video, Email, Groups)
- Urgency level selection
- Professional resource connections

## 🌈 Platform Highlights

✅ **Corporate Wellness Theme** - Professional, calming design  
✅ **Fixed Sidebar Navigation** - Always accessible menu  
✅ **Fully Responsive** - Mobile, tablet, desktop optimized  
✅ **Modern Gradients** - Soft blue to emerald transitions  
✅ **Glass-Morphism Effects** - Contemporary backdrop styling  
✅ **Smooth Animations** - Gentle, professional transitions  
✅ **Interactive Charts** - Recharts visualization library  
✅ **Lucide React Icons** - Crisp, modern iconography  
✅ **AI-Powered Support** - Intelligent chatbot companion 🆕  
✅ **Crisis Detection** - Automatic emergency resource provision  
✅ **Anonymous Options** - Safe feedback and support  
✅ **Placeholder Data** - Ready-to-demonstrate interface  
✅ **No Backend Required** - Pure frontend implementation  

### Safety & Privacy Features
🔒 **Confidential Conversations** - AI chatbot privacy  
🚨 **Crisis Hotline Integration** - Immediate help access  
🛡️ **Anonymous Feedback** - Safe expression of concerns  
💚 **Professional Referrals** - Licensed therapist connections  
📞 **24/7 Emergency Access** - Always-available support numbers

## 📝 Notes

- This is a **UI-only** application with placeholder data
- No backend integration or API calls
- All data is hardcoded for demonstration purposes
- State management is handled locally within components

## 🔮 Future Enhancements

### Technical Improvements
- Backend API integration for data persistence
- User authentication and authorization
- Real-time database synchronization
- Push notifications for wellness reminders
- Advanced analytics and reporting
- Export functionality (PDF reports, CSV data)
- Mobile app version (React Native)

### Feature Expansions
- **Enhanced AI Chatbot**
  - Integration with GPT-4 or Claude API
  - Personalized conversation history
  - Multi-language support
  - Voice interaction capabilities
  
- **Advanced Tracking**
  - Wearable device integration
  - Automated mood detection via biometrics
  - Nutrition and hydration tracking
  - Social connection monitoring

- **Professional Services**
  - In-app therapist booking system
  - Video consultation scheduling
  - Insurance integration
  - Prescription management

- **Team Features**
  - Manager dashboards for team wellness
  - Anonymous team mood aggregation
  - Wellness challenges and competitions
  - Peer support group management

- **Gamification**
  - Advanced achievement system
  - Wellness streaks and rewards
  - Leaderboards (anonymous)
  - Customizable avatars and profiles

## 📄 License

This project is created for educational and demonstration purposes.

## 👨‍💻 Developer

Built with ❤️ using React and Tailwind CSS

---

**Note:** This is a demonstration project showcasing modern React UI/UX design patterns for employee wellness applications.
