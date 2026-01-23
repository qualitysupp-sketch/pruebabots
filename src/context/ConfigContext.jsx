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
            usePolls: true,
            menuMessage: '🚀 *Bienvenido a Faciltech*\\n_Expertos en Automatización & IA_\\n\\n¿Qué solución buscas para tu negocio?',
            buttonResponses: {
                '🤖 Chatbots IA': '🤖 *Chatbots con Inteligencia Artificial*\\n\\nOlvídate de los flujos rígidos. Nuestros bots con GPT-4:\\n✅ Entienden notas de voz y contexto.\\n✅ Califican leads automáticamente.\\n✅ Agendan citas en tu calendario.\\n\\n_¿Listo para transformar tu atención?_\\nEscribe *4* para agendar una demo.',
                '⚡ Automatización': '⚡ *Automatización de Procesos (n8n)*\\n\\nConectamos tus herramientas favoritas:\\n🔗 WhatsApp + CRM + Email\\n🔗 Facturación automática\\n🔗 Reportes en tiempo real\\n\\nAhorra hasta 20 horas semanales.\\n\\nEscribe *4* para un diagnóstico gratuito.',
                '💻 Desarrollo Web': '💻 *Desarrollo Web de Alto Impacto*\\n\\nNo hacemos simples páginas, creamos máquinas de ventas:\\n🚀 Diseño Ultra-Rápido\\n📱 100% Móvil Friendly\\n🔍 Optimizado para SEO y Conversión\\n\\nEscribe *4* para cotizar tu proyecto.',
                '📅 Agendar Demo': '📅 *Agendar Consultoría Gratuita*\\n\\nAnalicemos tu negocio en una llamada de 15 minutos.\\n\\nReserva aquí tu espacio:\\n👉 https://calendly.com/faciltech/demo-gratis\\n\\n_¡Date prisa, cupos limitados esta semana!_',
                '👤 Hablar con Humano': '👤 *Contacto Humano*\\n\\nEntendido. He notificado a un asesor senior.\\n\\nEn breves momentos te escribiremos por este medio para resolver tus dudas específicas.\\n\\n_Tiempo espera estimado: 5-10 min_'
            },
            leads: [
                { id: 1, name: 'Empresa Constructora del Norte', phone: '+52 866 123 4567', status: 'Cita Agendada', service: 'Automatización n8n', date: '2026-01-22' },
                { id: 2, name: 'Clínica Dental San José', phone: '+52 866 987 6543', status: 'Interesado', service: 'Bot Inteligente', date: '2026-01-23' }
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
