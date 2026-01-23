import React, { createContext, useContext, useState, useEffect } from 'react';

const ConfigContext = createContext();

export const ConfigProvider = ({ children }) => {
    const [config, setConfig] = useState(() => {
        const saved = localStorage.getItem('faciltech_config');
        return saved ? JSON.parse(saved) : {
            botName: 'Faciltech Bot',
            persona: 'Eres el asistente virtual oficial de Faciltech (faciltech.com.mx). Tu misión es vender soluciones de automatización inteligente. SERVICIOS QUE OFRECEMOS: 1. Chatbots con IA (Atención 24/7, ventas aut., soporte). 2. Automatizaciones con n8n (Conexión de apps, flujos de trabajo). 3. Desarrollo Web de Alto Impacto. Tono: Profesional, innovador, persuasivo y amable. OBJETIVO: Conseguir que el cliente agende una consultoría o pida una demo.',
            aiEnabled: true,
            buttonsEnabled: true,
            activeMode: 'ia',
            leads: [
                { id: 1, name: 'Empresa Constructora del Norte', phone: '+52 866 123 4567', status: 'Cita Agendada', service: 'Automatización n8n', date: '2026-01-22' },
                { id: 2, name: 'Clínica Dental San José', phone: '+52 866 987 6543', status: 'Interesado', service: 'Bot Inteligente', date: '2026-01-23' },
            ]
        };
    });

    useEffect(() => {
        localStorage.setItem('faciltech_config', JSON.stringify(config));
    }, [config]);

    const updateConfig = (newValues) => {
        setConfig(prev => ({ ...prev, ...newValues }));
    };

    const addLead = (lead) => {
        setConfig(prev => ({
            ...prev,
            leads: [lead, ...prev.leads].slice(0, 10) // Keep last 10
        }));
    };

    return (
        <ConfigContext.Provider value={{ config, updateConfig, addLead }}>
            {children}
        </ConfigContext.Provider>
    );
};

export const useConfig = () => useContext(ConfigContext);
