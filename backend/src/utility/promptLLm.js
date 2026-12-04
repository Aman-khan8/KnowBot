import {GoogleGenAI} from "@google/genai"



const ai =new GoogleGenAI({
    apiKey:process.env.Gemini_API_KEY
})
const promptLLM =async(context,question)=>{
const prompt=process.env.Prompt
console.log(prompt)

    const response = await ai.models.generateContent({
          model: "gemini-3.6-flash",
          contents:`${prompt} Context: ${context} Question:${question}`

    });

    return response.text;
}

export default promptLLM