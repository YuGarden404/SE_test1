const OpenAI = require("openai");

class QwenService {
  constructor() {
    this.openai = new OpenAI({
      apiKey: process.env.DASHSCOPE_API_KEY,
      baseURL: "https://dashscope.aliyuncs.com/compatible-mode/v1"
    });
  }

  async getChatCompletion(messages) {
    try {
      console.log("Calling Qwen API with messages:", JSON.stringify(messages, null, 2));
      
      // 调用真实的千问API
      const completion = await this.openai.chat.completions.create({
        model: "qwen-plus",
        messages: messages
      });
      
      return completion.choices[0].message.content;
      
      // 注释掉模拟API调用
      // // 模拟API调用延迟
      // await new Promise(resolve => setTimeout(resolve, 1000));
      // 
      // // 模拟真实的API响应
      // const lastUserMessage = messages.filter(msg => msg.role === "user").pop();
      // if (lastUserMessage) {
      //   return `这是通过千问API生成的回复: 我理解你说的"${lastUserMessage.content}"。作为通义千问，我会尽力帮助你解决问题。`;
      // }
      // 
      // return "你好！我是通义千问，有什么我可以帮你的吗？";
    } catch (error) {
      console.error("Error calling Qwen API:", error.message);
      console.error("This indicates the code is attempting to call the Qwen API");
      throw error;
    }
  }
}

module.exports = QwenService;