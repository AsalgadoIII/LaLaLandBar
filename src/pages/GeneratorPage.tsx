import { useState } from 'react';
import { GoogleGenAI } from '@google/genai';

const PROMPTS = [
  // Gallery Prompts
  {
    id: 'gallery_1',
    type: 'gallery',
    prompt: 'A cinematic, high-quality interior shot of a luxurious Asian-inspired lounge. The ceiling is covered in beautiful, colorful traditional paper umbrellas. Below, there are elegant black armchairs with vibrant red floral patterns, arranged around a rustic wooden coffee table. The lighting is moody and atmospheric, with dark textured walls.',
    aspectRatio: '16:9'
  },
  {
    id: 'gallery_2',
    type: 'gallery',
    prompt: 'A cinematic, high-quality interior shot of a luxurious Asian-inspired bar. The wall features a stunning, large golden mural of a traditional geisha. The bar has a textured blue front and sleek bar stools. The lighting is warm and inviting, with red accents on the ceiling.',
    aspectRatio: '16:9'
  },
  {
    id: 'gallery_3',
    type: 'gallery',
    prompt: 'A cinematic, high-quality interior shot of a luxurious Asian-inspired lounge. The room features striking red illuminated wall panels with black bamboo silhouettes. There is a sleek modern black leather sofa and a glass coffee table with decanters. A traditional stone lion statue sits in the corner. The atmosphere is exclusive and moody.',
    aspectRatio: '16:9'
  },
  {
    id: 'gallery_4',
    type: 'gallery',
    prompt: 'A cinematic, high-quality interior shot of a luxurious Asian-inspired lounge. The room features plush emerald green velvet armchairs arranged around small tables. Above the bar, a magnificent large dragon sculpture is suspended from the ceiling. The bar is illuminated in deep red, creating a vibrant, energetic nightlife atmosphere.',
    aspectRatio: '16:9'
  },
  {
    id: 'gallery_5',
    type: 'gallery',
    prompt: 'A cinematic, high-quality interior shot of a luxurious Asian-inspired lounge. The ceiling is draped in rich purple and pink fabrics. There is a long, low sofa covered in colorful, vibrant floral and striped patterns. Clear glass coffee tables and white textured poufs complete the seating area. The walls are a deep, moody red.',
    aspectRatio: '16:9'
  },
  {
    id: 'gallery_6',
    type: 'gallery',
    prompt: 'A cinematic, high-quality interior shot of a luxurious Asian-inspired bar. The backbar is brightly illuminated in warm yellow, showcasing rows of liquor bottles. The bar counter is a sleek green marble, and the front of the bar features a striking blue textured geometric pattern. The ceiling is covered in colorful traditional paper umbrellas.',
    aspectRatio: '16:9'
  },
  // Drink Prompts
  {
    id: 'drink_1',
    type: 'drink',
    prompt: "A tall, elegant layered pink and purple cocktail in a slim highball glass. The glass has a beautiful rim of crushed dried pink rose petals. The drink fades from deep pink at the bottom to light purple at the top. Set on a light grey marble table with soft, romantic lighting.",
    aspectRatio: '3:4'
  },
  {
    id: 'drink_2',
    type: 'drink',
    prompt: "A delicate, light pink cocktail in a classic coupe glass. Garnished with a bamboo skewer holding two fresh lychees and a small vibrant pink edible flower. Scattered red heart confetti and rose petals on a white marble surface in the background. Soft, bright, pretty lighting.",
    aspectRatio: '3:4'
  },
  {
    id: 'drink_3',
    type: 'drink',
    prompt: "A vibrant, refreshing layered cocktail in a tall glass, fading from bright yellow-orange at the bottom to a light pinkish hue at the top. Garnished with fresh mint and a slice of mango. Soft, warm, inviting lighting.",
    aspectRatio: '3:4'
  },
  {
    id: 'drink_4',
    type: 'drink',
    prompt: "A striking, bright emerald green cocktail in a clear rocks glass. It features a single, large, perfectly clear square ice cube. Garnished with a sprig of tiny purple Thai basil flowers resting on top of the ice. High quality, cinematic lighting.",
    aspectRatio: '3:4'
  },
  {
    id: 'drink_5',
    type: 'drink',
    prompt: "A beautiful, clear, light pink cocktail in a short glass. It features a skewer with a single large, peeled lychee resting across the rim. The drink is bubbly and refreshing. Soft, bright, pretty lighting.",
    aspectRatio: '3:4'
  },
  {
    id: 'drink_6',
    type: 'drink',
    prompt: "A sophisticated, deep amber cocktail in a heavy crystal rocks glass with a large clear ice sphere. Garnished with an elegant orange peel twist. Set on a dark wooden bar top with moody, warm lighting.",
    aspectRatio: '3:4'
  },
  {
    id: 'drink_7',
    type: 'drink',
    prompt: "A stunning cocktail in a coupe glass with a thick, frothy white egg-white foam top. The liquid below is a deep, rich raspberry red. Garnished with a delicate dusting of pink powder on the foam. Elegant, moody lighting.",
    aspectRatio: '3:4'
  }
];

export default function GeneratorPage() {
  const [images, setImages] = useState<Record<string, string>>({});
  const [generating, setGenerating] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const generateImage = async (item: typeof PROMPTS[0]) => {
    setGenerating(item.id);
    setError(null);
    try {
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        throw new Error("API key not found");
      }

      const ai = new GoogleGenAI({ apiKey });
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: {
          parts: [{ text: item.prompt }]
        },
        config: {
          imageConfig: {
            aspectRatio: item.aspectRatio as any
          }
        }
      });

      for (const part of response.candidates?.[0]?.content?.parts || []) {
        if (part.inlineData) {
          const base64String = part.inlineData.data;
          const imageUrl = `data:image/jpeg;base64,${base64String}`;
          setImages(prev => ({ ...prev, [item.id]: imageUrl }));
          break;
        }
      }
    } catch (err: any) {
      console.error(err);
      setError(`Failed to generate ${item.id}: ${err.message}`);
    } finally {
      setGenerating(null);
    }
  };

  const downloadImage = (id: string, url: string) => {
    const a = document.createElement('a');
    a.href = url;
    a.download = `${id}.jpg`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  return (
    <div className="pt-32 pb-24 px-6 min-h-screen bg-brand-dark text-white">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-serif text-brand-red mb-8">Image Generator Utility</h1>
        <p className="mb-8 text-gray-400">
          Use this page to generate the images one by one. Once generated, click "Download" to save them to your computer. You can then host them on a free image hosting site (like Imgur, Cloudinary, etc.) and replace the hardcoded URLs in the code.
        </p>

        {error && (
          <div className="bg-red-900/50 border border-red-500 text-red-200 p-4 rounded mb-8">
            {error}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PROMPTS.map(item => (
            <div key={item.id} className="border border-white/10 p-4 rounded bg-black/50">
              <h3 className="font-bold mb-2">{item.id} ({item.type})</h3>
              <p className="text-xs text-gray-400 mb-4 line-clamp-3" title={item.prompt}>{item.prompt}</p>
              
              {images[item.id] ? (
                <div className="space-y-4">
                  <img src={images[item.id]} alt={item.id} className="w-full h-48 object-cover rounded" />
                  <div className="flex gap-2">
                    <button 
                      onClick={() => downloadImage(item.id, images[item.id])}
                      className="flex-1 bg-brand-red text-white py-2 rounded hover:bg-red-700 transition"
                    >
                      Download
                    </button>
                    <button 
                      onClick={() => generateImage(item)}
                      disabled={generating === item.id}
                      className="flex-1 bg-gray-800 text-white py-2 rounded hover:bg-gray-700 transition disabled:opacity-50"
                    >
                      Regenerate
                    </button>
                  </div>
                </div>
              ) : (
                <div className="h-48 flex items-center justify-center border border-dashed border-white/20 rounded mb-4">
                  {generating === item.id ? (
                    <div className="animate-pulse text-brand-red">Generating...</div>
                  ) : (
                    <button 
                      onClick={() => generateImage(item)}
                      disabled={generating !== null}
                      className="bg-brand-red text-white px-6 py-2 rounded hover:bg-red-700 transition disabled:opacity-50"
                    >
                      Generate Image
                    </button>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
