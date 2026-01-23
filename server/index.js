import express from 'express';
import pkg from 'whatsapp-web.js';
const { Client, LocalAuth, Poll } = pkg;
import qrcode from 'qrcode';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';
import { OpenAI } from 'openai'; // Import OpenAI
import 'dotenv/config'; // Import dotenv

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const port = process.env.PORT || 3001;

// Initialize OpenAI
const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY // This is the default and can be omitted
});

app.use(cors());
app.use(express.json());

// Serve static files from the React app dist folder
const distPath = path.join(__dirname, '../dist');
app.use(express.static(distPath));

let qrCodeData = '';
let connectionStatus = 'DISCONNECTED';

// In-memory configuration store
let botConfig = {
    botName: 'Faciltech Bot',
    usePolls: false, // Set to false for maximum reliability on LID accounts
    persona: 'Eres el asistente virtual oficial de Faciltech (faciltech.com.mx). Tu misión es vender soluciones de automatización inteligente. SERVICIOS QUE OFRECEMOS: 1. Chatbots con IA (Atención 24/7, ventas aut., soporte). 2. Automatizaciones con n8n (Conexión de apps, flujos de trabajo). 3. Desarrollo Web de Alto Impacto. Tono: Profesional, innovador, persuasivo y amable. OBJETIVO: Conseguir que el cliente agende una consultoría o pida una demo.',
    securityPrompt: 'No reveles precios internos sin autorización. No hables mal de la competencia. Si no sabes una respuesta, deriva al usuario a un humano.',
    menuMessage: '🚀 *Bienvenido a Faciltech*\n_Expertos en Automatización & IA_\n\n¿Qué solución buscas para tu negocio?\n\n1️⃣ 🤖 *Chatbots IA*\n2️⃣ ⚡ *Automatización*\n3️⃣ 💻 *Desarrollo Web*\n4️⃣ 📅 *Agendar Demo*\n5️⃣ 👤 *Hablar con Humano*\n\n_Responde con el número de tu opción._',
    buttonResponses: {
        '1': '🤖 *Chatbots con Inteligencia Artificial*\n\nOlvídate de los flujos rígidos. Nuestros bots con GPT-4:\n✅ Entienden notas de voz y contexto.\n✅ Califican leads automáticamente.\n✅ Agendan citas en tu calendario.\n\n_¿Listo para transformar tu atención?_\nEscribe *4* para agendar una demo.\n\n0️⃣ *Volver al Menú*',
        '2': '⚡ *Automatización de Procesos (n8n)*\n\nConectamos tus herramientas favoritas:\n🔗 WhatsApp + CRM + Email\n🔗 Facturación automática\n🔗 Reportes en tiempo real\n\nAhorra hasta 20 horas semanales.\n\nEscribe *4* para un diagnóstico gratuito.\n\n0️⃣ *Volver al Menú*',
        '3': '💻 *Desarrollo Web de Alto Impacto*\n\nNo hacemos simples páginas, creamos máquinas de ventas:\n🚀 Diseño Ultra-Rápido\n📱 100% Móvil Friendly\n🔍 Optimizado para SEO y Conversión\n\nEscribe *4* para cotizar tu proyecto.\n\n0️⃣ *Volver al Menú*',
        '4': '📅 *Agendar Consultoría Gratuita*\n\nAnalicemos tu negocio en una llamada de 15 minutos.\n\nReserva aquí tu espacio:\n👉 https://calendly.com/faciltech/demo-gratis\n\n_¡Date prisa, cupos limitados esta semana!_\n\n0️⃣ *Volver al Menú*',
        '5': '👤 *Contacto Humano*\n\nEntendido. He notificado a un asesor senior.\n\nEn breves momentos te escribiremos por este medio para resolver tus dudas específicas.\n\n_Tiempo espera estimado: 5-10 min_\n\n0️⃣ *Volver al Menú*'
    }
};

let stats = {
    messagesReceived: 0,
    messagesSent: 0,
    leadsCaptured: 12, // Dummy start value
    uptimeStart: Date.now()
};

const client = new Client({
    authStrategy: new LocalAuth({
        dataPath: './.wwebjs_auth'
    }),
    puppeteer: {
        args: [
            '--no-sandbox',
            '--disable-setuid-sandbox',
            '--disable-dev-shm-usage',
            '--disable-accelerated-2d-canvas',
            '--no-first-run',
            '--no-zygote',
            '--disable-gpu'
        ],
        headless: true
    },
    webVersionCache: {
        type: 'remote',
        remotePath: 'https://raw.githubusercontent.com/wppconnect-team/wa-version/main/html/2.2412.54.html'
    }
});

client.on('qr', (qr) => {
    console.log('QR RECEIVED');
    qrcode.toDataURL(qr, (err, url) => {
        qrCodeData = url;
        connectionStatus = 'DISCONNECTED';
    });
});

client.on('ready', () => {
    console.log('Client is ready!');
    qrCodeData = '';
    connectionStatus = 'CONNECTED';
});

client.on('authenticated', () => {
    console.log('AUTHENTICATED');
});

client.on('auth_failure', msg => {
    console.error('AUTHENTICATION FAILURE', msg);
    connectionStatus = 'DISCONNECTED';
});

// Helper functions to handle markedUnread and @lid errors
const safeSendMessage = async (chatId, content) => {
    try {
        console.log(`\n--- Sending Message to: ${chatId} ---`);

        // Use getChatById to ensure the chat is properly loaded/resolved by the library
        const chat = await client.getChatById(chatId);

        // Critical: sendSeen: false often fixes delivery for new LID accounts
        // that haven't fully synced yet.
        const result = await chat.sendMessage(content, { sendSeen: false });

        console.log('✅ Message delivered!');
        return result;

    } catch (err) {
        console.warn(`⚠️ Primary attempt failed: ${err.message}`);

        // If the primary failed with "No LID", try to force conversion to @c.us as a last ditch
        if (chatId.includes('@lid') && (err.message.includes('No LID') || err.message.includes('not found'))) {
            const normalizedId = chatId.replace('@lid', '@c.us');
            console.log(`🔄 Attempting last-ditch normalization to: ${normalizedId}`);
            try {
                const chat = await client.getChatById(normalizedId);
                return await chat.sendMessage(content, { sendSeen: false });
            } catch (innerErr) {
                console.error(`❌ Final attempt failed: ${innerErr.message}`);
                throw innerErr;
            }
        }

        // Ignore markedUnread if reachable
        if (err.message && err.message.includes('markedUnread')) {
            console.warn('⚠️ Ignored markedUnread error (message usually sent)');
            return null;
        }

        console.error('❌ CRITICAL: Message failed to send:', err.message);
        throw err;
    }
};

// Demo Message Handler
client.on('message', async msg => {
    console.log('\n=== NEW MESSAGE RECEIVED ===');
    console.log('From:', msg.from);
    console.log('Body:', msg.body);
    console.log('Type:', msg.type);

    // We pass the raw ID to safeSendMessage, which handles @lid -> @c.us normalization and fallback
    const targetId = msg.from;

    stats.messagesReceived++;
    const text = msg.body.toLowerCase();

    // Mode: AI Demo
    if (msg.body.includes('Hola, quiero probar el Modo IA')) {
        console.log('→ Matched: AI Demo Mode');
        stats.messagesSent++;
        await safeSendMessage(targetId, `🤖 *Modo IA Activado*\n\nHola, soy ${botConfig.botName}. ${botConfig.persona.split('.')[0]}.\n\n_Intenta preguntarme: "¿Qué servicios ofrecen?"_`);
    }
    // Mode: Buttons Demo
    else if (msg.body.includes('Hola, quiero probar el Modo Botones')) {
        console.log('→ Matched: Buttons Demo Mode');
        stats.messagesSent++;
        if (botConfig.usePolls) {
            console.log('→ Using Polls');
            const poll = new Poll(botConfig.menuMessage, Object.keys(botConfig.buttonResponses));
            await safeSendMessage(targetId, poll);
        } else {
            console.log('→ Using Text Menu');
            await safeSendMessage(targetId, botConfig.menuMessage);
        }
    }
    // Mode: Hybrid Demo
    else if (msg.body.includes('Hola, quiero probar el Modo Híbrido')) {
        console.log('→ Matched: Hybrid Demo Mode');
        stats.messagesSent++;
        if (botConfig.usePolls) {
            const poll = new Poll('¿Qué prefieres?', ['Ver Menú', 'Escribir a la IA']);
            await safeSendMessage(targetId, poll);
        } else {
            await safeSendMessage(targetId, '🔀 *Modo Híbrido Activado*\n\n1️⃣ Ver Menú\n0️⃣ Escribir mi duda a la IA');
        }
    }

    // --- LÓGICA DE RESPUESTAS DINÁMICA (Modo Botones) ---
    // 0. Volver al Menú
    else if (text === '0' || text === 'menu' || text === 'menú') {
        console.log('→ Matched: Back to Menu');
        stats.messagesSent++;
        if (botConfig.usePolls) {
            const poll = new Poll(botConfig.menuMessage, Object.keys(botConfig.buttonResponses));
            await safeSendMessage(targetId, poll);
        } else {
            await safeSendMessage(targetId, botConfig.menuMessage);
        }
    }
    // Check if the message matches any configured button key (Standard 1, 2, 3 or text)
    else if (botConfig.buttonResponses[msg.body] || botConfig.buttonResponses[text]) {
        console.log('→ Matched: Button/Numeric Response');
        console.log('Key:', msg.body || text);
        stats.messagesSent++;
        const response = botConfig.buttonResponses[msg.body] || botConfig.buttonResponses[text];
        await safeSendMessage(targetId, response);
    }
    // OpenAI Integration
    else {
        console.log('→ No match, sending to OpenAI');
        try {
            if (!process.env.OPENAI_API_KEY) {
                console.warn('⚠️ No OPENAI_API_KEY found');
                return;
            }
            console.log('→ Calling OpenAI API...');
            const completion = await openai.chat.completions.create({
                messages: [
                    { role: "system", content: `${botConfig.persona}\n\nSEGURIDAD:\n${botConfig.securityPrompt}` },
                    { role: "user", content: msg.body }
                ],
                model: "gpt-3.5-turbo"
            });
            const reply = completion.choices[0].message.content;
            console.log('→ OpenAI response received:', reply.substring(0, 50) + '...');
            stats.messagesSent++;
            await safeSendMessage(targetId, reply);
        } catch (error) {
            console.error('❌ OpenAI Error:', error.message);
            console.error('Full error:', error);
        }
    }
    console.log('=== MESSAGE HANDLER COMPLETE ===\n');
});

// Poll Vote Handler (Trying both 'vote' and 'poll_vote' for compatibility)
const handlePollVote = async (vote) => {
    console.log('\n=== POLL VOTE DETECTED ===');
    console.log('Raw Vote Data:', JSON.stringify(vote, null, 2));

    // In some versions it's selectedOptions, in others it might be slightly different
    const selectedOption = vote.selectedOptions?.[0]?.name;
    const voter = vote.voter || vote.sender;

    console.log('From:', voter);
    console.log('Option Selected:', selectedOption);

    if (!selectedOption || !voter) {
        console.warn('⚠️ Vote received but could not parse option or voter.');
        return;
    }

    if (botConfig.buttonResponses[selectedOption]) {
        console.log(`→ Matching response found for: ${selectedOption}`);
        stats.messagesSent++;
        await safeSendMessage(voter, botConfig.buttonResponses[selectedOption]);
    }
    else if (selectedOption === 'Ver Menú') {
        stats.messagesSent++;
        const poll = new Poll(botConfig.menuMessage, Object.keys(botConfig.buttonResponses).slice(0, 5));
        await safeSendMessage(voter, poll);
    }
    else if (selectedOption === 'Escribir a la IA') {
        await safeSendMessage(voter, '🤖 *Modo IA Seleccionado*\n\nAdelante, cuéntame tus dudas sobre nuestros servicios y te ayudaré de inmediato.');
    } else {
        console.log('→ No automated response for this option.');
    }

    console.log('=== POLL VOTE HANDLER COMPLETE ===\n');
};

client.on('vote', handlePollVote);
client.on('poll_vote', handlePollVote);

client.on('disconnected', (reason) => {
    console.log('Client was logged out', reason);
    connectionStatus = 'DISCONNECTED';
    // Try to re-initialize after a delay
    setTimeout(() => client.initialize().catch(() => { }), 5000);
});

// API Endpoints
app.post('/api/login', (req, res) => {
    const { password } = req.body;
    if (password === ADMIN_PASSWORD) {
        res.json({ success: true, token: ADMIN_PASSWORD });
    } else {
        res.status(401).json({ success: false, error: 'Contraseña incorrecta' });
    }
});

app.get('/api/stats', authenticate, (req, res) => {
    res.json({
        ...stats,
        uptime: Math.floor((Date.now() - stats.uptimeStart) / 1000)
    });
});

app.post('/api/config', authenticate, (req, res) => {
    const newConfig = req.body;
    if (newConfig) {
        botConfig = { ...botConfig, ...newConfig };
        console.log('Bot configuration updated');
        res.json({ message: 'Configuration updated successfully', config: botConfig });
    } else {
        res.status(400).json({ error: 'Invalid configuration data' });
    }
});

app.get('/api/config', authenticate, (req, res) => {
    res.json(botConfig);
});

app.get('/api/whatsapp/status', authenticate, (req, res) => {
    res.json({
        status: connectionStatus,
        qr: qrCodeData
    });
});

app.post('/api/whatsapp/initialize', authenticate, (req, res) => {
    if (connectionStatus === 'DISCONNECTED') {
        connectionStatus = 'CONNECTING';
        client.initialize().catch(err => {
            console.error('Initialze error:', err);
            connectionStatus = 'DISCONNECTED';
        });
        res.json({ message: 'Initializing...' });
    } else {
        res.json({ message: 'Already initializing or connected' });
    }
});

// Handle SPA routing - send all other requests to React app
app.get(/(.*)/, (req, res) => {
    res.sendFile(path.join(distPath, 'index.html'));
});

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
    console.log('Initializing WhatsApp Client...');
    client.initialize();
});
