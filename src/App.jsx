import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ConfigProvider } from './context/ConfigContext';
import Navbar from './components/Navbar';
import BotDemo from './components/BotDemo';
import CRMDashboard from './components/CRMDashboard';
import PublicAdminPanel from './components/PublicAdminPanel';
import RealAdminPanel from './components/RealAdminPanel';
import WhatsAppTester from './components/WhatsAppTester';
import Login from './components/Login';
import { motion } from 'framer-motion';
import { Facebook } from 'lucide-react';

const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem('adminToken');
  if (!token) return <Navigate to="/login" replace />;
  return children;
};

function App() {
  return (
    <ConfigProvider>
      <Router>
        <div className="min-h-screen bg-[#0a0f1d] text-slate-200">
          {/* Decorative Background Elements */}
          <div className="fixed inset-0 overflow-hidden pointer-events-none">
            <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] bg-[#2b4e9b]/10 rounded-full blur-[120px]"></div>
            <div className="absolute top-[20%] -right-[10%] w-[30%] h-[30%] bg-[#9d3c8c]/10 rounded-full blur-[120px]"></div>
            <div className="absolute -bottom-[10%] left-[20%] w-[50%] h-[40%] bg-blue-600/5 rounded-full blur-[120px]"></div>
          </div>

          <Navbar />

          <main className="max-w-7xl mx-auto px-6 py-8 relative z-10">
            <Routes>
              <Route path="/" element={
                <div className="space-y-16">
                  <section className="text-center space-y-6 max-w-4xl mx-auto pt-8">
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-4"
                    >
                      <span className="w-2 h-2 bg-accent-magenta rounded-full animate-pulse"></span>
                      <span className="text-[10px] font-black uppercase tracking-widest text-slate-300">El Futuro es Hoy</span>
                    </motion.div>
                    <motion.h1
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="text-5xl md:text-7xl font-black tracking-tighter text-white"
                    >
                      Automatiza con <br />
                      <span className="bg-gradient-to-r from-[#2b4e9b] via-[#9d3c8c] to-[#f43f5e] bg-clip-text text-transparent italic">Bot Fácil</span>
                    </motion.h1>
                    <motion.p
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.1 }}
                      className="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto"
                    >
                      Soluciones avanzadas de IA y n8n diseñadas por Faciltech para escalar tu negocio sin límites.
                    </motion.p>

                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.2 }}
                      className="flex flex-wrap justify-center gap-4 pt-4"
                    >
                      <a href="#demo" className="btn-primary">Probar Bot Demo</a>
                      <a href="https://faciltech.com.mx" className="btn-secondary">Saber Más</a>
                    </motion.div>
                  </section>

                  <div id="demo" className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
                    <motion.div
                      initial={{ opacity: 0, x: -30 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.3 }}
                      className="space-y-6"
                    >
                      <div className="space-y-4">
                        <h2 className="text-3xl font-bold text-white">Prueba nuestra tecnología</h2>
                        <p className="text-slate-400 leading-relaxed">
                          Interactúa con nuestro bot en tiempo real. Activa el <strong>Modo IA</strong> para ver cómo entiende el contexto humano, o el <strong>Modo Botones</strong> para flujos guiados rápidos.
                        </p>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
                          <div className="text-accent-magenta font-bold text-xl mb-1">+90%</div>
                          <div className="text-[10px] uppercase text-slate-500 font-bold tracking-wider">Ahorro en tiempo</div>
                        </div>
                        <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
                          <div className="text-white font-bold text-xl mb-1">24/7</div>
                          <div className="text-[10px] uppercase text-slate-500 font-bold tracking-wider">Atención Continua</div>
                        </div>
                      </div>

                      <div className="p-6 bg-gradient-to-br from-[#2b4e9b]/20 to-transparent rounded-3xl border border-white/5">
                        <blockquote className="text-slate-300 italic text-sm">
                          "La implementación de n8n con Bot Fácil triplicó nuestras ventas en el primer mes."
                        </blockquote>
                        <p className="text-xs text-slate-500 mt-4 font-bold uppercase">— Cliente Satisfecho</p>
                      </div>
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.4 }}
                    >
                      <BotDemo />
                    </motion.div>
                  </div>

                  {/* WhatsApp Live Test Section */}
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="pt-16"
                  >
                    <WhatsAppTester />
                  </motion.div>

                  {/* Sell section */}
                  <section className="glass-card p-12 text-center border-white/5 overflow-hidden relative">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-accent-magenta/20 blur-[80px] -mr-32 -mt-32"></div>
                    <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary-blue/10 blur-[100px] -ml-48 -mb-48"></div>
                    <div className="relative z-10 space-y-8">
                      <h2 className="text-4xl font-black text-white italic">Impulsa tu negocio al siguiente nivel</h2>
                      <p className="text-slate-400 max-w-2xl mx-auto text-lg leading-relaxed">
                        Nuestras landing pages, bots y automatizaciones están diseñadas para convertir visitas en clientes reales de forma automática.
                      </p>
                      <div className="flex flex-wrap justify-center gap-4">
                        <a href="https://wa.me/528661736905" className="btn-primary flex items-center gap-2">
                          Reservar Consultoría
                        </a>
                        <a href="https://faciltech.com.mx" className="btn-secondary">
                          Ver Portafolio
                        </a>
                      </div>
                    </div>
                  </section>
                </div>
              } />
              <Route path="/crm" element={
                <ProtectedRoute>
                  <div className="space-y-8 pt-8">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                      <div>
                        <h1 className="text-4xl font-black text-white tracking-tight">Lead Center <span className="text-accent-magenta italic">Pro</span></h1>
                        <p className="text-slate-400">Tus prospectos de Faciltech capturados por Bot Fácil.</p>
                      </div>
                      <div className="flex items-center gap-4 bg-white/5 px-6 py-3 rounded-2xl border border-white/10">
                        <div className="text-center border-r border-white/10 pr-4">
                          <div className="text-xl font-bold text-white">98%</div>
                          <div className="text-[10px] text-slate-500 uppercase font-black">Satisfacción</div>
                        </div>
                        <div className="text-center">
                          <div className="text-xl font-bold text-accent-magenta">2.4k</div>
                          <div className="text-[10px] text-slate-500 uppercase font-black">Mensajes</div>
                        </div>
                      </div>
                    </div>
                    <CRMDashboard />
                  </div>
                </ProtectedRoute>
              } />
              <Route path="/login" element={<Login />} />
              <Route path="/admin" element={
                <div className="pt-8">
                  <PublicAdminPanel />
                </div>
              } />
              <Route path="/admin-privado" element={
                <ProtectedRoute>
                  <div className="pt-8">
                    <RealAdminPanel />
                  </div>
                </ProtectedRoute>
              } />
            </Routes>
          </main>

          <footer className="mt-32 border-t border-white/5 py-16 px-6 bg-black/40">
            <div className="max-w-7xl mx-auto">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
                <div className="space-y-6">
                  <div className="flex items-center gap-3">
                    <img src="/logo.png" alt="Logo" className="w-10 h-10" />
                    <span className="text-2xl font-black text-white">FACILTECH</span>
                  </div>
                  <p className="text-slate-500 text-sm leading-relaxed">
                    Líderes en automatización inteligente y desarrollo de soluciones digitales de alto impacto para el mercado moderno.
                  </p>
                </div>
                <div className="space-y-6">
                  <h4 className="text-white font-bold uppercase tracking-widest text-xs">Contacto Directo</h4>
                  <ul className="space-y-3 text-sm text-slate-400 font-medium">
                    <li className="flex items-center gap-2">📍 Monclova, Coahuila, México</li>
                    <li className="flex items-center gap-2">📞 +52 866 173 6905</li>
                    <li className="flex items-center gap-2">📧 contacto@faciltech.com.mx</li>
                  </ul>
                </div>
                <div className="space-y-6">
                  <h4 className="text-white font-bold uppercase tracking-widest text-xs">Síguenos</h4>
                  <div className="flex gap-4">
                    <a href="https://www.facebook.com/botfacilmx" target='_blank' rel='noreferrer' className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-blue-600/20 hover:border-blue-600/50 hover:text-blue-500 transition-all cursor-pointer">
                      <Facebook className="w-5 h-5" />
                    </a>
                  </div>
                </div>
              </div>
              <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
                <div className="text-slate-600 text-xs font-bold uppercase tracking-widest">
                  © 2026 Faciltech. Todos los derechos reservados.
                </div>
                <div className="flex gap-8 text-slate-500 text-xs font-bold uppercase">
                  <a href="#" className="hover:text-white transition-colors">Aviso de Privacidad</a>
                  <a href="#" className="hover:text-white transition-colors">Términos del Servicio</a>
                </div>
              </div>
            </div>
          </footer>
        </div>
      </Router>
    </ConfigProvider>
  );
}

export default App;
