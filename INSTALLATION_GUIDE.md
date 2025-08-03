# 🚀 Complete Installation Guide

## 📋 Prerequisites

Before installing, ensure you have:

- **Node.js** (v16 or higher) - [Download here](https://nodejs.org/)
- **npm** (comes with Node.js)
- **Google Gemini API key** - [Get here](https://aistudio.google.com/)
- **Modern browser** (Chrome, Edge, Safari) with Web Speech API support

## 🔧 Step-by-Step Installation

### 1. Clone or Download the Project
```bash
# If using git
git clone <repository-url>
cd revolt-motors-voice-chatbot

# Or download and extract the ZIP file
# Then navigate to the project folder
```

### 2. Install All Required Dependencies

Run this command in the project directory:
```bash
npm install
```

**This will install the following packages:**

#### Core Dependencies:
- `express` (^4.18.2) - Web server framework
- `cors` (^2.8.5) - Cross-origin resource sharing
- `dotenv` (^16.3.1) - Environment variable management
- `@google/generative-ai` (^0.2.1) - Google Gemini AI API
- `socket.io` (^4.7.4) - Real-time bidirectional communication
- `multer` (^1.4.5-lts.1) - File upload handling
- `fs-extra` (^11.1.1) - Enhanced file system operations

#### Development Dependencies:
- `nodemon` (^3.0.2) - Development server with auto-restart

### 3. Environment Setup

#### Create Environment File:
```bash
cp env.example .env
```

#### Edit the .env file:
```env
# Gemini API Configuration
GEMINI_API_KEY=your_gemini_api_key_here

# Server Configuration
PORT=3000
NODE_ENV=development

# CORS Configuration
CORS_ORIGIN=http://localhost:3000
```

#### Get Your Gemini API Key:
1. Go to [Google AI Studio](https://aistudio.google.com/)
2. Sign in with your Google account
3. Click "Get API key"
4. Copy the generated key
5. Paste it in your `.env` file

### 4. Verify Installation

Check if all dependencies are installed correctly:
```bash
npm list --depth=0
```

You should see all the packages listed above.

### 5. Start the Application

#### Development Mode (Recommended for testing):
```bash
npm run dev
```

#### Production Mode:
```bash
npm run prod
```

#### Standard Mode:
```bash
npm start
```

### 6. Access the Application

Open your browser and go to:
```
http://localhost:3000
```

## 🧪 Testing the Installation

### 1. Check Server Status
Visit: `http://localhost:3000/health`
Should show: `{"status":"OK","message":"Revolt Motors Voice Chatbot is running"}`

### 2. Test Voice Features
1. Click "Start Voice Chat"
2. Allow microphone permissions
3. Speak a question about Revolt Motors
4. Verify speech is converted to text
5. Check AI response

### 3. Test Text Input
1. Type a message in the text box
2. Press Enter or click Send
3. Verify AI responds

## 🐛 Troubleshooting Installation

### Common Issues:

**"Module not found" errors:**
```bash
# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

**Port already in use:**
```bash
# Change port in .env file
PORT=3001
```

**API key errors:**
- Verify your Gemini API key is correct
- Check if you have sufficient quota
- Test the API key separately

**Microphone not working:**
- Check browser permissions
- Try a different browser
- Ensure microphone is connected and working

**Speech recognition not working:**
- Use Chrome, Edge, or Safari
- Check browser console for errors
- Ensure HTTPS in production

## 📦 Package.json Details

Your `package.json` should look like this:

```json
{
  "name": "revolt-motors-voice-chatbot",
  "version": "1.0.0",
  "description": "Real-time conversational voice interface using Gemini Live API for Revolt Motors",
  "main": "server.js",
  "scripts": {
    "start": "node server.js",
    "dev": "nodemon server.js",
    "prod": "node server-production.js"
  },
  "dependencies": {
    "express": "^4.18.2",
    "cors": "^2.8.5",
    "dotenv": "^16.3.1",
    "@google/generative-ai": "^0.2.1",
    "socket.io": "^4.7.4",
    "multer": "^1.4.5-lts.1",
    "fs-extra": "^11.1.1"
  },
  "devDependencies": {
    "nodemon": "^3.0.2"
  }
}
```

## 🚀 Quick Commands Reference

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Start production server
npm run prod

# Check server health
curl http://localhost:3000/health

# View logs
npm run dev  # Shows real-time logs
```

## ✅ Installation Checklist

- [ ] Node.js installed (v16+)
- [ ] Project folder created
- [ ] Dependencies installed (`npm install`)
- [ ] Environment file created (`.env`)
- [ ] Gemini API key added to `.env`
- [ ] Server starts without errors
- [ ] Application accessible at `http://localhost:3000`
- [ ] Voice chat works (microphone permissions)
- [ ] Text input works
- [ ] AI responds to questions

## 🎯 Next Steps

After successful installation:

1. **Test all features** (voice, text, interruption)
2. **Record demo video** (30-60 seconds)
3. **Prepare for submission**
4. **Document any issues** for future reference

## 📞 Support

If you encounter issues:

1. Check the troubleshooting section above
2. Verify all prerequisites are met
3. Check browser console for errors
4. Ensure all dependencies are installed
5. Verify API key is working

---

**Note**: This installation guide covers all required modules and dependencies for the Revolt Motors Voice Chatbot. Follow each step carefully to ensure proper setup. 