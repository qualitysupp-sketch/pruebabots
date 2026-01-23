import React, { useState } from 'react';
import { MessageSquare, Sparkles, GitMerge, ExternalLink, Smartphone } from 'lucide-react';
import { motion } from 'framer-motion';

const WhatsAppTester = () => {
    const [selectedMode, setSelectedMode] = useState('ia');

    const modes = [
        {
            id: 'ia',
            icon: Sparkles,
            title: 'Modo IA (GPT-4)',
            desc: 'Conversaciones fluidas, naturales y persuasivas. Ideal para ventas y soporte complejo.',
            message: 'Hola, quiero probar el Modo IA'
        },
        {
            id: 'buttons',
            icon: MessageSquare,
            title: 'Modo Botones',
            desc: 'Flujos estructurados y rápidos. Perfecto para menús, preguntas frecuentes y encuestas.',
            message: 'Hola, quiero probar el Modo Botones'
        },
        {
            id: 'hybrid',
            icon: GitMerge,
            title: 'Modo Híbrido',
            desc: 'Lo mejor de ambos mundos. Inicia con botones y salta a IA si es necesario.',
            message: 'Hola, quiero probar el Modo Híbrido'
        }
    ];

    const handleTest = () => {
        const mode = modes.find(m => m.id === selectedMode);
        const text = encodeURIComponent(mode.message);
        window.open(`https://wa.me/528661736905?text=${text}`, '_blank');
    };

    return (
        <div className="glass-card p-8 border-white/10 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-green-500/10 blur-[80px] -mr-32 -mt-32"></div>

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div className="space-y-6">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-500/10 border border-green-500/20 text-green-400 text-xs font-bold uppercase tracking-widest">
                        <Smartphone size={14} />
                        <span>Prueba en Vivo</span>
                    </div>
                    <h2 className="text-3xl font-black text-white">¿Listo para verlo en acción?</h2>
                    <p className="text-slate-400 text-lg">
                        Prueba nuestro bot directamente en tu WhatsApp. Selecciona el modo que te interese y experimenta la respuesta en tiempo real.
                    </p>

                    <div className="grid gap-3">
                        {modes.map((mode) => (
                            <div
                                key={mode.id}
                                onClick={() => setSelectedMode(mode.id)}
                                className={`p-4 rounded-xl border cursor-pointer transition-all flex items-center gap-4 ${selectedMode === mode.id
                                        ? 'bg-white/10 border-accent-magenta/50 shadow-lg shadow-accent-magenta/10'
                                        : 'bg-white/5 border-white/5 hover:bg-white/10'
                                    }`}
                            >
                                <div className={`p-3 rounded-lg ${selectedMode === mode.id ? 'bg-accent-magenta text-white' : 'bg-slate-800 text-slate-400'}`}>
                                    <mode.icon size={20} />
                                </div>
                                <div>
                                    <h4 className={`font-bold ${selectedMode === mode.id ? 'text-white' : 'text-slate-300'}`}>{mode.title}</h4>
                                    <p className="text-xs text-slate-500">{mode.desc}</p>
                                </div>
                                <div className={`ml-auto w-4 h-4 rounded-full border-2 flex items-center justify-center ${selectedMode === mode.id ? 'border-accent-magenta' : 'border-slate-600'
                                    }`}>
                                    {selectedMode === mode.id && <div className="w-2 h-2 bg-accent-magenta rounded-full" />}
                                </div>
                            </div>
                        ))}
                    </div>

                    <button
                        onClick={handleTest}
                        className="w-full btn-primary py-4 text-center flex items-center justify-center gap-3 text-lg group"
                    >
                        <i className="fab fa-whatsapp text-2xl"></i>
                        <span>Abrir en WhatsApp</span>
                        <ExternalLink size={18} className="group-hover:translate-x-1 transition-transform" />
                    </button>
                    <p className="text-center text-xs text-slate-500">
                        Serás redirigido a WhatsApp para enviar un mensaje de prueba predefinido.
                    </p>
                </div>

                <div className="relative hidden lg:block">
                    {/* Phone Mockup */}
                    <motion.div
                        initial={{ y: 20, opacity: 0 }}
                        whileInView={{ y: 0, opacity: 1 }}
                        className="relative mx-auto w-[300px] h-[600px] bg-black rounded-[3rem] border-[8px] border-slate-800 shadow-2xl overflow-hidden"
                    >
                        {/* Notch */}
                        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-slate-800 rounded-b-xl z-20"></div>

                        {/* Screen Content */}
                        <div className="w-full h-full bg-[#0b141a] flex flex-col">
                            {/* Header */}
                            <div className="bg-[#1f2c34] p-4 pt-10 flex items-center gap-3 border-b border-white/5">
                                <div className="w-8 h-8 bg-accent-magenta rounded-full flex items-center justify-center text-white font-bold text-xs">BF</div>
                                <div>
                                    <div className="text-white text-sm font-bold">Bot Fácil Demo</div>
                                    <div className="text-xs text-slate-400">En línea</div>
                                </div>
                            </div>

                            {/* Chat Area */}
                            <div className="flex-1 p-4 space-y-4 overflow-hidden relative">
                                <div className="absolute inset-0 bg-[url('https://user-images.githubusercontent.com/15075759/28719144-86dc0f70-73b1-11e7-911d-60d70fcded21.png')] opacity-5"></div>

                                <div className="flex justify-end relative z-10">
                                    <div className="bg-[#005c4b] text-[#e9edef] p-3 rounded-lg rounded-tr-none text-sm max-w-[80%] shadow-sm">
                                        {modes.find(m => m.id === selectedMode).message}
                                        <div className="text-[10px] text-white/50 text-right mt-1">10:42 AM</div>
                                    </div>
                                </div>

                                <motion.div
                                    key={selectedMode}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    className="flex justify-start relative z-10"
                                >
                                    <div className="bg-[#1f2c34] text-[#e9edef] p-3 rounded-lg rounded-tl-none text-sm max-w-[80%] shadow-sm">
                                        {selectedMode === 'ia' && "¡Hola! Entendido. A partir de ahora usaré mi inteligencia artificial para responder tus dudas sobre precios, servicios y más. ¿Qué te gustaría saber?"}
                                        {selectedMode === 'buttons' && "¡Claro! Aquí tienes nuestro menú principal de opciones:"}
                                        {selectedMode === 'hybrid' && "¡Excelente elección! Empezaremos con un menú rápido, pero si tienes una duda específica, solo escríbela y la IA te responderá."}
                                        <div className="text-[10px] text-white/50 text-right mt-1">10:42 AM</div>
                                    </div>
                                </motion.div>

                                {(selectedMode === 'buttons' || selectedMode === 'hybrid') && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 0.2 }}
                                        className="space-y-2 relative z-10"
                                    >
                                        <div className="text-center text-xs text-[#8696a0] font-medium uppercase my-2">Menú de Opciones</div>
                                        <div className="bg-[#1f2c34] text-[#00a884] p-3 rounded-lg text-center text-sm font-medium border border-white/5 cursor-pointer hover:bg-[#2a3942]">Ver Servicios</div>
                                        <div className="bg-[#1f2c34] text-[#00a884] p-3 rounded-lg text-center text-sm font-medium border border-white/5 cursor-pointer hover:bg-[#2a3942]">Agendar Cita</div>
                                    </motion.div>
                                )}
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

export default WhatsAppTester;
