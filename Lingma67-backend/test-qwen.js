const OpenAI = require("openai");

// 从环境变量读取 API 密钥
require('dotenv').config();

console.log("Testing Qwen API connection...");

const openai = new OpenAI({
  apiKey: process.env.DASHSCOPE_API_KEY,
  baseURL: "https://dashscope.aliyuncs.com/compatible-mode/v1"
});

async function testQwen() {
  try {
    console.log("Calling Qwen API...");
    
    const completion = await openai.chat.completions.create({
      model: "qwen-plus",
      messages: [
        { role: "system", content: "You are a helpful assistant." },
        { role: "user", content: "你好，请简单介绍一下你自己" }
      ]
    });
    
    console.log("API call successful!");
    console.log("Response:", completion.choices[0].message.content);
  } catch (error) {
    console.error("Error calling Qwen API:");
    console.error("Status:", error.status);
    console.error("Message:", error.message);
    if (error.error) {
      console.error("Error details:", JSON.stringify(error.error, null, 2));
    }
  }
}

testQwen();