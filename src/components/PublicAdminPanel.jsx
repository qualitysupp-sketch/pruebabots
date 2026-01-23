import React, { useState } from 'react';
import { Settings, BarChart3, ShieldCheck, Bot, QrCode, Lock, Globe } from 'lucide-react';

const PublicAdminPanel = () => {
    const [activeTab, setActiveTab] = useState('config');

    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-white flex items-center gap-3">
                        <Settings className="text-accent-magenta" size={32} /> Admin Bot Demo
                    </h1>
                    <p className="text-slate-400">Esta es una vista demostrativa de cómo gestionarías tu bot.</p>
                </div>
                <div className="flex gap-2">
                    <button className="btn-secondary opacity-50 cursor-not-allowed">
                        <Lock size={16} className="mr-2 inline" /> Guardar Cambios
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                <div className="lg:col-span-1 space-y-2">
                    {[
                        { id: 'config', label: 'Configuración', icon: Bot },
                        { id: 'stats', label: 'Estadísticas', icon: BarChart3 },
                        { id: 'whatsapp', label: 'Conexión WhatsApp', icon: QrCode },
                    ].map((tab) => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all border ${activeTab === tab.id
                                ? 'bg-accent-magenta/10 border-accent-magenta/30 text-white'
                                : 'text-slate-400 border-transparent hover:bg-white/5 hover:text-slate-200'
                                }`}
                        >
                            <tab.icon size={20} className={activeTab === tab.id ? 'text-accent-magenta' : ''} />
                            <span className="font-medium">{tab.label}</span>
                        </button>
                    ))}
                </div>

                <div className="lg:col-span-3 glass-card min-h-[400px] border-white/5 p-8 flex flex-col items-center justify-center text-center space-y-6 relative overflow-hidden">
                    <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px] z-10 flex flex-col items-center justify-center p-8">
                        <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mb-4">
                            <Lock size={32} className="text-slate-400" />
                        </div>
                        <h3 className="text-2xl font-bold text-white">Modo Demostración</h3>
                        <p className="text-slate-400 max-w-md mx-auto mt-2 mb-6">
                            Para ver el panel real y conectar un bot funcional, necesitas acceso administrativo completo.
                        </p>
                        <a href="https://wa.me/528661736905" className="btn-primary flex items-center gap-2">
                            <Globe size={18} /> Solicitar Acceso Real
                        </a>
                    </div>

                    {/* Background content (blurred) */}
                    <div className="w-full space-y-4 filter blur-sm opacity-50">
                        <div className="h-8 bg-white/5 w-1/3 rounded-lg"></div>
                        <div className="h-32 bg-white/5 w-full rounded-lg"></div>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="h-24 bg-white/5 rounded-lg"></div>
                            <div className="h-24 bg-white/5 rounded-lg"></div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PublicAdminPanel;
