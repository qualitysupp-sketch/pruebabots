import express from 'express';
import pkg from 'whatsapp-web.js';
const { Client, LocalAuth } = pkg;
import qrcode from 'qrcode';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const port = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// Serve static files from the React app dist folder
const distPath = path.join(__dirname, '../dist');
app.use(express.static(distPath));

let qrCodeData = '';
let connectionStatus = 'DISCONNECTED';

const client = new Client({
    authStrategy: new LocalAuth({
        dataPath: './.wwebjs_auth'
    }),
    puppeteer: {
        args: ['--no-sandbox', '--disable-setuid-sandbox'],
        headless: true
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

// Demo Message Handler
client.on('message', async msg => {
    const text = msg.body.toLowerCase();

    // Mode: AI Demo
    if (msg.body.includes('Hola, quiero probar el Modo IA')) {
        await msg.reply('🤖 *Modo IA Activado*\n\n¡Hola! Soy tu asistente virtual potenciado por Inteligencia Artificial. Puedo entender el contexto y responder dudas complejas.\n\n_Intenta preguntarme: "¿Qué servicios de automatización ofrecen?"_');
    }
    // Mode: Buttons Demo
    else if (msg.body.includes('Hola, quiero probar el Modo Botones')) {
        await client.sendMessage(msg.from, '🔘 *Modo Botones Activado*\n\nAquí tienes un flujo estructurado para agilizar tu atención. Selecciona una opción:');
        // Note: Real buttons require Business API or specific list messages, using text simulation for demo compatibility
        await client.sendMessage(msg.from, '1️⃣ Ver Soluciones\n2️⃣ Agendar Demo Gratis\n3️⃣ Contactar Humano\n\n_Responde con el número de tu opción_');
    }
    // Mode: Hybrid Demo
    else if (msg.body.includes('Hola, quiero probar el Modo Híbrido')) {
        await msg.reply('🔀 *Modo Híbrido Activado*\n\nCombinamos lo mejor de ambos mundos: rapidez con opciones predefinidas y flexibilidad con IA.\n\n1️⃣ Ver Menú\n0️⃣ Escribir mi duda a la IA');
    }

    // --- LÓGICA DE RESPUESTAS (Modo Botones) ---
    else if (text === '1') {
        await client.sendMessage(msg.from, '🛠️ *Soluciones Faciltech:*\n\n1️⃣ *Chatbots IA:* Atención al cliente y ventas 24/7.\n2️⃣ *n8n Workflows:* Automatiza tus procesos internos.\n3️⃣ *Webs Premium:* Landing pages que convierten.\n\nEscribe *2* para Agendar una Demo Gratuita.');
    }
    else if (text === '2') {
        await client.sendMessage(msg.from, '📅 *Reserva tu Consultoría Gratuita*\n\nDescubre cómo podemos automatizar tu negocio hoy mismo. Elige tu horario aquí:\n\n👉 https://calendly.com/faciltech/consultoria-gratis\n\n_¡Te esperamos!_');
    }
    else if (text === '3') {
        await client.sendMessage(msg.from, '👤 *Atención Humana*\n\nUn asesor ha sido notificado. Te escribirá en breve.\n_(Esta es una demo, nadie real fue notificado)_');
    }

    // Default response for other messages (optional, keep silent or generic for now)
    else if (text === 'ping') {
        await msg.reply('pong');
    }
});

client.on('disconnected', (reason) => {
    console.log('Client was logged out', reason);
    connectionStatus = 'DISCONNECTED';
    // Try to re-initialize after a delay
    setTimeout(() => client.initialize().catch(() => { }), 5000);
});

// API Endpoints
app.get('/api/whatsapp/status', (req, res) => {
    res.json({
        status: connectionStatus,
        qr: qrCodeData
    });
});

app.post('/api/whatsapp/initialize', (req, res) => {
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
});
