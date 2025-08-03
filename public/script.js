class RevoltMotorsVoiceChat {
    constructor() {
        this.socket = io();
        this.mediaRecorder = null;
        this.audioChunks = [];
        this.isRecording = false;
        this.isConnected = false;
        this.recognition = null;
        
        this.initializeElements();
        this.initializeSocketEvents();
        this.initializeEventListeners();
        this.initializeSpeechRecognition();
    }

    initializeElements() {
        this.startBtn = document.getElementById('startBtn');
        this.stopBtn = document.getElementById('stopBtn');
        this.interruptBtn = document.getElementById('interruptBtn');
        this.textInput = document.getElementById('textInput');
        this.sendBtn = document.getElementById('sendBtn');
        this.chatMessages = document.getElementById('chatMessages');
        this.statusDot = document.getElementById('statusDot');
        this.statusText = document.getElementById('statusText');
    }

    initializeSocketEvents() {
        this.socket.on('connect', () => {
            this.isConnected = true;
            this.updateStatus('Connected', 'ready');
            console.log('Connected to server');
        });

        this.socket.on('disconnect', () => {
            this.isConnected = false;
            this.updateStatus('Disconnected', 'error');
            console.log('Disconnected from server');
        });

        this.socket.on('conversation_started', (data) => {
            this.addMessage('ai', data.message);
            this.enableTextInput();
        });

        this.socket.on('ai_response', (data) => {
            this.addMessage('ai', data.text);
            this.updateStatus('Ready', 'ready');
        });

        this.socket.on('interruption_acknowledged', (data) => {
            this.addMessage('ai', data.message);
            this.updateStatus('Listening', 'ready');
        });

        this.socket.on('error', (data) => {
            this.addMessage('ai', `Error: ${data.message}`);
            this.updateStatus('Error', 'error');
        });
    }

    initializeEventListeners() {
        this.startBtn.addEventListener('click', () => this.startConversation());
        this.stopBtn.addEventListener('click', () => this.stopRecording());
        this.interruptBtn.addEventListener('click', () => this.interrupt());
        this.sendBtn.addEventListener('click', () => this.sendTextMessage());
        
        this.textInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.sendTextMessage();
            }
        });
    }

    async startConversation() {
        if (!this.isConnected) {
            this.addMessage('ai', 'Please wait, connecting to server...');
            return;
        }

        try {
            this.socket.emit('start_conversation');
            this.startBtn.style.display = 'none';
            this.stopBtn.style.display = 'inline-flex';
            this.interruptBtn.style.display = 'inline-flex';
            this.updateStatus('Starting conversation...', 'thinking');
            
            // Start speech recognition
            if (this.recognition) {
                this.isRecording = true;
                this.recognition.start();
                this.updateStatus('Listening...', 'recording');
                console.log('Speech recognition started');
            } else {
                this.addMessage('ai', 'Speech recognition not available. Please use text input.');
            }
            
        } catch (error) {
            console.error('Error starting conversation:', error);
            this.addMessage('ai', 'Error: Could not access microphone. Please check permissions.');
        }
    }

    setupMediaRecorder(stream) {
        this.mediaRecorder = new MediaRecorder(stream, {
            mimeType: 'audio/webm;codecs=opus'
        });

        this.mediaRecorder.ondataavailable = (event) => {
            if (event.data.size > 0) {
                this.audioChunks.push(event.data);
            }
        };

        this.mediaRecorder.onstop = () => {
            console.log('MediaRecorder stopped - processing audio');
            this.processAudio();
        };

        this.mediaRecorder.onstart = () => {
            this.isRecording = true;
            this.updateStatus('Recording...', 'recording');
            console.log('MediaRecorder started - recording active');
        };

        this.mediaRecorder.onpause = () => {
            this.isRecording = false;
            this.updateStatus('Paused', 'ready');
        };

        this.mediaRecorder.onresume = () => {
            this.isRecording = true;
            this.updateStatus('Recording...', 'recording');
        };
    }

    startRecording() {
        console.log('Starting recording...');
        if (this.mediaRecorder && this.mediaRecorder.state === 'inactive') {
            this.audioChunks = [];
            this.mediaRecorder.start();
            console.log('Recording started successfully');
        } else {
            console.log('MediaRecorder not ready or already recording');
        }
    }

    stopRecording() {
        console.log('Stopping speech recognition...');
        if (this.recognition) {
            this.isRecording = false;
            this.recognition.stop();
            this.updateStatus('Ready', 'ready');
            console.log('Speech recognition stopped');
        } else {
            console.log('Speech recognition not active');
        }
        
        // Reset the interface
        this.startBtn.style.display = 'inline-flex';
        this.stopBtn.style.display = 'none';
        this.interruptBtn.style.display = 'none';
        this.updateStatus('Stopped', 'ready');
        
        // Add a message to confirm stopping
        this.addMessage('ai', 'Voice chat stopped. Click "Start Voice Chat" to begin again.');
        
        // Visual feedback
        this.stopBtn.style.background = '#10b981';
        setTimeout(() => {
            this.stopBtn.style.background = '';
        }, 200);
    }

    async processAudio() {
        console.log('Processing audio...', this.audioChunks.length, 'chunks');
        if (this.audioChunks.length === 0) {
            console.log('No audio chunks to process');
            return;
        }

        try {
            const audioBlob = new Blob(this.audioChunks, { type: 'audio/webm' });
            console.log('Audio blob created:', audioBlob.size, 'bytes');
            const reader = new FileReader();
            
            reader.onload = () => {
                const base64Audio = reader.result.split(',')[1];
                console.log('Sending audio to server...');
                this.socket.emit('send_audio', { audio: base64Audio });
                this.updateStatus('Processing...', 'thinking');
            };
            
            reader.readAsDataURL(audioBlob);
            
        } catch (error) {
            console.error('Error processing audio:', error);
            this.addMessage('ai', 'Error processing audio. Please try again.');
        }
    }

    sendTextMessage() {
        const text = this.textInput.value.trim();
        if (!text) return;

        this.addMessage('user', text);
        this.socket.emit('send_text', { text: text });
        this.textInput.value = '';
        this.updateStatus('Processing...', 'thinking');
    }

    interrupt() {
        this.socket.emit('interrupt');
        this.updateStatus('Interrupting...', 'thinking');
        
        // Stop current speech recognition if active
        if (this.recognition) {
            this.recognition.stop();
        }
        
        // Restart speech recognition after a short delay
        setTimeout(() => {
            if (this.recognition) {
                this.recognition.start();
                this.updateStatus('Listening...', 'recording');
                console.log('Speech recognition restarted after interruption');
            }
        }, 1000);
    }

    addMessage(sender, text) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${sender}`;
        
        const avatar = document.createElement('div');
        avatar.className = 'message-avatar';
        avatar.innerHTML = sender === 'user' ? '<i class="fas fa-user"></i>' : '<i class="fas fa-robot"></i>';
        
        const content = document.createElement('div');
        content.className = 'message-content';
        content.textContent = text;
        
        const time = document.createElement('div');
        time.className = 'message-time';
        time.textContent = new Date().toLocaleTimeString();
        
        content.appendChild(time);
        messageDiv.appendChild(avatar);
        messageDiv.appendChild(content);
        
        this.chatMessages.appendChild(messageDiv);
        this.chatMessages.scrollTop = this.chatMessages.scrollHeight;
    }

    enableTextInput() {
        this.textInput.disabled = false;
        this.sendBtn.disabled = false;
        this.textInput.placeholder = 'Type your message here...';
    }

    updateStatus(text, state) {
        this.statusText.textContent = text;
        this.statusDot.className = `status-dot ${state}`;
    }

    // Initialize Web Speech Recognition
    initializeSpeechRecognition() {
        if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
            const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
            this.recognition = new SpeechRecognition();
            
            this.recognition.continuous = false;
            this.recognition.interimResults = false;
            this.recognition.lang = 'en-US';
            
            this.recognition.onresult = (event) => {
                const transcript = event.results[0][0].transcript;
                console.log('Speech recognized:', transcript);
                this.processSpeechInput(transcript);
            };
            
            this.recognition.onerror = (event) => {
                console.error('Speech recognition error:', event.error);
                this.addMessage('ai', 'Sorry, I had trouble understanding. Please try again or use text input.');
                
                // Restart speech recognition on error
                setTimeout(() => {
                    if (this.recognition && this.isRecording) {
                        this.recognition.start();
                        console.log('Speech recognition restarted after error');
                    }
                }, 1000);
            };
            
            this.recognition.onend = () => {
                console.log('Speech recognition ended');
                // Auto-restart if still in recording mode and not manually stopped
                if (this.isRecording) {
                    setTimeout(() => {
                        if (this.recognition && this.isRecording) {
                            this.recognition.start();
                            this.updateStatus('Listening...', 'recording');
                            console.log('Speech recognition auto-restarted');
                        }
                    }, 500);
                }
            };
        } else {
            console.log('Speech recognition not supported in this browser');
        }
    }
    
    // Process speech input
    processSpeechInput(transcript) {
        if (transcript.trim()) {
            this.addMessage('user', transcript);
            this.socket.emit('send_text', { text: transcript });
            this.updateStatus('Processing...', 'thinking');
            
            // Restart speech recognition after processing
            setTimeout(() => {
                if (this.recognition && this.isRecording) {
                    this.recognition.start();
                    this.updateStatus('Listening...', 'recording');
                    console.log('Speech recognition restarted after processing');
                }
            }, 2000);
        }
    }
    
    // Auto-start recording when user starts speaking
    setupVoiceActivityDetection() {
        if (this.mediaRecorder) {
            // This is a simplified version - in a real implementation,
            // you'd use Web Audio API to detect voice activity
            this.mediaRecorder.addEventListener('start', () => {
                this.startRecording();
            });
        }
    }
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    const app = new RevoltMotorsVoiceChat();
    
    // Add some helpful tips
    setTimeout(() => {
        app.addMessage('ai', 'Tip: Click "Start Voice Chat" to begin, or type your message below.');
    }, 1000);
});

// Handle page visibility changes
document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        // Pause recording when tab is not active
        console.log('Page hidden - pausing recording');
    } else {
        // Resume when tab becomes active
        console.log('Page visible - resuming recording');
    }
}); 