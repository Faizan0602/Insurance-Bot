// ===== ELEMENT REFERENCES =====
const startCallBtn = document.getElementById('startCallBtn');
const micBtn = document.getElementById('micBtn');
const endCallBtn = document.getElementById('endCallBtn');
const chatWindow = document.getElementById('chatWindow');
const statusIndicator = document.getElementById('statusIndicator');
const statusText = statusIndicator.querySelector('.status-text');

// ===== GLOBAL VARIABLES =====
let isCallActive = false;
let isListening = false;
let recognition = null;
let speechSynthesis = window.speechSynthesis;
let currentConversationState = 'initial'; // Track conversation flow

// Policy holder data (this would normally come from a database)
const policyData = {
    policy_holder_name: "Rajesh Kumar",
    policy_number: "VE2024001234",
    policy_start_date: "15th March 2020",
    total_premium_paid: "400000",
    outstanding_amount: "100000",
    premium_due_date: "25th September 2024",
    product_name: "Term Plus",
    sum_assured: "1000000",
    fund_value: "553089"
};

// ===== SPEECH RECOGNITION SETUP =====
function initializeSpeechRecognition() {
    // Check if browser supports Speech Recognition
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        recognition = new SpeechRecognition();
        
        // Configure speech recognition
        recognition.continuous = false;
        recognition.interimResults = false;
        recognition.lang = 'en-US';
        recognition.maxAlternatives = 1;

        // Handle speech recognition results
        recognition.onresult = function(event) {
            const transcript = event.results[0][0].transcript;
            console.log('User said:', transcript);
            
            // Add user message to chat
            addMessageToChat(transcript, 'User');
            
            // Send to AI and get response
            sendMessageToAI(transcript);
        };

        // Handle speech recognition errors
        recognition.onerror = function(event) {
            console.error('Speech recognition error:', event.error);
            updateStatus('Speech recognition error. Please try again.');
            stopListening();
        };

        // Handle speech recognition end
        recognition.onend = function() {
            stopListening();
        };

        return true;
    } else {
        console.error('Speech Recognition not supported in this browser');
        updateStatus('Speech recognition not supported in your browser');
        return false;
    }
}

// ===== SPEECH SYNTHESIS FUNCTIONS =====
function speakText(text) {
    // Cancel any ongoing speech
    speechSynthesis.cancel();
    
    const utterance = new SpeechSynthesisUtterance(text);
    
    // Configure voice settings
    utterance.rate = 0.9;
    utterance.pitch = 1;
    utterance.volume = 1;
    
    // Try to use a female voice for Veena
    const voices = speechSynthesis.getVoices();
    const femaleVoice = voices.find(voice => 
        voice.name.includes('Female') || 
        voice.name.includes('Zira') || 
        voice.name.includes('Hazel') ||
        voice.gender === 'female'
    );
    if (femaleVoice) {
        utterance.voice = femaleVoice;
    }
    
    // Handle speech events
    utterance.onstart = function() {
        updateStatus('Veena is speaking...');
    };
    
    utterance.onend = function() {
        updateStatus('Listening for your response...');
        // Automatically start listening after Veena speaks
        if (isCallActive) {
            setTimeout(() => {
                startListening();
            }, 500);
        }
    };
    
    utterance.onerror = function(event) {
        console.error('Speech synthesis error:', event.error);
        updateStatus('Speech error occurred');
    };
    
    speechSynthesis.speak(utterance);
}

// ===== LISTENING FUNCTIONS =====
function startListening() {
    if (!recognition || !isCallActive) return;
    
    isListening = true;
    micBtn.classList.add('listening');
    micBtn.innerHTML = '<span class="btn-icon">🔴</span>Listening...';
    updateStatus('Listening... Please speak now');
    statusIndicator.className = 'status-indicator listening';
    
    try {
        recognition.start();
    } catch (error) {
        console.error('Error starting recognition:', error);
        stopListening();
    }
}

function stopListening() {
    if (!recognition) return;
    
    isListening = false;
    micBtn.classList.remove('listening');
    micBtn.innerHTML = '<span class="btn-icon">🎤</span>Speak';
    updateStatus('Call in progress - Click Speak when ready');
    statusIndicator.className = 'status-indicator calling';
    
    try {
        recognition.stop();
    } catch (error) {
        console.error('Error stopping recognition:', error);
    }
}

// ===== API COMMUNICATION =====
async function sendMessageToAI(userMessage) {
    try {
        updateStatus('Veena is thinking...');
        
        // TODO: Replace with actual Warp AI API endpoint
        // const response = await fetch('/api/chat', {
        //     method: 'POST',
        //     headers: {
        //         'Content-Type': 'application/json',
        //     },
        //     body: JSON.stringify({
        //         message: userMessage,
        //         conversationState: currentConversationState,
        //         policyData: policyData
        //     })
        // });
        // const data = await response.json();
        // const aiResponse = data.response;
        
        // Simulate AI response for now
        const aiResponse = await simulateAIResponse(userMessage);
        
        // Add AI response to chat
        addMessageToChat(aiResponse, 'Veena');
        
        // Speak the response
        speakText(aiResponse);
        
    } catch (error) {
        console.error('Error communicating with AI:', error);
        const errorResponse = "I apologize, I'm having technical difficulties. Please try again.";
        addMessageToChat(errorResponse, 'Veena');
        speakText(errorResponse);
    }
}

// ===== SIMULATE AI RESPONSE (temporary) =====
async function simulateAIResponse(userMessage) {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const message = userMessage.toLowerCase();
    
    // Simple conversation logic based on the calling script
    if (message.includes('yes') && currentConversationState === 'initial') {
        currentConversationState = 'policy_confirmation';
        return `My name is Veena and I am an Executive calling on behalf of ValuEnable Life Insurance Co. Ltd, this is a service call with regards to your life insurance policy. Is this the right time to speak to you regarding the renewal of your policy?`;
    }
    
    if (message.includes('yes') && currentConversationState === 'policy_confirmation') {
        currentConversationState = 'discussing_premium';
        return `Let me start by confirming your policy details. Your policy is ValuEnable Life ${policyData.product_name} insurance policy number is ${policyData.policy_number}, started on ${policyData.policy_start_date}, and you've paid ${policyData.total_premium_paid} so far. The premium of ${policyData.outstanding_amount} due on ${policyData.premium_due_date} is still pending, and your policy is currently in "Discontinuance" status, with no life insurance cover. Could you please let me know why you haven't been able to pay the premium?`;
    }
    
    if (message.includes('busy') || message.includes('not now') || message.includes('later')) {
        currentConversationState = 'callback';
        return "It will take just 2 minutes of your time. Can we discuss it right now or should I reschedule your call at a better time?";
    }
    
    if (message.includes('financial') || message.includes('money') || message.includes('afford')) {
        return "I understand your concern. To achieve your financial goals, staying invested is key. You can pay via credit card, EMI, or change your payment mode to monthly. Can you arrange the premium to continue benefits?";
    }
    
    if (message.includes('market') || message.includes('high') || message.includes('fall')) {
        return "Specific due dates by which premium needs to be paid, and as you wait, your life insurance worth Rs. 10,00,000 has been reduced to NIL. You can choose to invest your monies in any of our debt oriented funds which have lower investment risk.";
    }
    
    // Default responses
    const responses = [
        "I would like to inform you that the due date for renewal premium payment for your policy was on 25th September 2024, the grace period for your policy is over due to non-payment of the regular premium and you are losing the benefit of your plan.",
        "Sir, you will get maximum Allocation in the Invested Fund which will boost up your investment. Allocation in renewal premiums is much higher than the initial premium.",
        "For any further assistance with your policy, feel free to call our helpline at 1800 209 7272. Thank you for your valuable time."
    ];
    
    return responses[Math.floor(Math.random() * responses.length)];
}

// ===== MESSAGE DISPLAY FUNCTIONS =====
function addMessageToChat(messageText, sender) {
    // Remove welcome message if it exists
    const welcomeMessage = chatWindow.querySelector('.welcome-message');
    if (welcomeMessage) {
        welcomeMessage.remove();
    }
    
    // Create message element
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${sender.toLowerCase()}`;
    
    // Add sender label
    const senderLabel = document.createElement('div');
    senderLabel.className = 'message-sender';
    senderLabel.textContent = sender;
    
    // Add message text
    const messageContent = document.createElement('div');
    messageContent.textContent = messageText;
    
    // Append elements
    messageDiv.appendChild(senderLabel);
    messageDiv.appendChild(messageContent);
    chatWindow.appendChild(messageDiv);
    
    // Scroll to bottom
    chatWindow.scrollTop = chatWindow.scrollHeight;
}

function updateStatus(message) {
    statusText.textContent = message;
}

// ===== CALL MANAGEMENT FUNCTIONS =====
function startCall() {
    isCallActive = true;
    currentConversationState = 'initial';
    
    // Update UI
    startCallBtn.style.display = 'none';
    micBtn.style.display = 'inline-flex';
    endCallBtn.style.display = 'inline-flex';
    
    updateStatus('Call started - Veena is speaking...');
    statusIndicator.className = 'status-indicator calling';
    
    // Start conversation with Veena's opening
    const openingMessage = `Hello and very Good Morning Sir, May I speak with ${policyData.policy_holder_name}?`;
    addMessageToChat(openingMessage, 'Veena');
    speakText(openingMessage);
}

function endCall() {
    isCallActive = false;
    
    // Stop any ongoing speech or recognition
    speechSynthesis.cancel();
    if (recognition && isListening) {
        recognition.stop();
    }
    
    // Add closing message
    addMessageToChat("Thank you for your time. The call has ended.", 'Veena');
    
    // Reset UI after a short delay
    setTimeout(() => {
        location.reload();
    }, 2000);
}

// ===== EVENT LISTENERS =====
startCallBtn.addEventListener('click', startCall);

micBtn.addEventListener('click', function() {
    if (isListening) {
        stopListening();
    } else {
        startListening();
    }
});

endCallBtn.addEventListener('click', endCall);

// ===== INITIALIZATION =====
document.addEventListener('DOMContentLoaded', function() {
    console.log('ValuEnable Insurance Bot initialized');
    
    // Initialize speech recognition
    if (!initializeSpeechRecognition()) {
        // If speech recognition is not supported, show an error
        updateStatus('Speech recognition not supported in this browser');
        micBtn.disabled = true;
        micBtn.style.opacity = '0.5';
    }
    
    // Load voices for speech synthesis
    speechSynthesis.onvoiceschanged = function() {
        console.log('Voices loaded:', speechSynthesis.getVoices().length);
    };
    
    updateStatus('Ready to start call');
});

// ===== ERROR HANDLING =====
window.addEventListener('error', function(event) {
    console.error('Global error:', event.error);
    updateStatus('An error occurred. Please refresh the page.');
});

// Handle page unload
window.addEventListener('beforeunload', function(event) {
    if (isCallActive) {
        speechSynthesis.cancel();
        if (recognition && isListening) {
            recognition.stop();
        }
    }
});
