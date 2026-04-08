# ValuEnable Insurance Bot 📞

A conversational AI application that simulates an insurance agent making premium reminder calls to policyholders. The bot uses speech recognition and text-to-speech technology to create natural voice interactions.

## 🎯 Purpose

This bot helps insurance companies automate premium reminder calls by:
- Conducting natural voice conversations with policyholders
- Following structured conversation flows for premium collection
- Providing policy information and addressing common concerns
- Offering flexible payment options and alternatives

## ✨ Features

### Core Functionality
- **🎤 Voice Recognition**: Converts user speech to text using Web Speech API
- **🔊 Text-to-Speech**: AI agent "Veena" speaks responses naturally
- **💬 Conversational AI**: Intelligent responses based on user input
- **📋 Policy Management**: Access to policyholder data and payment history
- **📱 Responsive Design**: Works on desktop and mobile devices

### Conversation Flow
1. **Initial Greeting**: Polite introduction and identity confirmation
2. **Policy Verification**: Confirms policy details and current status  
3. **Premium Discussion**: Addresses outstanding payments and due dates
4. **Problem Resolution**: Handles common objections and concerns
5. **Payment Options**: Offers multiple payment methods and scheduling

## 🛠️ Technology Stack

- **Frontend**: Pure HTML5, CSS3, JavaScript (ES6+)
- **Speech APIs**: Web Speech API (Speech Recognition & Speech Synthesis)
- **Styling**: CSS Grid/Flexbox with gradient designs
- **Browser Compatibility**: Chrome, Edge, Safari (with speech support)

## 📁 Project Structure

```
bot/
├── index.html          # Main application interface
├── script.js           # Core JavaScript functionality  
├── styles.css          # Styling and responsive design
├── README.md           # Project documentation
└── requirements.txt    # Browser requirements and setup
```

## 🚀 Getting Started

### Prerequisites
- Modern web browser with Speech API support (Chrome recommended)
- Microphone access for voice input
- Internet connection for initial setup

### Installation

1. **Clone or download** the project files to your local machine
2. **Navigate** to the project directory
3. **Open** `index.html` in a web browser
4. **Allow microphone permissions** when prompted

### Usage

1. **Start Call**: Click the "Start Call" button to begin
2. **Listen**: Veena will greet and introduce herself
3. **Respond**: Click "Speak" button and talk naturally
4. **Continue**: Follow the conversation flow
5. **End Call**: Click "End Call" when finished

## 💡 Sample Policy Data

The bot currently uses sample data for demonstration:

```javascript
- Policy Holder: Rajesh Kumar
- Policy Number: VE2024001234  
- Product: Term Plus
- Sum Assured: ₹10,00,000
- Outstanding Amount: ₹1,00,000
- Due Date: 25th September 2024
```

## 🔧 Configuration

### Speech Settings
- **Language**: English (US)
- **Voice**: Automatically selects female voice if available
- **Speech Rate**: 0.9x (slightly slower for clarity)
- **Recognition**: Continuous listening after responses

### Conversation States
The bot tracks conversation progress through these states:
- `initial` - Opening greeting
- `policy_confirmation` - Verifying policy details
- `discussing_premium` - Premium payment discussion
- `callback` - Scheduling callback if needed

## 🎨 Customization

### Styling
- Modify `styles.css` to change colors, fonts, and layout
- Update CSS variables for consistent theming
- Adjust responsive breakpoints for different devices

### Conversation Logic
- Edit `simulateAIResponse()` function in `script.js`
- Add new conversation states and responses
- Integrate with real AI APIs for advanced responses

### Policy Data
- Replace hardcoded data with database connections
- Add dynamic policy lookup by phone number
- Implement real-time payment status checking

## 🔌 API Integration

Currently using simulated responses. To integrate with real AI:

```javascript
// Replace in sendMessageToAI() function
const response = await fetch('/api/chat', {
    method: 'POST',
    headers: {
        'Content-Type': 'application/json',
    },
    body: JSON.stringify({
        message: userMessage,
        conversationState: currentConversationState,
        policyData: policyData
    })
});
```

## 🔍 Troubleshooting

### Common Issues

**Speech Recognition Not Working**
- Ensure browser supports Web Speech API
- Check microphone permissions
- Try using Chrome or Edge browsers

**No Voice Output**
- Check system volume settings
- Verify browser allows audio playback
- Test with different browsers

**Poor Recognition Accuracy**
- Speak clearly and at moderate pace
- Reduce background noise
- Use a quality microphone

## 🚀 Future Enhancements

### Planned Features
- [ ] **Multi-language Support**: Hindi, regional languages
- [ ] **CRM Integration**: Connect with existing customer databases  
- [ ] **Payment Processing**: Direct payment gateway integration
- [ ] **Call Analytics**: Track conversation success rates
- [ ] **Voice Authentication**: Verify caller identity by voice
- [ ] **Callback Scheduling**: Automated callback management
- [ ] **Sentiment Analysis**: Detect customer mood and adjust approach

### Technical Improvements
- [ ] **Real AI Backend**: Replace simulated responses with GPT/Claude
- [ ] **Database Integration**: Dynamic policy data fetching
- [ ] **Audio Recording**: Save conversations for quality assurance
- [ ] **WebRTC**: Enable actual phone call functionality
- [ ] **Performance Optimization**: Reduce loading times
- [ ] **Error Handling**: Comprehensive error recovery

## 📊 Performance Metrics

### Target KPIs
- **Call Completion Rate**: >85%
- **Premium Collection Rate**: >60%
- **Customer Satisfaction**: >4.0/5.0
- **Technical Success Rate**: >95%

## 🤝 Contributing

To contribute to this project:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📞 Support

For technical support or feature requests:
- **Helpline**: 1800 209 7272
- **Email**: support@valuenable.com
- **Documentation**: Check this README for common solutions

## 📄 License

This project is proprietary software developed for ValuEnable Life Insurance Co. Ltd.

## 🙏 Acknowledgments

- **Web Speech API** for voice recognition capabilities
- **Modern CSS** techniques for responsive design
- **Insurance Industry** best practices for conversation flows

---

**Last Updated**: January 2025  
**Version**: 1.0.0  
**Compatibility**: Chrome 88+, Edge 88+, Safari 14+
