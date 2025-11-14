# GrammarFix AI

A modern AI-powered grammar checking web application built with React and Firebase.

## Features

- **Guest Mode**: Use without signing up (2,000 letters per check limit)
- **Free Tier**: 2,000 letters per check, 50,000 letters per month
- **Pro Tier**: Unlimited usage ($5/month or $50/year)
- **Authentication**: Email/password and Google sign-in with profile icons
- **Modern UI**: Clean, brutalist-inspired design
- **AI Grammar Checking**: Powered by Google Gemini API with highlighted corrections

## Setup Instructions

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Set up Gemini API Key**
   - Get your API key from [Google AI Studio](https://makersuite.google.com/app/apikey)
   - Update the `.env` file with your API key:
     ```
     REACT_APP_GEMINI_API_KEY=your_actual_api_key_here
     ```

3. **Start Development Server**
   ```bash
   npm start
   ```

4. **Firebase Configuration**
   - The Firebase configuration is already set up in `src/firebase.js`
   - Make sure your Firebase project has:
     - Authentication enabled (Email/Password and Google providers)
     - Firestore database enabled
     - Web app configured with the provided credentials

## Project Structure

```
src/
├── components/
│   ├── Header.js          # Navigation header
│   ├── Login.js           # Login page
│   ├── Signup.js          # Registration page
│   ├── GrammarChecker.js  # Main grammar checking interface
│   └── Pricing.js         # Pricing plans page
├── contexts/
│   └── AuthContext.js     # Authentication context provider
├── firebase.js            # Firebase configuration
├── index.css              # Global styles
├── App.js                 # Main app component
└── index.js               # App entry point
```

## Usage

1. **Guest Mode**: Use the app without signing up (2000 letters per check limit)
2. **Sign Up/Login**: Create an account or sign in with Google for tracking and higher limits
3. **Check Grammar**: Paste text in the main textarea and click "Fix Grammar"
4. **View Corrections**: See corrected text highlighted in light green
5. **Monitor Usage**: Logged-in users can see their letter usage in the stats bar
6. **Upgrade**: Pro users get unlimited access

## User Limits

- **Guest Users**: 
  - Maximum 2,000 letters per grammar check
- **Free Users**: 
  - Maximum 2,000 letters per grammar check
  - Maximum 50,000 letters per month
- **Pro Users**: 
  - Unlimited letters per check
  - Unlimited monthly usage

## Tech Stack

- **Frontend**: React 18, React Router
- **AI**: Google Gemini API for grammar checking
- **Authentication**: Firebase Auth
- **Database**: Firestore
- **Styling**: Custom CSS with brutalist design
- **Icons**: Lucide React

## Development

To start the development server:
```bash
npm start
```

The app will be available at `http://localhost:3000`

## Next Steps

- Integrate real AI grammar checking API
- Implement payment processing for Pro plans
- Add more advanced grammar checking features
- Implement user dashboard and history
