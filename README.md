# 🌍 MoodTripAI

**MoodTripAI** is an intelligent travel planning application that uses AI to generate personalized trip plans based on your current mood. Whether you're feeling relaxed, adventurous, romantic, or ready to party, MoodTripAI suggests the perfect destination and creates a detailed itinerary tailored to your preferences.

![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)

## ✨ Features

- **🎭 Mood-Based Trip Planning**: Select from 5 different moods (Relaxed, Adventurous, Party, Focused, Romantic) to get personalized destination recommendations
- **🤖 AI-Powered Itineraries**: Uses OpenAI GPT-4 to generate comprehensive trip plans with:
  - Destination recommendations with coordinates
  - Weather information and tips
  - Curated activities list
  - Hotel recommendations (Budget, Mid-range, Luxury)
  - Budget estimates
  - Interactive maps
- **💾 Save & Share**: Save your favorite trip plans to Firebase and share them with friends
- **👤 User Authentication**: Secure login/registration with Firebase Authentication (Google Sign-In support)
- **📱 Cross-Platform**: Built with React Native and Expo for iOS, Android, and Web
- **🎨 Modern UI**: Beautiful, intuitive interface with smooth animations and gradients
- **🗺️ Interactive Maps**: View destination locations on interactive maps using React Native Maps

## 🛠️ Tech Stack

### Frontend
- **React Native** (0.81.5) - Cross-platform mobile framework
- **Expo** (~54.0.27) - Development platform and tooling
- **Expo Router** (~6.0.17) - File-based routing
- **Firebase** (^12.6.0) - Authentication and Firestore database
- **React Native Maps** (1.20.1) - Interactive maps
- **Lottie React Native** (^7.3.4) - Animations
- **Expo Linear Gradient** (~15.0.8) - Gradient components

### Backend
- **Node.js** - Runtime environment
- **Express.js** (^4.19.2) - Web framework
- **OpenAI API** - AI trip generation
- **CORS** (^2.8.5) - Cross-origin resource sharing
- **dotenv** (^16.4.5) - Environment variable management

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v18 or higher)
- **npm** or **yarn**
- **Expo CLI** (`npm install -g expo-cli`)
- **Firebase Account** - For authentication and database
- **OpenAI API Key** - For AI trip generation
- **iOS Simulator** (for Mac) or **Android Studio** (for Android development)

## 🚀 Installation

### 1. Clone the Repository

```bash
git clone https://github.com/sobs64/MoodTripAI.git
cd MoodTripAI
```

### 2. Install Frontend Dependencies

```bash
npm install
```

### 3. Install Backend Dependencies

```bash
cd backend
npm install
cd ..
```

## ⚙️ Configuration

### Firebase Setup

1. Create a Firebase project at [Firebase Console](https://console.firebase.google.com/)
2. Enable **Authentication** (Email/Password and Google Sign-In)
3. Create a **Firestore Database**
4. Update `firebase.js` with your Firebase configuration:

```javascript
const firebaseConfig = {
    apiKey: "YOUR_API_KEY",
    authDomain: "YOUR_AUTH_DOMAIN",
    projectId: "YOUR_PROJECT_ID",
    storageBucket: "YOUR_STORAGE_BUCKET",
    messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
    appId: "YOUR_APP_ID"
};
```

### Backend Configuration

1. Navigate to the `backend` directory
2. Create a `.env` file:

```bash
cd backend
touch .env
```

3. Add your OpenAI API key to `.env`:

```env
OPENAI_API_KEY=your_openai_api_key_here
```

4. Update the backend URL in `services/aiClient.js` with your computer's local IP address:

```javascript
const response = await fetch("http://YOUR_LOCAL_IP:5000/generate", {
  // Replace YOUR_LOCAL_IP with your computer's LAN IP address
  // Example: "http://192.168.0.105:5000/generate"
});
```

**To find your local IP:**
- **Windows**: Run `ipconfig` in Command Prompt and look for IPv4 Address
- **Mac/Linux**: Run `ifconfig` or `ip addr` and look for your local network IP

## 🏃 Running the Project

### Start the Backend Server

```bash
cd backend
npm start
# or
node server.js
```

The backend server will run on `http://localhost:5000`

### Start the Frontend

In the root directory:

```bash
npm start
```

This will open the Expo development server. You can then:
- Press `i` to open iOS simulator
- Press `a` to open Android emulator
- Press `w` to open in web browser
- Scan the QR code with Expo Go app on your physical device

## 📁 Project Structure

```
MoodTripAI/
├── app/                    # Expo Router app directory
│   ├── auth/              # Authentication screens
│   │   ├── login.js
│   │   └── register.js
│   ├── tabs/              # Main tab navigation
│   │   ├── Home.js        # Main trip planning screen
│   │   ├── Profile.js      # User profile
│   │   └── Saved.js       # Saved trips
│   ├── modal/             # Modal screens
│   │   ├── profile.js
│   │   └── settings.js
│   ├── public/            # Public pages
│   │   ├── about.js
│   │   └── terms.js
│   ├── shared/            # Shared trip view
│   ├── TripPlan.js        # Trip plan display screen
│   ├── index.js           # Splash/loading screen
│   └── _layout.js         # Root layout
├── backend/               # Express.js backend server
│   ├── server.js          # Main server file
│   ├── package.json
│   └── .env               # Environment variables (not in git)
├── components/            # Reusable components
│   ├── Card.js
│   ├── Divider.js
│   ├── MoodButton.js
│   └── TripCard.js
├── constants/             # App constants
│   └── moods.js          # Mood definitions
├── context/              # React Context providers
│   └── auth.js           # Authentication context
├── services/             # API services
│   ├── aiClient.js       # OpenAI API client
│   └── saveHistory.js    # Firestore save service
├── assets/               # Images, animations, etc.
├── firebase.js           # Firebase configuration
├── app.json              # Expo configuration
└── package.json          # Frontend dependencies
```

## 🎯 Usage

1. **Launch the App**: Start the app and you'll see a beautiful splash screen
2. **Sign In/Register**: Create an account or sign in with Google
3. **Select Your Mood**: Choose from 5 different moods on the home screen
4. **Set Preferences**: 
   - Select trip duration (2 days, 3 days, 5 days, 1 week)
   - Choose who's traveling (Solo, Couple, Friends, Family)
5. **Generate Trip Plan**: Tap "Generate Trip Plan" to get AI-powered recommendations
6. **View Details**: Explore the generated plan with:
   - Destination overview
   - Weather information
   - Activities list
   - Hotel recommendations
   - Budget estimates
   - Interactive map
7. **Save & Share**: Save your favorite plans and share them with others

## 🔒 Security Notes

- **Never commit API keys or secrets** to version control
- The `.env` file is already in `.gitignore`
- Firebase configuration in `firebase.js` is safe to commit (public config)
- Always use environment variables for sensitive data

## 🐛 Troubleshooting

### Backend Connection Issues
- Ensure the backend server is running on port 5000
- Check that your local IP address in `services/aiClient.js` is correct
- Verify your firewall allows connections on port 5000
- For physical devices, ensure your phone and computer are on the same network

### Firebase Authentication Issues
- Verify your Firebase configuration is correct
- Ensure Authentication is enabled in Firebase Console
- Check that Email/Password and Google Sign-In providers are enabled

### OpenAI API Errors
- Verify your API key is correct in `backend/.env`
- Check your OpenAI account has sufficient credits
- Ensure the API key has proper permissions

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request. For major changes, please open an issue first to discuss what you would like to change.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 👤 Author

**Sohan B**
- GitHub: [@sobs64](https://github.com/sobs64)

## 🙏 Acknowledgments

- OpenAI for the powerful GPT-4 API
- Expo team for the amazing development platform
- Firebase for authentication and database services
- React Native community for excellent libraries and support

## 📞 Support

If you encounter any issues or have questions, please open an issue on the [GitHub repository](https://github.com/sobs64/MoodTripAI/issues).

---

Made with ❤️ using React Native and AI
