
import React, { useState, useRef, useEffect } from 'react';
import Seo from '../components/Seo';
import Button from '../components/ui/Button';
import { sendAdvisorMessage } from '../services/geminiService';
import { ChatMessage } from '../types';
import ReactMarkdown from 'react-markdown';

const prebuiltPrompts = [
    { text: "What's the difference between SIP and lump sum investing?" },
    { text: "How can I improve my CIBIL score?" },
    { text: "Explain the 50/30/20 budgeting rule in simple terms." },
    { text: "Are fixed deposits a good investment to beat inflation?" },
];

const AIAdvisorPage: React.FC = () => {
    const [messages, setMessages] = useState<ChatMessage[]>([]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const messagesEndRef = useRef<null | HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const executeSendMessage = async (messageText: string) => {
        if (!messageText.trim() || isLoading) return;

        const userMessage: ChatMessage = { id: Date.now().toString(), text: messageText, sender: 'user' };
        setMessages(prev => [...prev, userMessage]);
        setIsLoading(true);

        const botMessageId = (Date.now() + 1).toString();
        setMessages(prev => [...prev, { id: botMessageId, text: '', sender: 'bot', isTyping: true }]);

        try {
            const stream = await sendAdvisorMessage(messageText);
            let responseText = "";
            for await (const chunk of stream) {
                responseText += chunk.text;
                setMessages(prev => prev.map(msg => 
                    msg.id === botMessageId ? { ...msg, text: responseText, isTyping: true } : msg
                ));
            }
            setMessages(prev => prev.map(msg => 
                msg.id === botMessageId ? { ...msg, isTyping: false } : msg
            ));

        } catch (error) {
            console.error(error);
             setMessages(prev => prev.map(msg => 
                msg.id === botMessageId ? { ...msg, text: 'Sorry, I encountered an error. Please try again.', isTyping: false } : msg
            ));
        } finally {
            setIsLoading(false);
        }
    };

    const handleFormSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        executeSendMessage(input);
        setInput('');
    };

    const handlePromptClick = (promptText: string) => {
        executeSendMessage(promptText);
    };
    
    const UserIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>;
    const BotIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2"/><path d="M20 14h2"/><path d="M15 13v2"/><path d="M9 13v2"/></svg>;
    const SendIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></svg>;

    return (
        <>
            <Seo
                title="AI Financial Advisor"
                description="Get instant answers to your financial questions from Fin, our AI-powered financial advisor."
            />
            <div className="flex flex-col h-[75vh] max-w-3xl mx-auto bg-white dark:bg-gray-800 rounded-lg shadow-xl">
                <div className="p-4 border-b dark:border-gray-700">
                    <h1 className="text-xl font-bold text-center">AI Financial Advisor</h1>
                </div>
                <div className="flex-grow p-4 overflow-y-auto">
                    {messages.length === 0 && !isLoading ? (
                        <div className="text-center my-8">
                            <div className="inline-block p-4 bg-brand-primary text-white rounded-full mb-4">
                                <BotIcon />
                            </div>
                            <h2 className="text-2xl font-bold mb-2">Hello! How can I help you today?</h2>
                            <p className="text-gray-500 dark:text-gray-400 mb-6">You can ask me anything about personal finance in India.</p>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-w-lg mx-auto">
                                {prebuiltPrompts.map((prompt, index) => (
                                    <button
                                        key={index}
                                        onClick={() => handlePromptClick(prompt.text)}
                                        className="text-left p-3 bg-gray-100 dark:bg-gray-700 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors text-sm"
                                    >
                                        {prompt.text}
                                    </button>
                                ))}
                            </div>
                        </div>
                    ) : (
                        <div className="space-y-4">
                            {messages.map((message) => (
                                <div key={message.id} className={`flex items-start gap-3 ${message.sender === 'user' ? 'justify-end' : ''}`}>
                                    {message.sender === 'bot' && <span className="flex-shrink-0 w-8 h-8 rounded-full bg-brand-primary text-white flex items-center justify-center"><BotIcon /></span>}
                                    <div className={`px-4 py-2 rounded-lg max-w-md ${message.sender === 'user' ? 'bg-blue-500 text-white' : 'bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-gray-200'}`}>
                                        <div className="prose dark:prose-invert max-w-none prose-p:my-0">
                                             <ReactMarkdown>{message.text}</ReactMarkdown>
                                        </div>
                                        {message.isTyping && <span className="animate-pulse">...</span>}
                                    </div>
                                    {message.sender === 'user' && <span className="flex-shrink-0 w-8 h-8 rounded-full bg-gray-500 text-white flex items-center justify-center"><UserIcon /></span>}
                                </div>
                            ))}
                            <div ref={messagesEndRef} />
                        </div>
                    )}
                </div>
                <div className="p-4 border-t dark:border-gray-700">
                    <form onSubmit={handleFormSubmit} className="flex items-center gap-2">
                        <input
                            type="text"
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            placeholder="Ask a financial question..."
                            className="flex-grow bg-gray-100 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-brand-primary"
                            disabled={isLoading}
                        />
                        <Button type="submit" disabled={isLoading || !input.trim()} icon={<SendIcon />}>
                            {isLoading ? '...' : 'Send'}
                        </Button>
                    </form>
                </div>
            </div>
        </>
    );
};

export default AIAdvisorPage;
