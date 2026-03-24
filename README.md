# ⚡ RestauFlash - Cameroonian Restaurant Flash Deals 🇨🇲

RestauFlash is a cross-platform React Native (Expo) mobile application prototype designed to connect users with flash-discounted culinary deals from local Cameroonian restaurants to help reduce food waste and optimize sales!

## 📱 Features

1. **Randomized Deal Feeds:** The Home Tab actively maps out randomized localized flash deals from heavy-hitter dishes across the country (Ndolé in Douala, Eru in Bamenda, Koki in Yaoundé, and more!) featuring live countdown timers and simulated deal claims.
2. **Interactive Map View:** An aesthetic native stylized visual layout displaying geographical pings across major cities (Kribi, Buea, Maroua, etc.). Tapping a town reveals the respective localized restaurants offering active promos.
3. **Editable User Profile:** An engaging interactive form to rapidly update simulated backend preferences (such as Favorite Dish and Location) complete directly with live input handlers. 
4. **Offline Compatibility:** Designed from the ground up to render flawlessly utilizing React Native state and conditional local loops without requiring an active external network database hook.
5. **Cross-Platform Responsiveness:** Layout relies on `useWindowDimensions` to effortlessly stretch and clamp dynamic Flex Grids from small mobile phone sizes entirely up to ultra-wide Desktop Web Displays.

## 🚀 How to Run Locally

First, ensure you have Node.js and npm installed.

1. **Install dependencies:**
   \`\`\`bash
   npm install --legacy-peer-deps
   \`\`\`

2. **Start the Metro Bundler in LAN mode:**
   To cleanly bypass Expo's network validations offline, launch it with:
   \`\`\`bash
   EXPO_NO_DEPENDENCY_VALIDATION=1 npx expo start -c --lan --web
   \`\`\`
   *(Note: For Windows PowerShell, you may need to use `$env:EXPO_NO_DEPENDENCY_VALIDATION="1"; npx expo start -c --lan --web`)*

3. **View on Mobile:**
   - Install **Expo Go** from the iOS App Store or Google Play Store.
   - Scan the QR code appearing in your terminal.

4. **View on Computer (Web):**
   - Navigate to `http://localhost:8081` in your browser.

## 🛠️ Stack
- **React Native** & **Expo SDK 54**
- **React Navigation** (Bottom Tabs)

Created as an interactive demonstration prototype focusing on rapid regional scalability and responsive UI design!
