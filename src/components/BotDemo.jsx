import React, { useState, useEffect, useRef } from 'react';
import { Send, Bot, Sparkles, MessageSquare, ChevronRight, Settings2, Trash2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useConfig } from '../context/ConfigContext';

const BotDemo = () => {
    const { config, addLead } = useConfig();
    const [messages, setMessages] = useState([]);
    const [input, setInput] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const [mode, setMode] = useState(config.activeMode || 'ia');
    const scrollRef = useRef(null);

    const initialMessages = {
        ia: [
            { id: 1, text: `¡Hola! Soy ${config.botName}. ${config.persona.split('.')[0]}. ¿En qué puedo apoyarte hoy?`, sender: 'bot' }
        ],
        buttons: [
            {
                id: 1,
                text: `¡Hola! Bienvenido al sistema de flujos de ${config.botName}. Selecciona una opción:`,
                sender: 'bot',
                options: ['Ver Servicios', 'Consultoría Gratis', 'Casos de Éxito', 'Hablar con Humano']
            }
        ]
    };

    useEffect(() => {
        // Reset messages when config changes drastically or mode changes
        setMessages(initialMessages[mode]);
    }, [mode, config.botName]);

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [messages, isTyping]);

    const handleSend = (text = input) => {
        if (!text.trim()) return;

        const userMsg = { id: Date.now(), text, sender: 'user' };
        setMessages(prev => [...prev, userMsg]);
        setInput('');
        setIsTyping(true);

        setTimeout(() => {
            setIsTyping(false);
            let response = {
                id: Date.now() + 1,
                sender: 'bot',
                text: '',
                options: []
            };

            if (mode === 'ia') {
                const lower = text.toLowerCase();
                if (lower.includes('n8n') || lower.includes('automatiz')) {
                    response.text = "En Faciltech conectamos WhatsApp con n8n para que tu negocio funcione solo. ¿Te gustaría ver cómo capturamos este lead ahora mismo?";
                    response.options = ['Simular Captura de Lead'];
                } else if (lower.includes('precio') || lower.includes('cost')) {
                    response.text = `Como ${config.botName}, te cuento que nuestros planes son muy flexibles. ¿Deseas que un asesor te contacte?`;
                    response.options = ['Sí, contactarme', 'Ver más info'];
                } else if (text === 'Simular Captura de Lead') {
                    response.text = "¡Listo! He enviado tus datos ficticios al Lead Center (CRM). Revisa la pestaña CRM para ver el nuevo registro.";
                    addLead({
                        id: Date.now(),
                        name: 'Cliente Demo (Simulación)',
                        phone: '+52 000 000 0000',
                        status: 'Nuevo Lead',
                        service: 'IA Chatbot',
                        date: new Date().toISOString().split('T')[0]
                    });
                } else {
                    response.text = `Excelente punto. Basado en mi entrenamiento como ${config.botName}, puedo decirte que la automatización es el futuro. ¿Hacemos una prueba real?`;
                }
            } else {
                // Structured Flow Logic
                if (text === 'Ver Servicios') {
                    response.text = "Faciltech ofrece:\n1. 🤖 Chatbots Inteligentes\n2. ⚙️ Automatización n8n\n3. 🌐 Desarrollo Web Pro";
                    response.options = ['Precios', 'Ir al Inicio'];
                } else if (text === 'Consultoría Gratis') {
                    response.text = "¡Perfecto! Agendemos una sesión. Tus datos se enviarán directamente al CRM de Faciltech.";
                    addLead({
                        id: Date.now(),
                        name: 'Interesado en Consultoría',
                        phone: '+52 123 456 7890',
                        status: 'Cita Agendada',
                        service: 'Consultoría',
                        date: new Date().toISOString().split('T')[0]
                    });
                    response.options = ['Volver'];
                } else {
                    response.text = "¿Cómo más puedo apoyarte en tu camino a la automatización?";
                    response.options = ['Ver Servicios', 'Consultoría Gratis', 'Volver'];
                }
            }

            setMessages(prev => [...prev, response]);
        }, 1200);
    };

    const clearChat = () => setMessages(initialMessages[mode]);

    return (
        <div className="flex flex-col h-[650px] glass-card overflow-hidden shadow-2xl border-white/10 relative group-hover:border-accent-magenta/30 transition-all duration-500">
            {/* Header */}
            <div className="p-4 border-b border-white/10 bg-white/5 flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <div className={`p-2.5 rounded-2xl ${mode === 'ia' ? 'bg-accent-magenta/20 text-accent-magenta shadow-lg shadow-accent-magenta/20' : 'bg-primary-blue/20 text-white shadow-lg shadow-primary-blue/20'}`}>
                        {mode === 'ia' ? <Sparkles size={20} /> : <MessageSquare size={20} />}
                    </div>
                    <div>
                        <h3 className="font-bold text-white text-sm md:text-base">{config.botName}</h3>
                        <div className="flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
                            <span className="text-[10px] font-bold text-green-500 uppercase tracking-widest">{mode === 'ia' ? 'IA ACTIVA' : 'FLUJO ACTIVO'}</span>
                        </div>
                    </div>
                </div>

                {/* Mode Selector */}
                <div className="flex bg-slate-900/50 p-1 rounded-xl border border-white/10">
                    <button
                        disabled={!config.aiEnabled}
                        onClick={() => setMode('ia')}
                        className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${mode === 'ia' ? 'bg-accent-magenta text-white shadow-lg shadow-accent-magenta/30' : 'text-slate-400 hover:text-white'} ${!config.aiEnabled ? 'opacity-20 cursor-not-allowed' : ''}`}
                    >
                        <Sparkles size={14} /> IA
                    </button>
                    <button
                        disabled={!config.buttonsEnabled}
                        onClick={() => setMode('buttons')}
                        className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${mode === 'buttons' ? 'bg-white/20 text-white' : 'text-slate-400 hover:text-white'} ${!config.buttonsEnabled ? 'opacity-20 cursor-not-allowed' : ''}`}
                    >
                        <Settings2 size={14} /> Botones
                    </button>
                </div>
            </div>

            {/* Chat Messages */}
            <div
                ref={scrollRef}
                className="flex-1 overflow-y-auto p-6 space-y-6 bg-gradient-to-b from-transparent to-black/20"
            >
                <AnimatePresence>
                    {messages.map((m) => (
                        <motion.div
                            key={m.id}
                            initial={{ opacity: 0, y: 15, scale: 0.98 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            className={`flex ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                        >
                            <div className={`flex gap-3 max-w-[85%] ${m.sender === 'user' ? 'flex-row-reverse' : ''}`}>
                                <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${m.sender === 'user' ? 'bg-white/10' : 'bg-gradient-to-br from-primary-blue to-accent-magenta shadow-md'
                                    }`}>
                                    {m.sender === 'user' ? <Trash2 size={14} /> : <Bot size={16} className="text-white" />}
                                </div>

                                <div className={`space-y-3`}>
                                    <div className={`p-4 rounded-2xl text-sm leading-relaxed ${m.sender === 'user'
                                            ? 'bg-gradient-to-r from-accent-magenta to-[#f43f5e] text-white rounded-tr-none shadow-lg'
                                            : 'bg-white/10 text-slate-100 rounded-tl-none border border-white/10 backdrop-blur-md shadow-xl'
                                        }`}>
                                        {m.text}
                                    </div>

                                    {m.options?.length > 0 && (
                                        <div className="flex flex-wrap gap-2">
                                            {m.options.map(opt => (
                                                <button
                                                    key={opt}
                                                    onClick={() => handleSend(opt)}
                                                    className="px-4 py-2 bg-white/5 hover:bg-white/15 border border-white/10 hover:border-accent-magenta/50 rounded-xl text-xs font-semibold text-slate-300 transition-all flex items-center gap-2 group"
                                                >
                                                    {opt} <ChevronRight size={14} className="opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                                                </button>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                    {isTyping && (
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex justify-start items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center">
                                <Bot size={16} className="text-slate-500" />
                            </div>
                            <div className="bg-white/5 px-4 py-3 rounded-2xl rounded-tl-none flex gap-1.5">
                                <span className="w-1.5 h-1.5 bg-accent-magenta rounded-full animate-bounce"></span>
                                <span className="w-1.5 h-1.5 bg-accent-magenta rounded-full animate-bounce [animation-delay:0.2s]"></span>
                                <span className="w-1.5 h-1.5 bg-accent-magenta rounded-full animate-bounce [animation-delay:0.4s]"></span>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            {/* Footer */}
            <div className="p-4 bg-black/30 border-t border-white/10 backdrop-blur-xl">
                <div className="flex gap-2 relative">
                    <input
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                        disabled={mode === 'buttons' && messages[messages.length - 1]?.options?.length > 0}
                        placeholder={mode === 'ia' ? "Pregunta a la IA..." : "Elige una opción... ↑"}
                        className="flex-1 bg-white/5 border border-white/10 rounded-2xl px-5 py-3.5 text-sm focus:outline-none focus:border-accent-magenta/50 transition-all"
                    />
                    <button
                        onClick={() => handleSend()}
                        disabled={!input.trim()}
                        className="p-3.5 bg-gradient-to-r from-primary-blue to-accent-magenta text-white rounded-2xl hover:scale-105 active:scale-95 transition-all shadow-lg shadow-accent-magenta/30 disabled:opacity-50"
                    >
                        <Send size={20} />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default BotDemo;
