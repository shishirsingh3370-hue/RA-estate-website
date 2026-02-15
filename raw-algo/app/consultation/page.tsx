'use client';

import { useState, useRef, useEffect } from 'react';
import { Header as Navbar } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ChatInput } from "@/components/ui/chat-input";
import { motion, AnimatePresence } from 'framer-motion';

type Message = {
    id: string;
    role: 'bot' | 'user';
    content: string;
};

type Step = 'WELCOME' | 'NAME' | 'LOCATION' | 'BUDGET' | 'STYLE' | 'COMPLETED';

export default function ConsultationPage() {
    const [messages, setMessages] = useState<Message[]>([
        {
            id: '1',
            role: 'bot',
            content: "Welcome to Raw Algo. I am your design assistant. Shall we discuss your future space?"
        }
    ]);
    const [step, setStep] = useState<Step>('WELCOME');
    const [formData, setFormData] = useState({
        name: '',
        location: '',
        budget: '',
        style: ''
    });
    const scrollRef = useRef<HTMLDivElement>(null);

    // Auto-scroll to bottom
    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [messages]);

    const handleSendMessage = (message: string) => {
        // Add user message
        const userMsg: Message = { id: Date.now().toString(), role: 'user', content: message };
        setMessages(prev => [...prev, userMsg]);

        // Process bot response with small delay for realism
        setTimeout(() => {
            let botContent = '';
            let nextStep = step;

            switch (step) {
                case 'WELCOME':
                    botContent = "Excellent. First, may I have your name?";
                    nextStep = 'NAME';
                    break;
                case 'NAME':
                    setFormData(prev => ({ ...prev, name: message }));
                    botContent = `Pleasure to meet you, ${message}. Where are you looking to build or renovate?`;
                    nextStep = 'LOCATION';
                    break;
                case 'LOCATION':
                    setFormData(prev => ({ ...prev, location: message }));
                    botContent = "A compelling choice. What is your estimated budget range for this project?";
                    nextStep = 'BUDGET';
                    break;
                case 'BUDGET':
                    setFormData(prev => ({ ...prev, budget: message }));
                    botContent = "Understood. Finally, how would you describe your preferred design style (e.g., Minimalist, Brutalist, Organic)?";
                    nextStep = 'STYLE';
                    break;
                case 'STYLE':
                    setFormData(prev => ({ ...prev, style: message }));
                    botContent = "Thank you. I have compiled your profile. A senior architect will review your concept and contact you shortly. Please submit below to finalize.";
                    nextStep = 'COMPLETED';
                    break;
                case 'COMPLETED':
                    botContent = "Your request has been submitted. We will be in touch.";
                    break;
            }

            const botMsg: Message = { id: (Date.now() + 1).toString(), role: 'bot', content: botContent };
            setMessages(prev => [...prev, botMsg]);
            setStep(nextStep);
        }, 600);
    };

    return (
        <div className="bg-charcoal min-h-screen text-white selection:bg-silver selection:text-charcoal flex flex-col uppercase">
            <Navbar />

            <main className="flex-1 pt-[100px] pb-10 px-[5vw] flex flex-col max-w-4xl mx-auto w-full h-[calc(100vh-80px)] z-40 relative">
                <div className="flex-1 overflow-y-auto mb-8 space-y-6 pr-4 custom-scrollbar" ref={scrollRef}>
                    <AnimatePresence mode='popLayout'>
                        {messages.map((msg) => (
                            <motion.div
                                key={msg.id}
                                initial={{ opacity: 0, x: msg.role === 'user' ? 20 : -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.4, ease: "easeOut" }}
                                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                            >
                                <div className={`max-w-[80%] p-6 backdrop-blur-md border ${msg.role === 'user'
                                    ? 'bg-white/10 text-white border-white/20 rounded-t-xl rounded-bl-xl rounded-br-none'
                                    : 'bg-transparent text-silver border-white/10 rounded-t-xl rounded-br-xl rounded-bl-none'
                                    }`}>
                                    <p className="text-lg font-light leading-relaxed normal-case">{msg.content}</p>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>

                <div className="w-full z-45 relative">
                    {step === 'COMPLETED' ? (
                        <button className="w-full p-4 bg-silver text-charcoal font-bold hover:bg-white transition-colors uppercase tracking-widest">
                            Return to Home
                        </button>
                    ) : (
                        <ChatInput
                            onSend={handleSendMessage}
                            placeholder="Type your response..."
                            disabled={false}
                        />
                    )}
                </div>
            </main>
        </div>
    );
}
