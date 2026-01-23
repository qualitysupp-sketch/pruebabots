import { useNavigate } from 'react-router-dom';
import { Bot, LayoutDashboard, Menu, X, Sparkles, Settings, LogOut } from 'lucide-react';

const Navbar = () => {
    const [isOpen, setIsOpen] = React.useState(false);
    const navigate = useNavigate();
    const isAdmin = !!localStorage.getItem('adminToken');

    const links = [
        { to: '/', label: 'Demos de Bots', icon: Bot },
        ...(isAdmin ? [
            { to: '/crm', label: 'CRM / Leads', icon: LayoutDashboard },
            { to: '/admin-privado', label: 'Admin Bot', icon: Settings },
        ] : [
            { to: '/admin', label: 'Admin Bot', icon: Settings },
        ]),
    ];

    const handleLogout = () => {
        localStorage.removeItem('adminToken');
        navigate('/');
        window.location.reload(); // Force refresh to update UI
    };

    return (
        <nav className="glass-nav sticky top-0 z-50 px-6 py-4">
            <div className="max-w-7xl mx-auto flex items-center justify-between">
                <NavLink to="/" className="flex items-center gap-3 group">
                    <div className="bg-white/10 p-1.5 rounded-xl border border-white/10 group-hover:border-white/30 transition-all shadow-inner">
                        <img src="/logo.png" alt="Faciltech Logo" className="w-8 h-8 object-contain" />
                    </div>
                    <div className="flex flex-col">
                        <span className="text-xl font-bold tracking-tight text-white leading-none">
                            FACILTECH
                        </span>
                        <span className="text-[10px] uppercase tracking-[0.2em] text-accent-magenta font-black">
                            Bot Fácil
                        </span>
                    </div>
                </NavLink>

                {/* Desktop Links */}
                <div className="hidden md:flex items-center gap-4 lg:gap-6">
                    {links.map((link) => (
                        <NavLink
                            key={link.to}
                            to={link.to}
                            className={({ isActive }) => `
                flex items-center gap-2 px-4 py-2 rounded-xl transition-all
                ${isActive ? 'bg-white/10 text-white shadow-xl shadow-black/20 border border-white/10' : 'text-slate-400 hover:text-white hover:bg-white/5'}
              `}
                        >
                            {({ isActive }) => (
                                <>
                                    <link.icon size={18} className={isActive ? 'text-accent-magenta' : ''} />
                                    <span className="font-semibold text-sm">{link.label}</span>
                                </>
                            )}
                        </NavLink>
                    ))}
                    {isAdmin && (
                        <button
                            onClick={handleLogout}
                            className="flex items-center gap-2 px-4 py-2 rounded-xl text-rose-400 hover:bg-rose-500/10 transition-all border border-transparent hover:border-rose-500/20 font-semibold text-sm"
                        >
                            <LogOut size={18} />
                            Salir
                        </button>
                    )}
                    <div className="h-6 w-px bg-white/10 mx-2"></div>
                    <a
                        href="https://wa.me/528661736905"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-primary py-2 text-sm flex items-center gap-2"
                    >
                        Hablar con un Experto
                    </a>
                </div>

                {/* Mobile Toggle */}
                <button className="md:hidden text-white p-2" onClick={() => setIsOpen(!isOpen)}>
                    {isOpen ? <X /> : <Menu />}
                </button>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="md:hidden mt-4 bg-[#0a0f1d]/95 backdrop-blur-2xl border border-white/10 rounded-2xl p-6 flex flex-col gap-3 shadow-[0_20px_50px_rgba(0,0,0,0.5)] animate-in slide-in-from-top-4 duration-300">
                    {links.map((link) => (
                        <NavLink
                            key={link.to}
                            to={link.to}
                            onClick={() => setIsOpen(false)}
                            className={({ isActive }) => `
                flex items-center gap-4 px-4 py-4 rounded-xl transition-all
                ${isActive ? 'bg-white/10 text-white border border-white/10' : 'text-slate-400'}
              `}
                        >
                            {({ isActive }) => (
                                <>
                                    <link.icon size={22} className={isActive ? 'text-accent-magenta' : ''} />
                                    <span className="font-bold">{link.label}</span>
                                </>
                            )}
                        </NavLink>
                    ))}
                    <a
                        href="https://wa.me/528661736905"
                        className="btn-primary text-center py-4 mt-2"
                    >
                        Consultoría Gratis
                    </a>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
