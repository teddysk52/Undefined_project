import { Bubbles, House, LayoutDashboard, Video } from "lucide-react";

const Header:React.FC<{}> = () => {
    return (
        <header className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-white/80 border-b border-gray-100">
            <div className="max-w-7xl mx-auto px-6 py-4">
                <div className="flex items-center justify-between">
                    {/* Logo */}
                    <div className="flex items-center gap-3">
                        <img src="/skolnik.png" alt="Školník" className="h-10 w-auto" />
                        <h1 className="text-xl font-bold text-gray-800" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                            Školník
                        </h1>
                    </div>

                    {/* Navigation */}
                    <nav className="hidden md:flex items-center gap-1">
                        <MenuItem label="Domů" href="/" icon={<House size={18} />} />
                        <MenuItem label="AI Chat" href="/ai-chat" icon={<Bubbles size={18} />} />
                        <MenuItem label="Video Chat" href="/contact" icon={<Video size={18} />} />
                        <MenuItem label="Přehled" href="/overview" icon={<LayoutDashboard size={18} />} />
                    </nav>

                    {/* CTA Button */}
                    <div className="flex items-center gap-3">
                        <button className="px-5 py-2 bg-[#86BC25] text-white rounded-lg font-semibold hover:bg-[#75a620] transition-all duration-200 shadow-sm hover:shadow-md" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                            Začít
                        </button>
                    </div>
                </div>
            </div>
        </header>
    );
}

const MenuItem:React.FC<{label:string, href:string, icon: React.ReactNode}> = ({label, href, icon}) => {
    return (
        <a 
            href={href} 
            className="flex items-center gap-2 px-3 py-2 rounded-lg text-gray-600 hover:text-[#86BC25] hover:bg-gray-50 transition-all duration-200 font-medium"
            style={{ fontFamily: 'Montserrat, sans-serif' }}
        >
            {icon}
            <span className="text-sm">{label}</span>
        </a>
    );
}

export default Header;