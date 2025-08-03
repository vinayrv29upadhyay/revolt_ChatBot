# 🚀 Quick Setup Guide

## ⚡ Get Started in 5 Minutes

### 1. Install Dependencies
```bash
npm install
```

### 2. Get Your API Key
1. Go to [Google AI Studio](https://aistudio.google.com)
2. Create a free account
3. Generate an API key
4. Copy the key

### 3. Create Environment File
```bash
cp env.example .env
```

Edit `.env` and add your API key:
```env
GEMINI_API_KEY=your_api_key_here
PORT=3000
NODE_ENV=development
CORS_ORIGIN=http://localhost:3000
```

### 4. Start the Application
```bash
# For development (uses gemini-2.0-flash-live-001)
npm run dev

# For production (uses gemini-2.5-flash-preview-native-audio-dialog)
npm run prod
```

### 5. Open in Browser
```
http://localhost:3000
```

## 🎯 Test the Features

1. **Voice Chat**: Click "Start Voice Chat" and speak
2. **Text Input**: Type messages in the text field
3. **Interruption**: Click "Interrupt" while AI is responding
4. **Multi-language**: Try asking questions in different languages

## 🔧 Troubleshooting

**If you get API errors:**
- Check your API key is correct
- Ensure you have sufficient quota
- Try the development model first

**If microphone doesn't work:**
- Allow browser permissions
- Check microphone is connected
- Try refreshing the page

**If connection fails:**
- Check server is running
- Verify port 3000 is available
- Check firewall settings

## 📱 Features to Test

- ✅ Real-time voice communication
- ✅ Interruption handling
- ✅ Low latency responses
- ✅ Multi-language support
- ✅ Clean, modern UI
- ✅ Text input alternative
- ✅ Server-to-server architecture

## 🎬 Ready for Demo

Once everything works:
1. Test all features thoroughly
2. Record your demo video
3. Upload to Google Drive
4. Submit with GitHub repository link

## 🚗 Sample Questions

- "What electric vehicles does Revolt Motors offer?"
- "Tell me about the charging infrastructure"
- "What are the benefits of electric vehicles?"
- "How does Revolt Motors compare to other EV companies?"

---

**Need help?** Check the main README.md for detailed documentation. 