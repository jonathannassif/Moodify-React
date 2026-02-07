# 🌈 Moodify - React Version

A modern React web application for tracking emotions and mental wellness, converted from vanilla JavaScript.

## ✨ Features

- **6 Emotion Pages**: Happy, Sad, Angry, Anxious, Stressed, Lost
- **Mood Journal**: Track your daily moods with notes
- **Visual Charts**: See your emotional patterns over time
- **Quote Generator**: Get inspired with motivational quotes
- **LocalStorage**: All data saved locally on your device
- **Responsive Design**: Works on mobile, tablet, and desktop
- **Interactive Animations**: Breathing exercises, sparkles, rain effects, and more

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Clone or download this repository**

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **Open your browser to:**
   ```
   http://localhost:3000
   ```

### Building for Production

```bash
npm run build
```

The build folder will contain optimized production files.

## 📁 Project Structure

```
moodify-react/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx          # Navigation component
│   │   └── MoodJournal.jsx     # Journal with chart
│   ├── pages/
│   │   ├── Home.jsx            # Main landing page
│   │   └── emotions/
│   │       ├── Angry.jsx       # Anger management page
│   │       ├── Anxious.jsx     # Anxiety relief page
│   │       ├── Happy.jsx       # Joy celebration page
│   │       ├── Lost.jsx        # Finding direction page
│   │       ├── Sad.jsx         # Sadness comfort page
│   │       ├── Stressed.jsx    # Stress relief page
│   │       └── emotions.css    # Emotion pages styles
│   ├── App.jsx                 # Main app with routing
│   ├── App.css                 # Global styles
│   └── main.jsx                # Entry point
├── index.html                  # HTML template
├── package.json                # Dependencies
├── vite.config.js              # Vite configuration
└── README.md                   # This file
```

## 🎨 What's Different from Vanilla JS?

### ✅ Improvements Made:

1. **Component-Based Architecture**
   - Reusable components (Navbar, MoodJournal)
   - Cleaner, more maintainable code
   - Better separation of concerns

2. **React Router**
   - Client-side routing (no page reloads)
   - Smooth navigation between emotions
   - Better user experience

3. **State Management**
   - React hooks (useState, useEffect)
   - Reactive UI updates
   - Better data flow

4. **Chart Integration**
   - Using react-chartjs-2
   - Interactive mood tracking charts
   - Real-time data visualization

5. **Modern Build System**
   - Vite for fast development
   - Hot module replacement
   - Optimized production builds

6. **Better Code Organization**
   - Separate files for each page
   - Shared styles and components
   - Easy to extend and modify

## 🛠️ Technologies Used

- **React 18** - UI library
- **React Router v6** - Client-side routing
- **Chart.js** - Data visualization
- **Vite** - Build tool and dev server
- **LocalStorage API** - Data persistence

## 📱 Pages Overview

### Home Page (`/`)
- Navigation bar
- Hero section with quote generator
- 6 mood selection cards
- Mood journal with chart
- Footer

### Emotion Pages

Each emotion page includes:
- Unique background and animations
- Guided breathing/reflection exercises
- Motivational quotes
- Local storage for personal notes
- Back to home navigation

**Angry** (`/angry`)
- Breathing circle animation
- Calming messages
- Reflection textarea

**Anxious** (`/anxious`)
- Floating circle animation
- Grounding exercise
- Anxiety relief tips

**Happy** (`/happy`)
- Sun pulse animation
- Sparkle effects
- Gratitude journal

**Lost** (`/lost`)
- Mist drift animation
- Direction-finding messages
- Anchor reflection

**Sad** (`/sad`)
- Rain animation
- Comfort tips
- Emotional validation

**Stressed** (`/stressed`)
- Wave animations
- Relaxation techniques
- Stress relief quotes

## 💾 Data Storage

All user data is stored locally using browser localStorage:
- Mood journal entries
- Personal reflections
- Gratitude notes
- Grounding exercises

**Privacy**: Your data never leaves your device!

## 🎯 Key Features Explained

### Mood Journal
- Select your current mood
- Add optional notes
- See recent 5 entries
- View mood trends chart (last 14 days)
- All data persists in localStorage

### Quote Generator
- Random inspirational quotes
- Smooth fade-in animation
- Uplifting messages

### Emotion Journeys
- Step-by-step guided experiences
- Breathing exercises
- Reflection prompts
- Save private notes

## 🔧 Customization

### Add New Moods

1. Add to the `moods` array in `Home.jsx`
2. Create new component in `src/pages/emotions/`
3. Add route in `App.jsx`
4. Update `MoodJournal.jsx` select options

### Change Colors

Edit the background colors in `App.css`:
```css
.mood-happy { background-color: #ffe066; }
.mood-sad { background-color: #a5d8ff; }
/* etc... */
```

### Add More Quotes

Edit the `quotes` array in `Home.jsx`:
```javascript
const quotes = [
  "Your new quote here",
  // ...
];
```

## 🐛 Troubleshooting

**Charts not showing?**
- Make sure you have entries in your journal
- Check browser console for errors
- Clear localStorage and try again

**Animations not working?**
- Check if browser supports CSS animations
- Try disabling browser extensions
- Test in incognito/private mode

**LocalStorage not persisting?**
- Check browser privacy settings
- Ensure cookies/storage is enabled
- Try a different browser

## 📄 License

This project is open source and available for personal and educational use.

## 🙏 Credits

Original vanilla JS version converted to React.

---

## 📞 Need Help?

If you encounter any issues or have questions:
1. Check the console for error messages
2. Make sure all dependencies are installed
3. Try clearing your browser cache
4. Verify Node.js version is 16+

---

**Built with ❤️ to help track and improve mental wellness**

## 🚀 Next Steps

Potential enhancements:
- [ ] Add dark mode
- [ ] Export journal data
- [ ] More emotion types
- [ ] Guided meditation audio
- [ ] Social sharing features
- [ ] Mobile app version
- [ ] User authentication
- [ ] Cloud data sync
