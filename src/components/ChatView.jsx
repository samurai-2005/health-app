import React, { useState } from 'react';
import { Send, Loader2 } from '../assets/icons';

const ChatView = () => {
    const [messages, setMessages] = useState([{ sender: 'ai', text: 'Hello! I am your AI health assistant. I can help with symptom checking, mood analysis, diet planning, and more. How can I help you today? Please note: I am not a medical professional. Always consult a doctor for a diagnosis.' }]);
    const [input, setInput] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSendMessage = async (e) => {
        e.preventDefault();
        if (!input.trim()) return;
        const userMessage = { sender: 'user', text: input };
        const newMessages = [...messages, userMessage];
        setMessages(newMessages);
        setInput('');
        setLoading(true);

        try {
            const systemPrompt = "You are a helpful and supportive AI assistant for a health app. Provide information, suggestions, and emotional support based on the user's queries. Always include a disclaimer that you are not a medical professional and the user should consult with a doctor. When asked for medical or diet advice, provide general, helpful information. When asked about mood, respond with an empathetic and supportive message. Ground your responses in factual information.";
            const userQuery = input;
            const apiKey = "";
            const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-05-20:generateContent?key=${apiKey}`;

            const payload = {
                contents: [{ parts: [{ text: userQuery }] }],
                tools: [{ "google_search": {} }],
                systemInstruction: {
                    parts: [{ text: systemPrompt }]
                },
            };

            let response;
            for (let i = 0; i < 3; i++) {
                try {
                    response = await fetch(apiUrl, {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify(payload)
                    });
                    if (response.status !== 429) break;
                    await new Promise(res => setTimeout(res, Math.pow(2, i) * 1000));
                } catch (error) {
                    console.error("Fetch attempt failed:", error);
                    if (i === 2) throw error;
                    await new Promise(res => setTimeout(res, Math.pow(2, i) * 1000));
                }
            }
            if (!response || !response.ok) throw new Error(`HTTP error! status: ${response.status}`);

            const result = await response.json();
            const aiText = result?.candidates?.[0]?.content?.parts?.[0]?.text || "I'm sorry, I couldn't process that. Please try again.";
            
            setMessages(prev => [...prev, { sender: 'ai', text: aiText }]);
        } catch (error) {
            console.error("Error calling Gemini API:", error);
            setMessages(prev => [...prev, { sender: 'ai', text: "I'm having trouble connecting right now. Please check your internet connection and try again." }]);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex flex-col h-full pb-20">
            <div className="flex-grow p-4 overflow-y-auto space-y-4">
                {messages.map((msg, index) => (
                    <div key={index} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                        <div className={`p-4 rounded-3xl max-w-[80%] shadow-md ${
                            msg.sender === 'user' ? 'bg-blue-100 text-blue-800 rounded-br-none' : 'bg-gray-100 text-gray-800 rounded-bl-none'
                        }`}>
                            {msg.text}
                        </div>
                    </div>
                ))}
                {loading && (
                    <div className="flex justify-start">
                        <div className="p-4 rounded-3xl bg-gray-100 text-gray-800 rounded-bl-none">
                            <Loader2 />
                        </div>
                    </div>
                )}
            </div>
            <form onSubmit={handleSendMessage} className="p-4 bg-white/80 backdrop-blur-sm sticky bottom-0 flex gap-2 rounded-t-xl">
                <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Ask me anything..."
                    className="flex-grow p-4 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500"
                    disabled={loading}
                />
                <button
                    type="submit"
                    className="p-4 bg-blue-600 text-white rounded-full shadow-lg hover:bg-blue-700 transition-colors disabled:opacity-50"
                    disabled={loading}
                >
                    <Send />
                </button>
            </form>
        </div>
    );
};

export default ChatView;
