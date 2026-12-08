import {GoogleGenAI} from "@google/genai"



const ai =new GoogleGenAI({
    apiKey:process.env.Gemini_API_KEY
})
const promptLLM =async(context,question,history=[])=>{
const prompt=process.env.KNOWBOT_SYSTEM_PROMPT
    const response = await ai.models.generateContent({
          model: "gemini-3.6-flash",
          contents:`${prompt} Context: ${context} Question:${question} History: ${history.map((msg) => `${msg.role}: ${msg.content}`).join("\n")}`

    });

    return response.text;
}

export default promptLLM