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
