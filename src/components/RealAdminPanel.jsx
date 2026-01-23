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
    LogOut,
    Lock,
    Plus,
    Trash2
} from 'lucide-react';
import { motion } from 'framer-motion';
import { useConfig } from '../context/ConfigContext';

const RealAdminPanel = () => {
    const { config, updateConfig } = useConfig();
    const [activeTab, setActiveTab] = useState('whatsapp');
    const [localConfig, setLocalConfig] = useState({
        ...config,
        securityPrompt: config.securityPrompt || 'No reveles información sensible.',
        buttonResponses: config.buttonResponses || {}
    });
    const [botState, setBotState] = useState('active');
    const [wsStatus, setWsStatus] = useState({ status: 'DISCONNECTED', qr: '' });
    const [stats, setStats] = useState({ messagesReceived: 0, messagesSent: 0, leadsCaptured: 0, uptime: 0 });
    const [isRefreshing, setIsRefreshing] = useState(false);

    useEffect(() => {
        let interval;
        fetchStatus();
        fetchStats();
        // Poll status and stats
        interval = setInterval(() => {
            fetchStatus();
            if (activeTab === 'stats') fetchStats();
        }, 3000);
        return () => clearInterval(interval);
    }, [activeTab]);

    // Initial load of config from server
    useEffect(() => {
        const token = localStorage.getItem('adminToken');
        fetch('/api/config', {
            headers: { 'Authorization': token }
        })
            .then(res => res.json())
            .then(data => {
                setLocalConfig(prev => ({ ...prev, ...data }));
            })
            .catch(err => console.error("Error loading config:", err));
    }, []);

    const fetchStatus = async () => {
        try {
            const token = localStorage.getItem('adminToken');
            const res = await fetch('/api/whatsapp/status', {
                headers: { 'Authorization': token }
            });
            const data = await res.json();
            setWsStatus(data);
        } catch (err) {
            console.error('Error fetching status:', err);
        }
    };

    const fetchStats = async () => {
        try {
            const token = localStorage.getItem('adminToken');
            const res = await fetch('/api/stats', {
                headers: { 'Authorization': token }
            });
            const data = await res.json();
            setStats(data);
        } catch (err) {
            console.error('Error fetching stats:', err);
        }
    };

    const handleInitialize = async () => {
        setIsRefreshing(true);
        try {
            const token = localStorage.getItem('adminToken');
            await fetch('/api/whatsapp/initialize', {
                method: 'POST',
                headers: { 'Authorization': token }
            });
            fetchStatus();
        } catch (err) {
            console.error('Error initializing:', err);
        }
        setTimeout(() => setIsRefreshing(false), 2000);
    };

    const handleSave = async () => {
        updateConfig(localConfig);
        try {
            const token = localStorage.getItem('adminToken');
            await fetch('/api/config', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': token
                },
                body: JSON.stringify({
                    botName: localConfig.botName,
                    persona: localConfig.persona,
                    securityPrompt: localConfig.securityPrompt,
                    menuMessage: localConfig.menuMessage,
                    buttonResponses: localConfig.buttonResponses,
                    usePolls: localConfig.usePolls // Save Poll Mode setting
                })
            });
            alert('Configuración guardada y sincronizada con el servidor');
        } catch (err) {
            console.error('Error saving to server:', err);
            alert('Error al sincronizar con el servidor');
        }
    };

    // Placeholder actions
    const handlePause = () => setBotState(prev => prev === 'active' ? 'paused' : 'active');
    const handleLogout = () => {
        if (confirm("¿Estás seguro de desconectar el bot?")) handleInitialize();
    };

    const formatUptime = (seconds) => {
        const h = Math.floor(seconds / 3600);
        const m = Math.floor((seconds % 3600) / 60);
        return `${h}h ${m}m`;
    };

    const handleAddOption = () => {
        const currentKeys = Object.keys(localConfig.buttonResponses || {});
        const nextNum = currentKeys.length > 0 ? Math.max(...currentKeys.map(k => parseInt(k) || 0)) + 1 : 1;
        setLocalConfig(prev => ({
            ...prev,
            buttonResponses: { ...prev.buttonResponses, [nextNum]: '' }
        }));
    };

    const handleDeleteOption = (key) => {
        if (confirm(`¿Eliminar opción ${key}?`)) {
            const newResponses = { ...localConfig.buttonResponses };
            delete newResponses[key];
            setLocalConfig(prev => ({ ...prev, buttonResponses: newResponses }));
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
                    <button onClick={handleSave} className="btn-primary flex items-center gap-2 py-2">
                        <Save size={16} /> Guardar Todo
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                <div className="lg:col-span-1 space-y-2">
                    {[
                        { id: 'whatsapp', label: 'Conexión y Estado', icon: QrCode },
                        { id: 'ai_config', label: 'Personalidad IA', icon: Bot },
                        { id: 'buttons_config', label: 'Config. Botones', icon: MessageSquare },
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
                    {/* WHATSAPP TAB */}
                    {activeTab === 'whatsapp' && (
                        <div className="space-y-8 animate-in slide-in-from-right-4 duration-300">
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-4 bg-white/5 rounded-2xl border border-white/10">
                                <button onClick={handleInitialize} disabled={isRefreshing} className="flex flex-col items-center justify-center gap-2 p-4 rounded-xl hover:bg-white/5 transition-colors text-slate-300 hover:text-white">
                                    <RefreshCcw size={24} className={isRefreshing ? 'animate-spin' : ''} />
                                    <span className="text-xs font-bold uppercase">Reiniciar</span>
                                </button>
                                <button onClick={handlePause} className={`flex flex-col items-center justify-center gap-2 p-4 rounded-xl transition-colors ${botState === 'paused' ? 'bg-yellow-500/20 text-yellow-400' : 'text-slate-300 hover:bg-white/5'}`}>
                                    {botState === 'paused' ? <PlayCircle size={24} /> : <PauseCircle size={24} />}
                                    <span className="text-xs font-bold uppercase">{botState === 'paused' ? 'Reanudar' : 'Pausar Bot'}</span>
                                </button>
                                <button onClick={handleLogout} className="flex flex-col items-center justify-center gap-2 p-4 rounded-xl hover:bg-red-500/10 transition-colors text-slate-300 hover:text-red-400">
                                    <LogOut size={24} />
                                    <span className="text-xs font-bold uppercase">Desconectar</span>
                                </button>
                                <div className="flex flex-col items-center justify-center gap-2 p-4 border-l border-white/10">
                                    <div className={`w-3 h-3 rounded-full ${wsStatus.status === 'CONNECTED' ? 'bg-green-500 shadow-lg shadow-green-500/50' : 'bg-red-500'}`}></div>
                                    <span className="text-xs font-bold uppercase text-slate-400">{wsStatus.status}</span>
                                </div>
                            </div>
                            <div className="flex flex-col items-center justify-center space-y-6 pt-8">
                                <div className="relative bg-white p-4 rounded-3xl shadow-2xl">
                                    <div className="w-64 h-64 bg-white flex items-center justify-center rounded-2xl overflow-hidden border-2 border-slate-100">
                                        {wsStatus.status === 'CONNECTED' ? (
                                            <div className="text-center p-6 text-slate-900">
                                                <CheckCircle2 size={80} className="text-green-500 mx-auto mb-6" />
                                                <p className="font-bold text-xl">Sistema Operativo</p>
                                            </div>
                                        ) : wsStatus.qr ? (
                                            <img src={wsStatus.qr} alt="WhatsApp QR" className="w-full h-full object-contain" />
                                        ) : (
                                            <div className="text-center p-6 text-slate-400">
                                                <QrCode size={48} className="mx-auto mb-4 opacity-20" />
                                                <p className="text-xs font-bold uppercase tracking-widest">Esperando...</p>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* AI CONFIG TAB */}
                    {activeTab === 'ai_config' && (
                        <div className="space-y-6 animate-in slide-in-from-right-4 duration-300">
                            <div className="space-y-4">
                                <label className="text-sm font-bold text-slate-400 uppercase tracking-wider">Nombre del Bot</label>
                                <input
                                    type="text"
                                    value={localConfig.botName}
                                    onChange={(e) => setLocalConfig({ ...localConfig, botName: e.target.value })}
                                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-accent-magenta/50"
                                />
                            </div>
                            <div className="space-y-4">
                                <label className="text-sm font-bold text-slate-400 uppercase tracking-wider">System Prompt (Personalidad)</label>
                                <textarea
                                    rows={6}
                                    value={localConfig.persona}
                                    onChange={(e) => setLocalConfig({ ...localConfig, persona: e.target.value })}
                                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-accent-magenta/50 resize-none text-sm"
                                />
                            </div>
                            <div className="space-y-4">
                                <div className="flex items-center gap-2 mb-2">
                                    <Lock size={16} className="text-red-400" />
                                    <label className="text-sm font-bold text-red-400 uppercase tracking-wider">Prompt de Seguridad (Reglas)</label>
                                </div>
                                <textarea
                                    rows={4}
                                    value={localConfig.securityPrompt}
                                    onChange={(e) => setLocalConfig({ ...localConfig, securityPrompt: e.target.value })}
                                    className="w-full bg-red-500/5 border border-red-500/20 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-red-500/50 resize-none text-sm placeholder-red-500/30"
                                    placeholder="Ej: No realizar reembolsos sin autorización. No hablar de política."
                                />
                            </div>
                        </div>
                    )}

                    {/* BUTTONS CONFIG TAB */}
                    {activeTab === 'buttons_config' && (
                        <div className="space-y-6 animate-in slide-in-from-right-4 duration-300">

                            {/* Polls / Buttons Mode Toggle */}
                            <div className="bg-white/5 p-4 rounded-xl border border-white/5 flex items-center justify-between mb-6">
                                <div>
                                    <label className="text-sm font-bold text-white block">Modo de Menú Interactivo</label>
                                    <p className="text-xs text-slate-400">Usa "Encuestas" para dar botones clicables (Más confiable).</p>
                                </div>
                                <button
                                    onClick={() => setLocalConfig(prev => ({ ...prev, usePolls: !prev.usePolls }))}
                                    className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${localConfig.usePolls ? 'bg-green-500/20 text-green-400 border border-green-500/50' : 'bg-white/5 text-slate-400 border border-white/10'}`}
                                >
                                    {localConfig.usePolls ? '✅ Encuestas (Polls) Activadas' : '📄 Solo Texto Classico'}
                                </button>
                            </div>

                            {/* Init Message Config */}
                            <div className="space-y-2 bg-accent-magenta/5 p-4 rounded-xl border border-accent-magenta/20">
                                <label className="text-sm font-bold text-accent-magenta uppercase tracking-wider block mb-2">Saludo / Menú Principal</label>
                                <p className="text-xs text-slate-400 mb-2">Este mensaje se envía al iniciar el modo botones y cuando el usuario escribe "0".</p>
                                <textarea
                                    rows={5}
                                    value={localConfig.menuMessage || ''}
                                    onChange={(e) => setLocalConfig({ ...localConfig, menuMessage: e.target.value })}
                                    className="w-full bg-black/20 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-accent-magenta/50 resize-none text-sm"
                                    placeholder="Hola, selecciona una opción:\n1. Ventas\n2. Soporte..."
                                />
                            </div>

                            <div className="flex justify-between items-center mb-4 border-b border-white/10 pb-4 pt-4">
                                <h3 className="text-xl font-bold text-white">Opciones del Menú</h3>
                                <button
                                    onClick={handleAddOption}
                                    className="btn-primary text-xs py-2 px-3 flex items-center gap-2"
                                >
                                    <Plus size={14} /> Nueva Opción
                                </button>
                            </div>

                            <div className="grid grid-cols-1 gap-6 max-h-[400px] overflow-y-auto pr-2">
                                {/* Option 0 (Read Only Info) */}
                                <div className="space-y-2 relative group bg-white/5 p-4 rounded-xl border border-white/5 opacity-75">
                                    <div className="flex justify-between items-center mb-2">
                                        <label className="text-sm font-bold text-slate-400 uppercase tracking-wider">Opción 0 (Reservada)</label>
                                    </div>
                                    <div className="text-xs text-slate-500 italic bg-black/20 p-3 rounded-lg border border-white/5">
                                        Volver al Saludo/Menú Principal (Configurada automáticamente por el sistema)
                                    </div>
                                </div>

                                {Object.keys(localConfig.buttonResponses || {}).map((opt, idx) => (
                                    <div key={idx} className="space-y-3 relative group bg-white/5 p-4 rounded-xl border border-white/5 hover:border-white/10 transition-all">
                                        <div className="flex justify-between items-center gap-4">
                                            {/* Key/Label Editor */}
                                            <div className="flex-1">
                                                <label className="text-[10px] text-accent-magenta uppercase tracking-wider font-bold mb-1 block">
                                                    Texto del Botón / Opción
                                                </label>
                                                <input
                                                    type="text"
                                                    value={opt}
                                                    onChange={(e) => {
                                                        const newKey = e.target.value;
                                                        if (!newKey) return;
                                                        const newResponses = { ...localConfig.buttonResponses };
                                                        const content = newResponses[opt];
                                                        delete newResponses[opt];
                                                        newResponses[newKey] = content;
                                                        setLocalConfig({ ...localConfig, buttonResponses: newResponses });
                                                    }}
                                                    className="w-full bg-black/40 border border-white/10 rounded px-3 py-2 text-white text-sm focus:border-accent-magenta/50 outline-none font-bold"
                                                    placeholder="Ej: 1, o '🤖 Ventas'"
                                                />
                                            </div>

                                            <button
                                                onClick={() => handleDeleteOption(opt)}
                                                className="text-slate-500 hover:text-red-400 transition-colors p-2 bg-black/20 rounded hover:bg-black/40"
                                                title="Eliminar opción"
                                            >
                                                <Trash2 size={16} />
                                            </button>
                                        </div>

                                        <div>
                                            <label className="text-[10px] text-slate-400 uppercase tracking-wider font-bold mb-1 block">
                                                Respuesta del Bot
                                            </label>
                                            <textarea
                                                rows={3}
                                                value={localConfig.buttonResponses?.[opt] || ''}
                                                onChange={(e) => setLocalConfig({
                                                    ...localConfig,
                                                    buttonResponses: { ...localConfig.buttonResponses, [opt]: e.target.value }
                                                })}
                                                className="w-full bg-black/20 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-accent-magenta/50 resize-none text-sm"
                                                placeholder={`Respuesta automática cuando el usuario elija "${opt}"...`}
                                            />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* STATS TAB */}
                    {activeTab === 'stats' && (
                        <div className="animate-in slide-in-from-right-4 duration-300 space-y-6">
                            <h3 className="text-xl font-bold text-white mb-6">Métricas en Tiempo Real</h3>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="p-6 bg-white/5 rounded-2xl border border-white/10">
                                    <div className="text-slate-400 text-xs uppercase font-bold tracking-wider mb-2">Mensajes Recibidos</div>
                                    <div className="text-4xl font-black text-white">{stats.messagesReceived}</div>
                                </div>
                                <div className="p-6 bg-white/5 rounded-2xl border border-white/10">
                                    <div className="text-slate-400 text-xs uppercase font-bold tracking-wider mb-2">Mensajes Enviados</div>
                                    <div className="text-4xl font-black text-accent-magenta">{stats.messagesSent}</div>
                                </div>
                                <div className="p-6 bg-white/5 rounded-2xl border border-white/10">
                                    <div className="text-slate-400 text-xs uppercase font-bold tracking-wider mb-2">Leads Capturados</div>
                                    <div className="text-4xl font-black text-blue-400">{stats.leadsCaptured}</div>
                                </div>
                                <div className="p-6 bg-white/5 rounded-2xl border border-white/10">
                                    <div className="text-slate-400 text-xs uppercase font-bold tracking-wider mb-2">Tiempo Activo</div>
                                    <div className="text-2xl font-bold text-green-400">{formatUptime(stats.uptime)}</div>
                                </div>
                            </div>
                            <p className="text-xs text-slate-500 text-center mt-8">Las estadísticas se reinician al reiniciar el contenedor.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default RealAdminPanel;
