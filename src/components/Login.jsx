import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Lock, ArrowRight, ShieldCheck } from 'lucide-react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Login = () => {
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            const response = await axios.post('/api/login', { password });
            if (response.data.success) {
                localStorage.setItem('adminToken', response.data.token);
                navigate('/admin-privado');
            }
        } catch (err) {
            setError('Acceso denegado. Contraseña incorrecta.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-md mx-auto mt-20">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass-card p-10 border-white/10 relative overflow-hidden"
            >
                {/* Decoration */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-accent-magenta/10 blur-3xl -mr-16 -mt-16"></div>

                <div className="relative z-10 text-center space-y-6">
                    <div className="w-16 h-16 bg-white/5 rounded-2xl border border-white/10 flex items-center justify-center mx-auto">
                        <Lock className="w-8 h-8 text-accent-magenta" />
                    </div>

                    <div>
                        <h2 className="text-3xl font-black text-white italic">Panel Seguro</h2>
                        <p className="text-slate-500 text-sm mt-2">Introduce la clave de administrador para continuar.</p>
                    </div>

                    <form onSubmit={handleLogin} className="space-y-4">
                        <div className="relative">
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="Contraseña secreta"
                                className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-4 text-white placeholder:text-slate-600 focus:outline-none focus:border-accent-magenta/50 transition-all font-mono"
                                required
                            />
                        </div>

                        {error && (
                            <motion.p
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                className="text-rose-500 text-xs font-bold uppercase tracking-wider"
                            >
                                {error}
                            </motion.p>
                        )}

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full btn-primary py-4 flex items-center justify-center gap-2 group disabled:opacity-50"
                        >
                            {loading ? 'Validando...' : 'Entrar al Sistema'}
                            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </button>
                    </form>

                    <div className="pt-4 flex items-center justify-center gap-2 text-slate-600">
                        <ShieldCheck className="w-4 h-4" />
                        <span className="text-[10px] uppercase font-black tracking-widest">Protección Faciltech v2.0</span>
                    </div>
                </div>
            </motion.div>
        </div>
    );
};

export default Login;
