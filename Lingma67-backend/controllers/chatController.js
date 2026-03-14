const QwenService = require('../services/qwenService');

// Simple in-memory storage for chat history
let chatHistory = [
    {
      id: '1',
      text: '你好！我是通义千问，有什么我可以帮你的吗？',
      isUser: false,
      timestamp: new Date().toISOString()
    }
  ];
  
// Initialize Qwen service
const qwenService = new QwenService();

// Get chat history
const getChatHistory = (req, res) => {
  res.json(chatHistory);
};

// Post a new message
const postMessage = async (req, res) => {
  const { text } = req.body;
  
  if (!text || text.trim() === '') {
    return res.status(400).json({ error: 'Message text is required' });
  }
  
  // Create user message
  const userMessage = {
    id: Date.now().toString(),
    text: text,
    isUser: true,
    timestamp: new Date().toISOString()
  };
  
  // Add to chat history
  chatHistory.push(userMessage);
  
  try {
    // Prepare messages for Qwen API
    const messages = chatHistory.map(msg => ({
      role: msg.isUser ? "user" : "assistant",
      content: msg.text
    }));
    
    // Add system message at the beginning
    messages.unshift({ role: "system", content: "You are a helpful assistant." });
    
    console.log("Sending messages to Qwen API:", JSON.stringify(messages, null, 2));
    
    // Get AI response from Qwen API
    const aiResponseText = await qwenService.getChatCompletion(messages);
    
    console.log("Received response from Qwen API:", aiResponseText);
    
    // Create AI response
    const aiResponse = {
      id: (Date.now() + 1).toString(),
      text: aiResponseText,
      isUser: false,
      timestamp: new Date().toISOString()
    };
    
    // Add AI response to chat history
    chatHistory.push(aiResponse);
    
    // Return the AI response
    res.json(aiResponse);
  } catch (error) {
    console.error("Error getting AI response:", error);
    // Fallback response in case of API error
    const fallbackResponse = {
      id: (Date.now() + 1).toString(),
      text: "抱歉，我现在无法回答您的问题，请稍后再试。",
      isUser: false,
      timestamp: new Date().toISOString()
    };
    
    // Add fallback response to chatHistory
    chatHistory.push(fallbackResponse);
    
    // Return the fallback response
    res.json(fallbackResponse);
  }
};

// Clear chat history
const clearChatHistory = (req, res) => {
  chatHistory = [
    {
      id: '1',
      text: '你好！我是通义千问，有什么我可以帮你的吗？',
      isUser: false,
      timestamp: new Date().toISOString()
    }
  ];
  res.json({ message: 'Chat history cleared' });
};

module.exports = {
  getChatHistory,
  postMessage,
  clearChatHistory
};