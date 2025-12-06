import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Video, MessageCircle, Sparkles, ArrowRight } from 'lucide-react';

export const Landing = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-gray-50 to-green-50/30">
      
      {/* Hero Section - Full Screen Split */}
      <section className="min-h-screen flex items-center justify-center px-4 pt-20 pb-12">
        <div className="max-w-7xl mx-auto w-full">
          
          {/* Main Title */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#86BC25]/10 border border-[#86BC25]/20 mb-6">
              <Sparkles className="w-4 h-4 text-[#86BC25]" />
              <span className="text-[#86BC25] font-semibold text-sm" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                AI Kariérní Asistent
              </span>
            </div>
            
            <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 mb-4" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              Objevte svou budoucnost
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              Moderní AI platforma pro kariérní poradenství studentů
            </p>
          </motion.div>

          {/* Two Column Cards */}
          <div className="grid lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
            
            {/* Video Chat Card */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              whileHover={{ y: -8, scale: 1.02 }}
              onClick={() => navigate('/contact')}
              className="group relative cursor-pointer"
            >
              {/* Glass Background */}
              <div className="absolute inset-0 bg-white/60 backdrop-blur-xl rounded-3xl border border-white/40 shadow-xl group-hover:shadow-2xl transition-all duration-300" />
              
              {/* Gradient Overlay on Hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#86BC25]/0 via-[#86BC25]/0 to-[#86BC25]/10 opacity-0 group-hover:opacity-100 rounded-3xl transition-opacity duration-300" />
              
              {/* Content */}
              <div className="relative p-10 lg:p-12 flex flex-col items-center text-center h-full min-h-[520px] justify-between">
                
                {/* Icon Container */}
                <div className="flex-1 flex items-center justify-center">
                  <motion.div
                    animate={{ 
                      y: [0, -10, 0],
                      rotate: [0, 2, 0, -2, 0]
                    }}
                    transition={{ 
                      duration: 4,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                    className="relative"
                  >
                    {/* Glow Effect */}
                    <div className="absolute inset-0 bg-[#86BC25]/20 blur-3xl rounded-full" />
                    
                    {/* Icon Box */}
                    <div className="relative bg-gradient-to-br from-white to-gray-50 rounded-2xl p-12 shadow-lg border border-gray-100">
                      <Video className="w-24 h-24 text-[#86BC25]" strokeWidth={1.5} />
                    </div>
                  </motion.div>
                </div>

                {/* Text Content */}
                <div className="space-y-6 w-full">
                  <div>
                    <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-3" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                      Začni online hovor
                    </h2>
                    <p className="text-lg text-gray-600 leading-relaxed" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                      Osobní video konzultace s AI asistentem v reálném čase
                    </p>
                  </div>

                  <button className="w-full px-8 py-4 bg-[#86BC25] text-white rounded-xl font-semibold text-lg hover:bg-[#75a620] transition-all duration-200 shadow-lg hover:shadow-xl flex items-center justify-center gap-2 group-hover:gap-3" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                    Zahájit videohovor
                    <ArrowRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </motion.div>

            {/* AI Chat Card */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              whileHover={{ y: -8, scale: 1.02 }}
              onClick={() => navigate('/ai-chat')}
              className="group relative cursor-pointer"
            >
              {/* Glass Background */}
              <div className="absolute inset-0 bg-white/60 backdrop-blur-xl rounded-3xl border border-white/40 shadow-xl group-hover:shadow-2xl transition-all duration-300" />
              
              {/* Gradient Overlay on Hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#86BC25]/0 via-[#86BC25]/0 to-[#86BC25]/10 opacity-0 group-hover:opacity-100 rounded-3xl transition-opacity duration-300" />
              
              {/* Content */}
              <div className="relative p-10 lg:p-12 flex flex-col items-center text-center h-full min-h-[520px] justify-between">
                
                {/* Icon Container */}
                <div className="flex-1 flex items-center justify-center">
                  <motion.div
                    animate={{ 
                      y: [0, -10, 0],
                      rotate: [0, -2, 0, 2, 0]
                    }}
                    transition={{ 
                      duration: 4,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: 0.5
                    }}
                    className="relative"
                  >
                    {/* Glow Effect */}
                    <div className="absolute inset-0 bg-[#86BC25]/20 blur-3xl rounded-full" />
                    
                    {/* Icon Box */}
                    <div className="relative bg-gradient-to-br from-white to-gray-50 rounded-2xl p-12 shadow-lg border border-gray-100">
                      <MessageCircle className="w-24 h-24 text-[#86BC25]" strokeWidth={1.5} />
                    </div>
                  </motion.div>
                </div>

                {/* Text Content */}
                <div className="space-y-6 w-full">
                  <div>
                    <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-3" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                      Zkus popovídat
                    </h2>
                    <p className="text-lg text-gray-600 leading-relaxed" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                      Inteligentní chat s naším AI kariérním poradcem
                    </p>
                  </div>

                  <button className="w-full px-8 py-4 bg-white text-[#86BC25] border-2 border-[#86BC25] rounded-xl font-semibold text-lg hover:bg-[#86BC25] hover:text-white transition-all duration-200 shadow-lg hover:shadow-xl flex items-center justify-center gap-2 group-hover:gap-3" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                    Spustit AI chat
                    <ArrowRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </motion.div>

          </div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.6 }}
            className="mt-20 grid grid-cols-3 gap-8 max-w-3xl mx-auto"
          >
            <div className="text-center">
              <div className="text-4xl font-bold text-gray-900 mb-2" style={{ fontFamily: 'Montserrat, sans-serif' }}>1000+</div>
              <div className="text-sm text-gray-600" style={{ fontFamily: 'Montserrat, sans-serif' }}>Studentů</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-gray-900 mb-2" style={{ fontFamily: 'Montserrat, sans-serif' }}>98%</div>
              <div className="text-sm text-gray-600" style={{ fontFamily: 'Montserrat, sans-serif' }}>Úspěšnost</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-[#86BC25] mb-2" style={{ fontFamily: 'Montserrat, sans-serif' }}>24/7</div>
              <div className="text-sm text-gray-600" style={{ fontFamily: 'Montserrat, sans-serif' }}>Dostupnost</div>
            </div>
          </motion.div>

        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              Proč zvolit Školník?
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              Moderní AI technologie pro kariérní rozvoj
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: '🎯', title: 'Personalizované doporučení', desc: 'AI analyzuje vaše zájmy pro přesné kariérní doporučení' },
              { icon: '🚀', title: 'Rychlý start', desc: 'Během 5 minut získáte kompletní kariérní plán' },
              { icon: '📊', title: 'Data-driven', desc: 'Využíváme aktuální data z trhu práce' },
              { icon: '💡', title: 'Expertní rady', desc: 'Konkrétní kroky k dosažení vašich cílů' }
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="bg-gradient-to-br from-gray-50 to-white p-8 rounded-2xl border border-gray-100 hover:border-[#86BC25]/30 hover:shadow-lg transition-all"
              >
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-3" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                  {feature.title}
                </h3>
                <p className="text-gray-600" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                  {feature.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-4 bg-gradient-to-br from-[#86BC25]/5 to-green-50/50">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-white/60 backdrop-blur-xl border border-white/40 rounded-3xl p-12 lg:p-16 shadow-xl"
          >
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              Připraveni začít?
            </h2>
            <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              Začněte svou kariérní cestu ještě dnes. Registrace je zdarma.
            </p>
            <button 
              onClick={() => navigate('/login')}
              className="px-10 py-4 bg-[#86BC25] text-white rounded-xl font-semibold text-lg hover:bg-[#75a620] transition-all duration-200 shadow-lg hover:shadow-xl inline-flex items-center gap-2"
              style={{ fontFamily: 'Montserrat, sans-serif' }}
            >
              Začít zdarma
              <ArrowRight className="w-5 h-5" />
            </button>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-3">
            <img src="/skolnik.png" alt="Školník" className="h-10 w-auto" />
            <span className="text-lg font-bold text-gray-900" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              Školník
            </span>
          </div>
          <div className="text-gray-600 text-sm" style={{ fontFamily: 'Montserrat, sans-serif' }}>
            © 2025 Školník. Všechna práva vyhrazena.
          </div>
        </div>
      </footer>

    </div>
  );
};
