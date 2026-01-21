import React, { useState } from 'react';
import { Calendar as CalendarIcon, Users, Clock, Search, Filter, MoreVertical, Plus, ChevronLeft, ChevronRight, CheckCircle2, Zap, Bot as BotIcon } from 'lucide-react';
import { format, startOfMonth, endOfMonth, startOfWeek, endOfWeek, eachDayOfInterval, isSameMonth, isSameDay, addMonths, subMonths } from 'date-fns';
import { es } from 'date-fns/locale';
import { motion } from 'framer-motion';
import { useConfig } from '../context/ConfigContext';

const CRMDashboard = () => {
    const { config } = useConfig();
    const [currentDate, setCurrentDate] = useState(new Date());

    const clients = config.leads;

    const renderCalendar = () => {
        const monthStart = startOfMonth(currentDate);
        const monthEnd = endOfMonth(monthStart);
        const startDate = startOfWeek(monthStart);
        const endDate = endOfWeek(monthEnd);
        const days = eachDayOfInterval({ start: startDate, end: endDate });

        return (
            <div className="grid grid-cols-7 gap-px bg-white/10 border border-white/10 rounded-xl overflow-hidden shadow-2xl">
                {['Dom', 'Lun', 'Mar', 'Mie', 'Jue', 'Vie', 'Sab'].map((d) => (
                    <div key={d} className="bg-white/5 p-2 text-center text-[10px] font-black uppercase tracking-widest text-slate-500 border-b border-white/10">
                        {d}
                    </div>
                ))}
                {days.map((day, idx) => {
                    const hasEvent = clients.some(c => isSameDay(new Date(c.date), day));
                    return (
                        <div
                            key={idx}
                            className={`min-h-[70px] p-2 bg-slate-900/40 transition-all hover:bg-white/5 relative ${!isSameMonth(day, monthStart) ? 'opacity-10' : ''
                                }`}
                        >
                            <span className={`text-[10px] font-bold ${isSameDay(day, new Date()) ? 'bg-accent-magenta text-white px-1.5 py-0.5 rounded' : 'text-slate-500'}`}>
                                {format(day, 'd')}
                            </span>
                            {hasEvent && (
                                <div className="mt-2">
                                    <div className="w-1.5 h-1.5 bg-accent-magenta rounded-full shadow-[0_0_8px_rgba(157,60,140,0.8)]"></div>
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>
        );
    };

    return (
        <div className="space-y-10">
            {/* Metrics Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                    { label: 'Proyectos Activos', value: '12', icon: Zap, color: 'text-yellow-400' },
                    { label: 'Leads de hoy', value: clients.length.toString(), icon: Users, color: 'text-blue-400' },
                    { label: 'Bots online', value: '95', icon: BotIcon, color: 'text-green-400' },
                    { label: 'Automatizaciones', value: '164', icon: CheckCircle2, color: 'text-accent-magenta' },
                ].map((stat, i) => (
                    <motion.div
                        key={i}
                        whileHover={{ y: -5, scale: 1.02 }}
                        className="glass-card p-6 border-white/5 flex flex-col justify-between"
                    >
                        <div className="flex items-center justify-between mb-4">
                            <div className={`p-3 rounded-2xl bg-white/5 ${stat.color}`}>
                                <stat.icon size={20} />
                            </div>
                            <span className="text-xs font-bold text-green-400">+14%</span>
                        </div>
                        <div>
                            <p className="text-slate-500 text-[10px] font-black uppercase tracking-[0.1em]">{stat.label}</p>
                            <h2 className="text-3xl font-black mt-1 text-white">{stat.value}</h2>
                        </div>
                    </motion.div>
                ))}
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
                {/* Table Section */}
                <div className="xl:col-span-2 glass-card border-white/5 shadow-2xl overflow-hidden">
                    <div className="p-8 border-b border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
                        <div>
                            <h3 className="text-xl font-bold text-white flex items-center gap-2">
                                <Users size={24} className="text-accent-magenta" /> Tráfico de Clientes Recientes
                            </h3>
                            <p className="text-sm text-slate-500 mt-1">Gestiona los prospectos generados por tu bot en tiempo real.</p>
                        </div>
                        <div className="flex gap-3 w-full sm:w-auto">
                            <div className="relative flex-1 sm:flex-none">
                                <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                                <input type="text" placeholder="Buscar prospecto..." className="w-full sm:w-64 bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-2 text-sm focus:border-accent-magenta/40 outline-none transition-all" />
                            </div>
                        </div>
                    </div>

                    <div className="overflow-x-auto px-4 pb-4">
                        <table className="w-full text-left">
                            <thead>
                                <tr className="text-slate-500 text-[10px] font-black uppercase tracking-[0.2em] border-b border-white/5">
                                    <th className="px-6 py-5">Cliente / Empresa</th>
                                    <th className="px-6 py-5">Servicio Interés</th>
                                    <th className="px-6 py-5">Estado</th>
                                    <th className="px-6 py-5 text-right">Acción</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-white/5">
                                {clients.map((client) => (
                                    <tr key={client.id} className="hover:bg-white/5 transition-all group border-transparent hover:border-accent-magenta/10 border-l-2">
                                        <td className="px-6 py-5">
                                            <div className="font-bold text-white text-sm">{client.name}</div>
                                            <div className="text-[10px] text-slate-500 font-medium">{client.phone}</div>
                                        </td>
                                        <td className="px-6 py-5">
                                            <span className="text-xs text-slate-300 font-semibold bg-white/5 px-3 py-1.5 rounded-lg border border-white/10">
                                                {client.service}
                                            </span>
                                        </td>
                                        <td className="px-6 py-5">
                                            <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-[10px] font-black uppercase tracking-tighter shadow-sm ${client.status === 'Cita Agendada' ? 'bg-green-500/10 text-green-400 border border-green-500/20' :
                                                    client.status === 'Interesado' ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20' :
                                                        'bg-slate-500/10 text-slate-400 border border-slate-500/20'
                                                }`}>
                                                <span className="w-1.5 h-1.5 rounded-full bg-current"></span>
                                                {client.status}
                                            </div>
                                        </td>
                                        <td className="px-6 py-5 text-right">
                                            <button className="p-2 opacity-30 group-hover:opacity-100 hover:bg-white/10 rounded-xl transition-all">
                                                <MoreVertical size={16} />
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Sidebar Mini-Calendar */}
                <div className="space-y-8">
                    <div className="glass-card p-8 border-white/5 shadow-2xl space-y-8">
                        <div className="flex items-center justify-between">
                            <h4 className="text-xs font-black uppercase tracking-[0.2em] text-slate-400">Consultoría / Citas</h4>
                            <div className="flex gap-2">
                                <button onClick={() => setCurrentDate(subMonths(currentDate, 1))} className="p-1.5 bg-white/5 hover:bg-white/10 rounded-lg transition-all"><ChevronLeft size={16} /></button>
                                <button onClick={() => setCurrentDate(addMonths(currentDate, 1))} className="p-1.5 bg-white/5 hover:bg-white/10 rounded-lg transition-all"><ChevronRight size={16} /></button>
                            </div>
                        </div>

                        <div className="text-center font-bold text-lg text-white capitalize space-y-1">
                            {format(currentDate, 'MMMM yyyy', { locale: es })}
                            <div className="h-0.5 w-12 bg-accent-magenta mx-auto rounded-full"></div>
                        </div>

                        {renderCalendar()}

                        <div className="pt-4 space-y-4">
                            <h5 className="text-[10px] font-black uppercase tracking-widest text-slate-600">Agenda para hoy</h5>
                            <div className="p-4 bg-gradient-to-r from-accent-magenta/10 to-transparent rounded-2xl border-l-2 border-accent-magenta">
                                <div className="text-xs font-bold text-white">Llamada Demo Faciltech</div>
                                <div className="text-[10px] text-slate-500 mt-1">Hoy • Consultoría Estratégica</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CRMDashboard;
