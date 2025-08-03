const express = require('express');
const http = require('http');
const socketIo = require('socket.io');
const cors = require('cors');
const path = require('path');
const fs = require('fs');
require('dotenv').config();

const { GoogleGenerativeAI } = require('@google/generative-ai');
// Note: We'll use browser-based speech recognition instead of Google Cloud
// const speech = require('@google-cloud/speech');

const app = express();
const server = http.createServer(app);
const io = socketIo(server, {
  cors: {
    origin: process.env.CORS_ORIGIN || "http://localhost:3000",
    methods: ["GET", "POST"]
  }
});

// Initialize Gemini AI
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// Note: Using browser-based speech recognition instead of Google Cloud
// const speechClient = new speech.SpeechClient({
//   keyFilename: process.env.GOOGLE_APPLICATION_CREDENTIALS || 'google-credentials.json'
// });

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// System instructions for Revolt Motors focus
const SYSTEM_INSTRUCTIONS = `You are a helpful voice assistant for Revolt Motors, an electric vehicle company. 
Your role is to provide information about Revolt Motors' electric vehicles, services, and company information.
Only respond to questions related to Revolt Motors, electric vehicles, and related topics.
If asked about other topics, politely redirect the conversation back to Revolt Motors.
Be conversational, helpful, and knowledgeable about electric vehicles and Revolt Motors' products.
Keep responses concise and natural for voice interaction. Do not use placeholder text or brackets.

Key information about Revolt Motors:
- Revolt Motors is an Indian electric vehicle company
- They primarily manufacture electric motorcycles and scooters
- Popular models include RV300, RV400, and RV1
- They offer features like removable batteries and smart connectivity
- The company focuses on sustainable mobility solutions
- They have a network of dealerships across India

Always provide accurate, helpful information about Revolt Motors products and services.`;

// Store active conversations
const activeConversations = new Map();

// Function to convert audio to text using Google Speech-to-Text
async function convertAudioToText(audioBase64) {
  try {
    // Convert base64 to buffer
    const audioBuffer = Buffer.from(audioBase64, 'base64');
    
    // Configure the request
    const request = {
      audio: {
        content: audioBase64
      },
      config: {
        encoding: 'WEBM_OPUS',
        sampleRateHertz: 48000,
        languageCode: 'en-US',
        alternativeLanguageCodes: ['hi-IN', 'es-ES', 'fr-FR'],
        model: 'latest_long',
        useEnhanced: true,
      },
    };

    // Perform the transcription
    const [response] = await speechClient.recognize(request);
    const transcription = response.results
      .map(result => result.alternatives[0].transcript)
      .join('\n');

    console.log('Transcription:', transcription);
    return transcription;
  } catch (error) {
    console.error('Speech-to-Text error:', error);
    throw new Error('Failed to convert speech to text');
  }
}

// Socket.IO connection handling
io.on('connection', (socket) => {
  console.log('Client connected:', socket.id);

  socket.on('start_conversation', async (data) => {
    try {
             const model = genAI.getGenerativeModel({ 
         model: "gemini-1.5-flash" 
       });

      const chat = model.startChat({
        history: [
          {
            role: "user",
            parts: [{ text: SYSTEM_INSTRUCTIONS }]
          },
          {
            role: "model",
            parts: [{ text: "Hello! I'm your Revolt Motors assistant. I'm here to help you with information about our electric vehicles and services. How can I assist you today?" }]
          }
        ],
        generationConfig: {
          maxOutputTokens: 1000,
        },
      });

      activeConversations.set(socket.id, chat);
      
      socket.emit('conversation_started', {
        message: "Hello! I'm your Revolt Motors assistant. I'm here to help you with information about our electric vehicles and services. How can I assist you today?"
      });

    } catch (error) {
      console.error('Error starting conversation:', error);
      socket.emit('error', { message: 'Failed to start conversation' });
    }
  });

    socket.on('send_audio', async (data) => {
    try {
      const chat = activeConversations.get(socket.id);
      if (!chat) {
        socket.emit('error', { message: 'No active conversation' });
        return;
      }

      console.log('Voice input received (using browser speech recognition)');
      socket.emit('ai_response', {
        text: "Voice input received! The speech recognition is handled in the browser. Please speak clearly and the text will appear automatically.",
        audio: null
      });

    } catch (error) {
      console.error('Error processing audio:', error);
      socket.emit('error', { message: 'Failed to process audio. Please try again.' });
    }
  });

  socket.on('send_text', async (data) => {
    try {
      const chat = activeConversations.get(socket.id);
      if (!chat) {
        socket.emit('error', { message: 'No active conversation' });
        return;
      }

      const result = await chat.sendMessage(data.text);
      const response = await result.response;
      const text = response.text();

      socket.emit('ai_response', {
        text: text,
        audio: null
      });

    } catch (error) {
      console.error('Error processing text:', error);
      socket.emit('error', { message: 'Failed to process text' });
    }
  });

  socket.on('interrupt', () => {
    // Handle interruption - stop current response
    console.log('Interruption received from client');
    socket.emit('interruption_acknowledged', {
      message: 'Interruption received, listening for new input...'
    });
  });

  socket.on('disconnect', () => {
    console.log('Client disconnected:', socket.id);
    activeConversations.delete(socket.id);
  });
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'OK', message: 'Revolt Motors Voice Chatbot is running' });
});

// Serve the main page
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`Revolt Motors Voice Chatbot running on port ${PORT}`);
  console.log(`Open http://localhost:${PORT} to start chatting`);
}); 