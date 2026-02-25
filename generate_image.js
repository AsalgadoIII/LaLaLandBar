import { GoogleGenAI } from '@google/genai';
import fs from 'fs';

async function generate() {
  const apiKey = process.env.GEMINI_API_KEY;
  const ai = new GoogleGenAI({ apiKey });
  const prompt = "A tall, elegant layered pink and purple cocktail in a slim highball glass. The glass has a beautiful rim of crushed dried pink rose petals. The drink fades from deep pink at the bottom to light purple at the top. Set on a light grey marble table with soft, romantic lighting.";
  
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: { parts: [{ text: prompt }] },
      config: { imageConfig: { aspectRatio: "3:4" } }
    });
    
    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        fs.writeFileSync('singapore_sling.txt', `data:image/jpeg;base64,${part.inlineData.data}`);
        console.log('Success');
        return;
      }
    }
  } catch (e) {
    console.error(e);
  }
}

generate();
