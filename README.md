# Revolt Motors Voice Chatbot

A real-time, conversational voice interface using the Gemini Live API that replicates the functionality of the existing Revolt Motors chatbot.

## 🚗 Features

- **Real-time Voice Communication**: Speak naturally with the AI assistant using Web Speech API
- **Speech-to-Text**: Automatic conversion of speech to text in the browser
- **Interruption Support**: Interrupt the AI while it's speaking
- **Low Latency**: 1-2 second response time
- **Multi-language Support**: Works with English, Hindi, Spanish, French
- **Text Input**: Type messages as an alternative to voice
- **Modern UI**: Clean, responsive design with status indicators
- **Server-to-Server Architecture**: Secure communication with Gemini API
- **Auto-restart Speech Recognition**: Continuous listening with smart restart logic

## Technology Stack

- **Backend**: Node.js/Express
- **Real-time Communication**: Socket.IO
- **AI API**: Google Gemini Live API (`gemini-1.5-flash`)
- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **Speech Recognition**: Web Speech API (browser-native)
- **Audio Processing**: Web Audio API, MediaRecorder API

## Prerequisites

- **Node.js** (v16 or higher)
- **npm** or yarn
- **Google Gemini API key**
- **Modern browser** with Web Speech API support (Chrome, Edge, Safari)

## Installation & Setup

### 1. Clone the Repository
```bash
git clone <repository-url>
cd revolt-motors-voice-chatbot
```

### 2. Install Dependencies
```bash
npm install
```

**Required Dependencies:**
- `express` - Web server framework
- `cors` - Cross-origin resource sharing
- `dotenv` - Environment variable management
- `@google/generative-ai` - Google Gemini AI API
- `socket.io` - Real-time bidirectional communication
- `multer` - File upload handling
- `fs-extra` - Enhanced file system operations
- `nodemon` - Development server with auto-restart

### 3. Environment Configuration
Create a `.env` file in the root directory:
```bash
cp env.example .env
```

Edit the `.env` file and add your Gemini API key:
```env
# Gemini API Configuration
GEMINI_API_KEY=your_gemini_api_key_here

# Server Configuration
PORT=3000
NODE_ENV=development

# CORS Configuration
CORS_ORIGIN=http://localhost:3000
```

### 4. Get Gemini API Key
1. Visit [Google AI Studio](https://aistudio.google.com)
2. Create a free account
3. Generate an API key
4. Add the key to your `.env` file

### 5. Start the Application

**Development Mode:**
```bash
npm run dev
```

**Production Mode:**
```bash
npm run prod
```

**Standard Mode:**
```bash
npm start
```

### 6. Access the Application
Open your browser and navigate to:
```
http://localhost:3000
```

## Usage Guide

### Starting a Voice Conversation
1. Click "Start Voice Chat" button
2. Allow microphone permissions when prompted
3. Speak your question or message clearly
4. The speech will be converted to text automatically
5. Click "Stop Voice Chat" when finished

### Voice Features
- **Real Speech Recognition**: Uses browser's Web Speech API
- **Multi-language**: Supports English, Hindi, Spanish, French
- **Auto-restart**: Speech recognition restarts automatically
- **Interruption**: Click "Interrupt" to stop AI mid-response
- **Status Indicators**: Visual feedback for all states

### Text Input
- Type your message in the text input field
- Press Enter or click the send button
- Works alongside voice input

### Status Indicators
- **🟢 Green**: Ready/Connected
- **🔴 Red**: Recording/Listening
- **🟡 Orange**: Processing/Thinking
- **⚫ Gray**: Error/Disconnected

##  Configuration

### API Models
The application uses different Gemini models:

- **Development**: `gemini-1.5-flash` (current)
- **Production**: `gemini-1.5-flash` (updated for availability)

### System Instructions
The AI is configured with specific instructions to focus on Revolt Motors topics:
- Electric vehicles and sustainable mobility
- Revolt Motors products (RV300, RV400, RV1)
- Company information and services
- EV-related discussions and features

## Project Structure

```
revolt-motors-voice-chatbot/
├── public/
│   ├── index.html          # Main application page
│   ├── styles.css          # Application styles
│   └── script.js           # Frontend JavaScript with Web Speech API
├── server.js               # Express server with Socket.IO (development)
├── server-production.js    # Production server configuration
├── package.json            # Dependencies and scripts
├── env.example            # Environment variables template
├── .env                   # Environment variables (create this)
├── VOICE_SETUP.md         # Voice processing documentation
├── QUICK_SETUP.md         # Quick setup guide
├── demo-script.md         # Demo video script
├── .gitignore             # Git ignore rules
└── README.md              # This file
```

##  Security Considerations

- API keys are stored in environment variables
- CORS is configured for security
- Server-to-server architecture prevents client-side API exposure
- No audio data stored on server (processed in browser)

##  Testing

### Manual Testing
1. **Voice Recording**: Test microphone access and speech recognition
2. **Interruption**: Verify interruption handling works
3. **Response Latency**: Check 1-2 second response times
4. **Multi-language**: Test with different languages
5. **Text Input**: Verify text input functionality
6. **Stop Function**: Test "Stop Voice Chat" button

### Performance Testing
- Monitor response times
- Check memory usage
- Verify audio quality
- Test concurrent users

## 🐛 Troubleshooting

### Common Issues

**Microphone Access Denied**
- Check browser permissions
- Ensure HTTPS in production
- Try refreshing the page
- Check microphone hardware

**Speech Recognition Not Working**
- Use Chrome, Edge, or Safari
- Check browser console for errors
- Ensure microphone permissions
- Try speaking more clearly

**API Key Errors**
- Verify API key in `.env` file
- Check API key permissions
- Ensure sufficient quota
- Test API key separately

**Connection Issues**
- Check server is running
- Verify port configuration
- Check firewall settings
- Restart the server

**Voice Recognition Issues**
- Speak clearly and slowly
- Reduce background noise
- Check microphone quality
- Try different browsers

##  Performance Metrics

- **Response Time**: 1-2 seconds
- **Speech Recognition**: Real-time browser processing
- **Concurrent Users**: Scalable with Socket.IO
- **Memory Usage**: Optimized for real-time processing
- **Audio Quality**: Web Speech API native quality

##  Deployment

### Local Development
```bash
npm run dev
```

### Production Deployment
1. Set `NODE_ENV=production`
2. Use `npm run prod` for production server
3. Configure proper CORS settings
4. Set up HTTPS for microphone access
5. Deploy to your preferred hosting platform

### Environment Variables for Production
```env
NODE_ENV=production
GEMINI_API_KEY=your_production_api_key
PORT=3000
CORS_ORIGIN=https://yourdomain.com
```

## API Documentation

### Socket.IO Events

**Client to Server:**
- `start_conversation`: Initialize new conversation
- `send_audio`: Send audio data (base64) - legacy support
- `send_text`: Send text message (primary method)
- `interrupt`: Interrupt current response

**Server to Client:**
- `conversation_started`: Confirmation of conversation start
- `ai_response`: AI response with text
- `interruption_acknowledged`: Confirmation of interruption
- `error`: Error messages

### REST Endpoints

- `GET /`: Main application page
- `GET /health`: Health check endpoint

##  Demo Video Script

### 30-60 Second Demo Flow:
1. **Introduction**: "This is the Revolt Motors Voice Chatbot"
2. **Start Voice Chat**: Click "Start Voice Chat" button
3. **Voice Input**: Speak "Tell me about Revolt Motors electric vehicles"
4. **Show Recognition**: Display speech converted to text
5. **AI Response**: Show AI responding about Revolt Motors
6. **Interruption**: Click "Interrupt" button
7. **New Input**: Speak another question
8. **Stop**: Click "Stop Voice Chat"

##  Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

##  License

This project is licensed under the MIT License.

##  Acknowledgments

- Google Gemini Live API for AI capabilities
- Socket.IO for real-time communication
- Web Speech API for browser-native speech recognition
- Font Awesome for icons
- Inter font family for typography

## 📞 Support

For issues and questions:
1. Check the troubleshooting section
2. Review the documentation
3. Check browser console for errors
4. Verify all dependencies are installed

---

**Note**: This application is designed to replicate the functionality of the Revolt Motors chatbot. Ensure you have proper permissions and comply with all relevant terms of service when using the Gemini API.

## 🚀 Quick Start Commands

```bash
# Install dependencies
npm install

# Set up environment
cp env.example .env
# Edit .env with your Gemini API key

# Start development server
npm run dev

# Start production server
npm run prod

# Access application
# Open http://localhost:3000
``` 