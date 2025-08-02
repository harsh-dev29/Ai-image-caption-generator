const { GoogleGenAI } = require("@google/genai");
require("dotenv").config();

// The client gets the API key from the environment variable `GEMINI_API_KEY`.
const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
});



async function generateCaption(base64ImageFile) {
    const contents = [
        {
            inlineData: {
                mimeType: "image/jpeg",
                data: base64ImageFile,

            },
        },
        { text: "Caption this image." },
    ];

    const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: contents,
        config: {
            systemInstruction: `
                    your caption should be short and concise (max in 3 lines).
                    You use hashtag and emojis in the caption
                    You have to give one caption only
                    Generate caption in tapori language
                    You dont have to give big explanation of the image
                    `
        }
    });

    return response.text;
}


module.exports = generateCaption