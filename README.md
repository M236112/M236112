# 🏔️ Mountain Racer

A thrilling Hill Climb Racing clone built with HTML5 Canvas, Matter.js physics engine, and Google AdSense integration.

![Mountain Racer](https://img.shields.io/badge/Game-Mountain%20Racer-blue)
![HTML5](https://img.shields.io/badge/HTML5-Canvas-orange)
![Matter.js](https://img.shields.io/badge/Physics-Matter.js-green)

## 🎮 Game Features

- **Realistic Physics**: Powered by Matter.js for authentic vehicle dynamics
- **Procedural Terrain**: Infinite hills and valleys generated on the fly
- **Vehicle Mechanics**: Realistic suspension, wheel physics, and tilt controls
- **Fuel System**: Manage your fuel carefully to keep going
- **Coin Collection**: Collect coins to boost your score and refuel
- **Distance Tracking**: Compete for the longest distance traveled
- **Responsive Design**: Works on desktop and mobile devices
- **Google AdSense**: Monetization-ready with strategic ad placements

## 🕹️ How to Play

### Controls
- **↑ Arrow Up**: Accelerate (uses fuel)
- **↓ Arrow Down**: Brake/Reverse
- **← Arrow Left**: Tilt vehicle backward
- **→ Arrow Right**: Tilt vehicle forward

### Objective
- Drive as far as possible without running out of fuel
- Collect coins to increase your score and refuel
- Keep your vehicle balanced to avoid flipping over
- Beat your high score!

### Game Over Conditions
- Fuel runs out completely
- Vehicle flips upside down and stops moving

## 🚀 Quick Start

### Option 1: Direct Browser
Simply open `index.html` in a modern web browser:
```bash
# Using Python
python3 -m http.server 8000

# Using Node.js
npx http-server

# Then visit: http://localhost:8000
```

### Option 2: Live Server
1. Install a local web server (e.g., Live Server for VS Code)
2. Open `index.html` with the live server
3. Game will automatically open in your browser

## 📁 Project Structure

```
mountain-racer/
├── index.html          # Main game page with UI and canvas
├── game.js            # Core game engine and logic
├── README.md          # This file
└── ADSENSE_SETUP.md   # Google AdSense integration guide
```

## 🎨 Technical Details

### Technologies Used
- **HTML5 Canvas**: For rendering game graphics
- **Matter.js**: 2D physics engine for realistic vehicle dynamics
- **Tailwind CSS**: For modern, responsive UI design
- **Vanilla JavaScript**: Pure JS, no frameworks required
- **Google AdSense**: For monetization

### Game Architecture
- **Physics Engine**: Matter.js handles all collision detection and physics
- **Rendering**: Custom Canvas 2D rendering with camera follow system
- **Terrain Generation**: Procedural generation using sine/cosine waves
- **Game Loop**: RequestAnimationFrame for smooth 60 FPS gameplay
- **State Management**: Simple class-based state management

### Performance
- Optimized terrain generation (only renders visible segments)
- Efficient collision detection with Matter.js
- Smooth camera following with lerp interpolation
- Automatic cleanup of off-screen objects

## 💰 Google AdSense Integration

The game includes three ad placements:
1. **Top Banner** (728x90) - Always visible
2. **Game Over Display** (300x250) - Shows when game ends
3. **Sidebar** (160x600) - Desktop only

**Setup Instructions**: See [ADSENSE_SETUP.md](ADSENSE_SETUP.md) for detailed configuration guide.

## 🎯 Game Mechanics

### Vehicle Physics
- Realistic suspension system with spring constraints
- Independent wheel rotation and friction
- Body tilt affects balance and landing
- Weight distribution impacts handling

### Terrain System
- Procedurally generated using mathematical functions
- Infinite scrolling terrain
- Varied hill heights and slopes
- Automatic segment cleanup for performance

### Fuel System
- Starts at 100%
- Depletes when accelerating
- Coins restore 5% fuel each
- Game ends when fuel reaches 0%

### Scoring
- **Distance**: Primary metric (1 point per 10 pixels)
- **Coins**: Bonus points (10 points each)
- **Total Score**: Distance + (Coins × 10)

## 🛠️ Customization

### Adjust Game Difficulty
Edit `game.js`:
```javascript
// Fuel consumption rate (line ~180)
this.fuel -= 0.1; // Increase for harder, decrease for easier

// Coin spawn rate (line ~130)
if (Math.random() > 0.7) // Lower value = more coins

// Vehicle speed (line ~175)
const speed = 0.015; // Increase for faster gameplay
```

### Change Vehicle Appearance
Edit the vehicle rendering section in `game.js` (around line 400):
```javascript
// Car body color
this.ctx.fillStyle = '#FF4444'; // Change to any color

// Wheel size
const wheelRadius = 20; // Adjust wheel size
```

### Modify Terrain
Edit terrain generation in `game.js` (around line 110):
```javascript
// Height variation
const heightVariation = Math.sin(x * 0.01) * 100 + Math.cos(x * 0.02) * 50;
// Adjust multipliers for more/less dramatic hills
```

## 🐛 Troubleshooting

### Game Not Loading?
- Check browser console for errors
- Ensure Matter.js CDN is accessible
- Verify all files are in the same directory

### Physics Acting Strange?
- Refresh the page to reset physics engine
- Check that Matter.js version is 0.19.0
- Ensure canvas size is properly set

### Ads Not Showing?
- See [ADSENSE_SETUP.md](ADSENSE_SETUP.md)
- Ads require live deployment (not localhost)
- AdSense account must be approved

### Performance Issues?
- Close other browser tabs
- Check if hardware acceleration is enabled
- Reduce terrain segment count in code

## 📱 Browser Compatibility

- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

## 🎓 Learning Resources

- [Matter.js Documentation](https://brm.io/matter-js/)
- [HTML5 Canvas Tutorial](https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API)
- [Game Development Patterns](https://gameprogrammingpatterns.com/)

## 📝 License

This project is open source and available for personal and commercial use.

## 🤝 Contributing

Feel free to fork, modify, and improve the game! Some ideas:
- Add multiple vehicle types
- Implement upgrade system
- Add sound effects and music
- Create different terrain themes
- Add multiplayer leaderboards
- Implement power-ups

## 🎉 Credits

- **Physics Engine**: Matter.js by Liam Brummitt
- **Styling**: Tailwind CSS
- **Fonts**: Google Fonts (Press Start 2P, Roboto)
- **Inspiration**: Hill Climb Racing by Fingersoft

## 📧 Support

For issues or questions:
1. Check the troubleshooting section
2. Review the code comments
3. Test in different browsers
4. Check browser console for errors

---

**Enjoy the game! 🏁 Try to beat your high score!**
