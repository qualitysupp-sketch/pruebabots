import React, { useState, useEffect } from 'react';
import {
    Settings,
    MessageSquare,
    BarChart3,
    ShieldCheck,
    Zap,
    Bot,
    QrCode,
    Save,
    RefreshCcw,
    Power,
    PauseCircle,
    PlayCircle,
    CheckCircle2,
    Loader2,
    LogOut
} from 'lucide-react';
import { motion } from 'framer-motion';
import { useConfig } from '../context/ConfigContext';

const RealAdminPanel = () => {
    const { config, updateConfig } = useConfig();
    const [activeTab, setActiveTab] = useState('whatsapp'); // Default to connection
    const [localConfig, setLocalConfig] = useState(config);
    const [botState, setBotState] = useState('active'); // active, paused

    // WhatsApp State
    const [wsStatus, setWsStatus] = useState({ status: 'DISCONNECTED', qr: '' });
    const [isRefreshing, setIsRefreshing] = useState(false);

    useEffect(() => {
        let interval;
        fetchStatus();
        interval = setInterval(fetchStatus, 3000); // Faster polling for real panel
        return () => clearInterval(interval);
    }, []);

    const fetchStatus = async () => {
        try {
            const res = await fetch('/api/whatsapp/status');
            const data = await res.json();
            setWsStatus(data);
        } catch (err) {
            console.error('Error fetching status:', err);
        }
    };

    const handleInitialize = async () => {
        setIsRefreshing(true);
        try {
            await fetch('/api/whatsapp/initialize', { method: 'POST' });
            fetchStatus();
        } catch (err) {
            console.error('Error initializing:', err);
        }
        setTimeout(() => setIsRefreshing(false), 2000);
    };

    const handleSave = () => {
        updateConfig(localConfig);
        alert('Configuración guardada exitosamente');
    };

    // TODO: Implement backend endpoints for these actions
    const handlePause = () => {
        setBotState(prev => prev === 'active' ? 'paused' : 'active');
        // fetch('/api/whatsapp/pause', { method: 'POST' });
    };

    const handleLogout = () => {
        if (confirm("¿Estás seguro de desconectar el bot? Tendrás que escanear el QR de nuevo.")) {
            // fetch('/api/whatsapp/logout', { method: 'POST' });
            console.log("Logout triggered");
            // For now just re-init as a soft reset
            handleInitialize();
        }
    };

    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            <div className="bg-red-500/10 border border-red-500/20 p-4 rounded-xl flex items-center justify-between">
                <div className="flex items-center gap-3 text-red-200">
                    <ShieldCheck size={24} />
                    <span className="font-bold uppercase tracking-wider text-sm">Panel Administrativo Privado - Acceso Restringido</span>
                </div>
            </div>

            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-white flex items-center gap-3">
                        <Settings className="text-accent-magenta" size={32} /> Configuración Real
                    </h1>
                </div>
                <div className="flex gap-2">
                    <button
                        onClick={handleSave}
                        className="btn-primary flex items-center gap-2 py-2"
                    >
                        <Save size={16} /> Guardar Todo
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                <div className="lg:col-span-1 space-y-2">
                    {[
                        { id: 'whatsapp', label: 'Conexión y Estado', icon: QrCode },
                        { id: 'config', label: 'Prompt y Botones', icon: Bot },
                        { id: 'stats', label: 'Estadísticas', icon: BarChart3 },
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

                <div className="lg:col-span-3 glass-card min-h-[500px] border-white/5 p-8 overflow-hidden relative">
                    {activeTab === 'whatsapp' && (
                        <div className="space-y-8 animate-in slide-in-from-right-4 duration-300">
                            {/* Control Bar */}
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-4 bg-white/5 rounded-2xl border border-white/10">
                                <button
                                    onClick={handleInitialize}
                                    disabled={isRefreshing}
                                    className="flex flex-col items-center justify-center gap-2 p-4 rounded-xl hover:bg-white/5 transition-colors text-slate-300 hover:text-white"
                                >
                                    <RefreshCcw size={24} className={isRefreshing ? 'animate-spin' : ''} />
                                    <span className="text-xs font-bold uppercase">Reiniciar</span>
                                </button>

                                <button
                                    onClick={handlePause}
                                    className={`flex flex-col items-center justify-center gap-2 p-4 rounded-xl transition-colors ${botState === 'paused' ? 'bg-yellow-500/20 text-yellow-400' : 'text-slate-300 hover:bg-white/5'}`}
                                >
                                    {botState === 'paused' ? <PlayCircle size={24} /> : <PauseCircle size={24} />}
                                    <span className="text-xs font-bold uppercase">{botState === 'paused' ? 'Reanudar' : 'Pausar Bot'}</span>
                                </button>

                                <button
                                    onClick={handleLogout}
                                    className="flex flex-col items-center justify-center gap-2 p-4 rounded-xl hover:bg-red-500/10 transition-colors text-slate-300 hover:text-red-400"
                                >
                                    <LogOut size={24} />
                                    <span className="text-xs font-bold uppercase">Desconectar</span>
                                </button>

                                <div className="flex flex-col items-center justify-center gap-2 p-4 border-l border-white/10">
                                    <div className={`w-3 h-3 rounded-full ${wsStatus.status === 'CONNECTED' ? 'bg-green-500 shadow-lg shadow-green-500/50' : 'bg-red-500'}`}></div>
                                    <span className="text-xs font-bold uppercase text-slate-400">{wsStatus.status}</span>
                                </div>
                            </div>

                            {/* QR Status Area */}
                            <div className="flex flex-col items-center justify-center space-y-6 pt-8">
                                <div className="relative group">
                                    <div className="absolute -inset-4 bg-accent-magenta/20 blur-xl rounded-full group-hover:bg-accent-magenta/30 transition-all"></div>
                                    <div className="relative bg-white p-4 rounded-3xl shadow-2xl">
                                        <div className="w-64 h-64 bg-white flex items-center justify-center rounded-2xl overflow-hidden border-2 border-slate-100">
                                            {wsStatus.status === 'CONNECTED' ? (
                                                <div className="text-center p-6 text-slate-900">
                                                    <CheckCircle2 size={80} className="text-green-500 mx-auto mb-6" />
                                                    <p className="font-bold text-xl">Sistema Operativo</p>
                                                    <p className="text-sm text-slate-500 mt-2">Bot escuchando mensajes</p>
                                                </div>
                                            ) : wsStatus.qr ? (
                                                <img src={wsStatus.qr} alt="WhatsApp QR" className="w-full h-full object-contain" />
                                            ) : (
                                                <div className="text-center p-6 text-slate-400">
                                                    {wsStatus.status === 'CONNECTING' ? (
                                                        <Loader2 size={48} className="animate-spin mx-auto mb-4 text-accent-magenta" />
                                                    ) : (
                                                        <QrCode size={48} className="mx-auto mb-4 opacity-20" />
                                                    )}
                                                    <p className="text-xs font-bold uppercase tracking-widest">{wsStatus.status === 'CONNECTING' ? 'Iniciando...' : 'Esperando...'}</p>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>
                                <p className="text-slate-400 text-sm max-w-xs text-center">
                                    {wsStatus.status === 'CONNECTED'
                                        ? 'Todo listo. El bot responderá automáticamente según la configuración.'
                                        : 'Escanea el código QR con el WhatsApp que funcionará como Bot.'}
                                </p>
                            </div>
                        </div>
                    )}

                    {activeTab === 'config' && (
                        <div className="space-y-6 animate-in slide-in-from-right-4 duration-300">
                            <div className="space-y-4">
                                <label className="text-sm font-bold text-slate-400 uppercase tracking-wider">Nombre del Bot</label>
                                <input
                                    type="text"
                                    value={localConfig.botName}
                                    onChange={(e) => setLocalConfig({ ...localConfig, botName: e.target.value })}
                                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-accent-magenta/50 transition-colors"
                                />
                            </div>

                            <div className="space-y-4">
                                <label className="text-sm font-bold text-slate-400 uppercase tracking-wider">System Prompt (Personalidad)</label>
                                <textarea
                                    rows={8}
                                    value={localConfig.persona}
                                    onChange={(e) => setLocalConfig({ ...localConfig, persona: e.target.value })}
                                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-accent-magenta/50 transition-colors resize-none font-mono text-sm"
                                />
                            </div>

                            <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl border border-white/10">
                                <div className="flex items-center gap-3">
                                    <Zap className={localConfig.aiEnabled ? "text-yellow-400" : "text-slate-600"} size={20} />
                                    <div>
                                        <div className="font-semibold text-white">Respuesta por IA</div>
                                        <div className="text-xs text-slate-500">Habilitar GPT-4 para respuestas libres</div>
                                    </div>
                                </div>
                                <div
                                    className={`w-12 h-6 rounded-full relative transition-colors cursor-pointer ${localConfig.aiEnabled ? 'bg-accent-magenta' : 'bg-slate-700'}`}
                                    onClick={() => setLocalConfig({ ...localConfig, aiEnabled: !localConfig.aiEnabled })}
                                >
                                    <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${localConfig.aiEnabled ? 'right-1' : 'left-1'}`}></div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default RealAdminPanel;
