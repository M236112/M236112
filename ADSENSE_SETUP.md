# Google AdSense Integration Guide for Mountain Racer

## Overview
Mountain Racer includes placeholder AdSense ad units that need to be configured with your actual AdSense account details.

## Ad Placements

The game includes three strategic ad placements:

1. **Top Banner Ad (728x90)** - Leaderboard banner at the top of the page
2. **Game Over Display Ad (300x250)** - Medium rectangle shown when game ends
3. **Sidebar Ad (160x600)** - Wide skyscraper for desktop users (hidden on mobile)

## Setup Instructions

### Step 1: Get Your AdSense Account
1. Sign up for Google AdSense at https://www.google.com/adsense
2. Wait for account approval (can take 1-3 days)
3. Once approved, get your Publisher ID (format: `ca-pub-XXXXXXXXXXXXXXXX`)

### Step 2: Create Ad Units
1. Log into your AdSense account
2. Go to "Ads" → "By ad unit" → "Display ads"
3. Create three ad units:
   - **Banner**: 728x90 (Leaderboard)
   - **Display**: 300x250 (Medium Rectangle)
   - **Sidebar**: 160x600 (Wide Skyscraper)
4. For each ad unit, copy the `data-ad-slot` ID

### Step 3: Update index.html
Replace the placeholder values in `index.html`:

```html
<!-- Find these lines and replace with your actual values -->
data-ad-client="ca-pub-XXXXXXXXXXXXXXXX"  <!-- Your Publisher ID -->
data-ad-slot="XXXXXXXXXX"                  <!-- Your Ad Slot ID -->
```

**Three locations to update:**
1. Top banner ad (around line 40)
2. Game over display ad (around line 120)
3. Sidebar ad (around line 160)

### Step 4: Add AdSense Script
Add this script to the `<head>` section of index.html:

```html
<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-XXXXXXXXXXXXXXXX"
     crossorigin="anonymous"></script>
```

Replace `ca-pub-XXXXXXXXXXXXXXXX` with your actual Publisher ID.

### Step 5: Test Your Ads
1. Deploy your game to a live server (AdSense doesn't work on localhost)
2. Visit your game URL
3. Ads may show as blank initially - this is normal
4. It can take 24-48 hours for ads to start showing consistently

## Important Notes

### AdSense Policies
- **No clicking your own ads** - This will get your account banned
- **No encouraging clicks** - Don't add text like "Click here" near ads
- **Content guidelines** - Ensure your game follows AdSense content policies
- **Traffic requirements** - You need legitimate traffic for ads to show

### Testing
- Use AdSense's test mode during development
- Ads may not show immediately after setup
- Check AdSense dashboard for any policy violations

### Responsive Design
The current implementation includes:
- Mobile-friendly ad placements
- Sidebar ad hidden on small screens
- Responsive ad units that adapt to screen size

### Performance
- Ads are loaded asynchronously to not block game loading
- Ad scripts are optimized for minimal performance impact

## Troubleshooting

### Ads Not Showing?
1. Check that your AdSense account is approved
2. Verify Publisher ID and Ad Slot IDs are correct
3. Ensure site is deployed (not localhost)
4. Wait 24-48 hours for ads to populate
5. Check browser console for errors

### Account Issues?
1. Review AdSense policy center for violations
2. Ensure your site has sufficient content
3. Check that your site is accessible to Google crawlers
4. Verify payment information is set up

## Alternative: Auto Ads

Instead of manual ad placement, you can use Auto Ads:

1. In AdSense, go to "Ads" → "By site"
2. Add your site and enable Auto ads
3. Add this single script to your `<head>`:

```html
<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-XXXXXXXXXXXXXXXX"
     crossorigin="anonymous"></script>
```

Auto ads will automatically place ads throughout your game, but manual placement gives you more control.

## Revenue Optimization Tips

1. **Traffic Quality** - Focus on getting real, engaged users
2. **Ad Placement** - Game over screen has highest engagement
3. **User Experience** - Don't overwhelm users with too many ads
4. **Mobile Optimization** - Most gaming traffic is mobile
5. **Content Updates** - Regular updates keep users coming back

## Support

For AdSense-specific issues:
- Visit: https://support.google.com/adsense
- Check: AdSense Help Community
- Review: AdSense Program Policies

For game-specific issues:
- Check the game console for JavaScript errors
- Verify all game files are properly deployed
- Test on multiple browsers and devices
