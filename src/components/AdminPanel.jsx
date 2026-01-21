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
    Plus,
    CheckCircle2,
    XCircle,
    Loader2
} from 'lucide-react';
import { motion } from 'framer-motion';
import { useConfig } from '../context/ConfigContext';

const AdminPanel = () => {
    const { config, updateConfig } = useConfig();
    const [activeTab, setActiveTab] = useState('config');
    const [localConfig, setLocalConfig] = useState(config);

    // WhatsApp State
    const [wsStatus, setWsStatus] = useState({ status: 'DISCONNECTED', qr: '' });
    const [isRefreshing, setIsRefreshing] = useState(false);

    useEffect(() => {
        let interval;
        if (activeTab === 'whatsapp') {
            fetchStatus();
            interval = setInterval(fetchStatus, 5000);
        }
        return () => clearInterval(interval);
    }, [activeTab]);

    const fetchStatus = async () => {
        try {
            const res = await fetch('http://localhost:3001/api/whatsapp/status');
            const data = await res.json();
            setWsStatus(data);
        } catch (err) {
            console.error('Error fetching status:', err);
        }
    };

    const handleInitialize = async () => {
        setIsRefreshing(true);
        try {
            await fetch('http://localhost:3001/api/whatsapp/initialize', { method: 'POST' });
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

    const stats = [
        { label: 'Conversaciones Hoy', value: '42', trend: '+12%' },
        { label: 'Leads Capturados', value: config.leads.length.toString(), trend: '+5%' },
        { label: 'Tiempo de Respuesta', value: '1.2s', trend: '-0.3s' },
    ];

    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-white flex items-center gap-3">
                        <Settings className="text-accent-magenta" size={32} /> Panel de Control Administrativo
                    </h1>
                    <p className="text-slate-400">Gestiona la personalidad y configuraciones reales de tu bot.</p>
                </div>
                <div className="flex gap-2">
                    <button className="btn-secondary flex items-center gap-2 py-2" onClick={handleInitialize} disabled={isRefreshing}>
                        <RefreshCcw size={16} className={isRefreshing ? 'animate-spin' : ''} /> Reiniciar Bot
                    </button>
                    <button
                        onClick={handleSave}
                        className="btn-primary flex items-center gap-2 py-2"
                    >
                        <Save size={16} /> Guardar Cambios
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                <div className="lg:col-span-1 space-y-2">
                    {[
                        { id: 'config', label: 'Configuración', icon: Bot },
                        { id: 'stats', label: 'Estadísticas', icon: BarChart3 },
                        { id: 'whatsapp', label: 'Conexión WhatsApp', icon: QrCode },
                        { id: 'security', label: 'Seguridad / API', icon: ShieldCheck },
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
                                <label className="text-sm font-bold text-slate-400 uppercase tracking-wider">Personalidad / System Prompt</label>
                                <textarea
                                    rows={5}
                                    value={localConfig.persona}
                                    onChange={(e) => setLocalConfig({ ...localConfig, persona: e.target.value })}
                                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-accent-magenta/50 transition-colors resize-none"
                                />
                                <p className="text-xs text-slate-500 italic">Este prompt define cómo actúa la IA frente a tus clientes.</p>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
                                <div
                                    className="p-4 bg-white/5 rounded-xl border border-white/10 flex items-center justify-between cursor-pointer"
                                    onClick={() => setLocalConfig({ ...localConfig, aiEnabled: !localConfig.aiEnabled })}
                                >
                                    <div className="flex items-center gap-3">
                                        <Zap className={localConfig.aiEnabled ? "text-yellow-400" : "text-slate-600"} size={20} />
                                        <span className="font-semibold">Motor de IA Activo</span>
                                    </div>
                                    <div className={`w-10 h-5 rounded-full relative transition-colors ${localConfig.aiEnabled ? 'bg-accent-magenta' : 'bg-slate-700'}`}>
                                        <div className={`absolute top-0.5 w-4 h-4 bg-white rounded-full transition-all ${localConfig.aiEnabled ? 'right-0.5' : 'left-0.5'}`}></div>
                                    </div>
                                </div>
                                <div
                                    className="p-4 bg-white/5 rounded-xl border border-white/10 flex items-center justify-between cursor-pointer"
                                    onClick={() => setLocalConfig({ ...localConfig, buttonsEnabled: !localConfig.buttonsEnabled })}
                                >
                                    <div className="flex items-center gap-3">
                                        <MessageSquare className={localConfig.buttonsEnabled ? "text-blue-400" : "text-slate-600"} size={20} />
                                        <span className="font-semibold">Botones / Flujos</span>
                                    </div>
                                    <div className={`w-10 h-5 rounded-full relative transition-colors ${localConfig.buttonsEnabled ? 'bg-accent-magenta' : 'bg-slate-700'}`}>
                                        <div className={`absolute top-0.5 w-4 h-4 bg-white rounded-full transition-all ${localConfig.buttonsEnabled ? 'right-0.5' : 'left-0.5'}`}></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {activeTab === 'stats' && (
                        <div className="space-y-8 animate-in slide-in-from-right-4 duration-300">
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                {stats.map((s, i) => (
                                    <div key={i} className="p-6 bg-white/5 border border-white/10 rounded-2xl">
                                        <div className="text-sm text-slate-400 mb-1">{s.label}</div>
                                        <div className="text-3xl font-bold text-white mb-2">{s.value}</div>
                                        <div className={`text-xs font-bold ${s.trend.startsWith('+') ? 'text-green-400' : 'text-red-400'}`}>
                                            {s.trend} desde ayer
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="h-[200px] w-full bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center relative overflow-hidden">
                                <div className="absolute inset-0 flex items-end gap-2 px-8 pb-4">
                                    {[40, 60, 45, 90, 65, 80, 50, 70, 85, 100].map((h, i) => (
                                        <motion.div
                                            key={i}
                                            initial={{ height: 0 }}
                                            animate={{ height: `${h}%` }}
                                            className="flex-1 bg-gradient-to-t from-accent-magenta to-accent-magenta/30 rounded-t-sm"
                                        />
                                    ))}
                                </div>
                                <span className="text-slate-500 uppercase tracking-widest text-xs font-bold relative z-10">Actividad de Mensajería Semanal</span>
                            </div>
                        </div>
                    )}

                    {activeTab === 'whatsapp' && (
                        <div className="flex flex-col items-center justify-center space-y-8 h-full animate-in slide-in-from-right-4 duration-300">
                            <div className="relative group">
                                <div className="absolute -inset-4 bg-accent-magenta/20 blur-xl rounded-full group-hover:bg-accent-magenta/30 transition-all"></div>
                                <div className="relative bg-white p-4 rounded-3xl shadow-2xl">
                                    <div className="w-56 h-56 bg-white flex items-center justify-center rounded-2xl overflow-hidden border-2 border-slate-100">
                                        {wsStatus.status === 'CONNECTED' ? (
                                            <div className="text-center p-6 text-slate-900">
                                                <CheckCircle2 size={64} className="text-green-500 mx-auto mb-4" />
                                                <p className="font-bold">¡Conectado!</p>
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
                                                <p className="text-xs font-bold uppercase tracking-widest">Generando QR...</p>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>

                            <div className="text-center space-y-3">
                                <h3 className="text-xl font-bold text-white">Vincula tu WhatsApp</h3>
                                <p className="text-slate-400 max-w-xs mx-auto text-sm">Escanea el código QR desde tu celular para activar el bot de Faciltech en tu número real.</p>

                                <div className="pt-4 flex flex-col items-center gap-4">
                                    <div className={`flex items-center gap-2 text-xs font-bold uppercase tracking-widest ${wsStatus.status === 'CONNECTED' ? 'text-green-400' :
                                            wsStatus.status === 'CONNECTING' ? 'text-yellow-400' : 'text-red-400'
                                        }`}>
                                        <span className={`w-2 h-2 rounded-full ${wsStatus.status === 'CONNECTED' ? 'bg-green-400' :
                                                wsStatus.status === 'CONNECTING' ? 'bg-yellow-400 animate-pulse' : 'bg-red-400'
                                            }`}></span>
                                        {wsStatus.status === 'CONNECTED' ? 'Bot Activo y Vinculado' :
                                            wsStatus.status === 'CONNECTING' ? 'Estableciendo Conexión...' : 'Desconectado'}
                                    </div>

                                    {wsStatus.status === 'DISCONNECTED' && (
                                        <button
                                            onClick={handleInitialize}
                                            className="px-6 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-xs font-bold text-white transition-all hover:border-accent-magenta/50"
                                        >
                                            Generar Nuevo Código QR
                                        </button>
                                    )}
                                </div>
                            </div>
                        </div>
                    )}

                    {activeTab === 'security' && (
                        <div className="space-y-6 animate-in slide-in-from-right-4 duration-300">
                            <div className="space-y-4">
                                <label className="text-sm font-bold text-slate-400 uppercase tracking-wider">OpenAI API Key</label>
                                <div className="flex gap-2">
                                    <input
                                        type="password"
                                        value="sk-........................482s"
                                        readOnly
                                        className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white font-mono"
                                    />
                                    <button className="px-4 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl transition-colors">
                                        Editar
                                    </button>
                                </div>
                            </div>

                            <div className="space-y-4 pt-4 border-t border-white/5">
                                <h4 className="font-bold text-sm text-slate-400 uppercase">Tokens de Seguridad</h4>
                                <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-xl flex items-center justify-between">
                                    <span className="text-sm font-medium text-red-200">Zona de Riesgo: Regenerar todos los tokens de acceso</span>
                                    <button className="text-xs font-bold text-red-400 uppercase tracking-widest hover:underline">Acceder</button>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default AdminPanel;
