# 🚀 Quick Start Guide - Mountain Racer

## Play the Game Instantly

### Method 1: Python HTTP Server (Recommended)
```bash
cd /vercel/sandbox
python3 -m http.server 8000
```
Then open: http://localhost:8000

### Method 2: Node.js HTTP Server
```bash
cd /vercel/sandbox
npx http-server -p 8000
```
Then open: http://localhost:8000

### Method 3: PHP Server
```bash
cd /vercel/sandbox
php -S localhost:8000
```
Then open: http://localhost:8000

## Game Controls

| Key | Action |
|-----|--------|
| ↑ (Arrow Up) | Accelerate (uses fuel) |
| ↓ (Arrow Down) | Brake/Reverse |
| ← (Arrow Left) | Tilt vehicle backward |
| → (Arrow Right) | Tilt vehicle forward |

## Game Objective

1. **Drive as far as possible** without running out of fuel
2. **Collect golden coins** to increase score and refuel (+5% fuel per coin)
3. **Keep your vehicle balanced** to avoid flipping over
4. **Beat your high score!**

## Game Over Conditions

- ❌ Fuel reaches 0%
- ❌ Vehicle flips upside down and stops moving

## Tips for Success

1. **Manage your fuel** - Don't hold accelerate constantly
2. **Use tilt controls** - Balance your vehicle on steep hills
3. **Collect coins** - They give you fuel to keep going
4. **Smooth driving** - Avoid aggressive movements that flip the vehicle
5. **Momentum is key** - Use downhill slopes to gain speed without fuel

## What's Included

✅ **Realistic Physics** - Matter.js 2D physics engine
✅ **Infinite Terrain** - Procedurally generated hills
✅ **Coin Collection** - Collect coins for points and fuel
✅ **Fuel System** - Strategic fuel management gameplay
✅ **Distance Tracking** - Compete for longest distance
✅ **Responsive Design** - Works on desktop and mobile
✅ **Google AdSense Ready** - Monetization placeholders included

## File Structure

```
mountain-racer/
├── index.html          # Main game page (9.1 KB)
├── game.js            # Game engine (18 KB)
├── README.md          # Full documentation (6.5 KB)
├── ADSENSE_SETUP.md   # AdSense integration guide (4.4 KB)
└── QUICKSTART.md      # This file
```

## Next Steps

### For Playing
Just start a local server and play! No build process needed.

### For Development
1. Open `game.js` to modify game mechanics
2. Edit `index.html` to change UI/styling
3. See `README.md` for customization options

### For Monetization
1. Read `ADSENSE_SETUP.md` for detailed instructions
2. Sign up for Google AdSense
3. Replace placeholder ad codes with your actual codes
4. Deploy to a live server (AdSense requires live deployment)

## Troubleshooting

### Game not loading?
- Check browser console (F12) for errors
- Ensure you're using a modern browser (Chrome, Firefox, Safari, Edge)
- Verify all files are in the same directory

### Controls not working?
- Click on the game canvas to focus it
- Make sure you clicked "START GAME" button
- Try refreshing the page

### Performance issues?
- Close other browser tabs
- Enable hardware acceleration in browser settings
- Try a different browser

## Browser Compatibility

✅ Chrome 90+
✅ Firefox 88+
✅ Safari 14+
✅ Edge 90+
✅ Mobile browsers

## Have Fun!

Enjoy playing **Mountain Racer**! Try to beat your high score and conquer those hills! 🏔️🏁

---

**Need help?** Check the full README.md for detailed documentation.
