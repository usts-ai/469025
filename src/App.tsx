import React, { useEffect, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const App: React.FC = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.2], [1, 0.8]);

  useEffect(() => {
    gsap.fromTo(
      '.hero-title',
      { opacity: 0, y: 100 },
      {
        opacity: 1,
        y: 0,
        duration: 1.2,
        ease: 'power3.out',
        delay: 0.3,
      }
    );

    gsap.fromTo(
      '.hero-subtitle',
      { opacity: 0, y: 80 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: 'power3.out',
        delay: 0.6,
      }
    );

    gsap.fromTo(
      '.hero-cta',
      { opacity: 0, scale: 0.8 },
      {
        opacity: 1,
        scale: 1,
        duration: 0.8,
        ease: 'back.out(1.7)',
        delay: 1,
      }
    );

    gsap.utils.toArray('.feature-card').forEach((card: any, index: number) => {
      gsap.fromTo(
        card,
        { opacity: 0, y: 80 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: card,
            start: 'top 85%',
            end: 'top 60%',
            toggleActions: 'play none none reverse',
          },
          delay: index * 0.15,
        }
      );
    });

    gsap.utils.toArray('.spa-card').forEach((card: any, index: number) => {
      gsap.fromTo(
        card,
        { opacity: 0, x: index % 2 === 0 ? -100 : 100 },
        {
          opacity: 1,
          x: 0,
          duration: 1.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: card,
            start: 'top 85%',
            end: 'top 60%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    });
  }, []);

  const spas = [
    {
      id: 1,
      name: 'Spa Royal Palace',
      hotel: 'H?tel Royal Palace Paris',
      location: 'Paris, France',
      image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=800',
      price: '89?',
      originalPrice: '180?',
      discount: '-50%',
      rating: 4.9,
      reviews: 342,
      available: 'Aujourd\'hui 14h-18h',
    },
    {
      id: 2,
      name: 'Spa Aqua Serenity',
      hotel: 'Grand H?tel Riviera',
      location: 'Nice, France',
      image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=800',
      price: '75?',
      originalPrice: '150?',
      discount: '-50%',
      rating: 4.8,
      reviews: 287,
      available: 'Demain 10h-14h',
    },
    {
      id: 3,
      name: 'Spa Wellness Luxe',
      hotel: 'Ch?teau de Beauvallon',
      location: 'Lyon, France',
      image: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=800',
      price: '95?',
      originalPrice: '190?',
      discount: '-50%',
      rating: 4.7,
      reviews: 198,
      available: 'Aujourd\'hui 16h-20h',
    },
  ];

  const features = [
    {
      icon: '??',
      title: 'Luxe Accessible',
      description: 'Acc?dez aux meilleurs spas d\'h?tels 5 ?toiles ? des tarifs exclusifs pendant les heures creuses.',
    },
    {
      icon: '?',
      title: 'R?servation Instantan?e',
      description: 'Syst?me de r?servation en temps r?el avec confirmation imm?diate et calendrier dynamique.',
    },
    {
      icon: '??',
      title: 'Paiement S?curis?',
      description: 'Transactions 100% s?curis?es avec Stripe et PayPal pour votre tranquillit? d\'esprit.',
    },
    {
      icon: '??',
      title: 'Offres Exclusives',
      description: 'B?n?ficiez de r?ductions jusqu\'? -50% sur une s?lection de spas haut de gamme.',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white overflow-x-hidden">
      <header className="fixed top-0 left-0 right-0 z-50 bg-slate-900/80 backdrop-blur-xl border-b border-slate-700/50">
        <nav className="container mx-auto px-4 lg:px-8 py-4 flex items-center justify-between">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center space-x-2"
          >
            <div className="w-10 h-10 bg-gradient-to-br from-cyan-400 to-blue-600 rounded-xl flex items-center justify-center">
              <span className="text-2xl">??</span>
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              SpaLuxe
            </span>
          </motion.div>

          <div className="hidden md:flex items-center space-x-8">
            <button className="text-slate-300 hover:text-cyan-400 transition-colors duration-300 bg-transparent border-none cursor-pointer">
              Accueil
            </button>
            <button className="text-slate-300 hover:text-cyan-400 transition-colors duration-300 bg-transparent border-none cursor-pointer">
              Spas
            </button>
            <button className="text-slate-300 hover:text-cyan-400 transition-colors duration-300 bg-transparent border-none cursor-pointer">
              Comment ?a marche
            </button>
            <button className="text-slate-300 hover:text-cyan-400 transition-colors duration-300 bg-transparent border-none cursor-pointer">
              Contact
            </button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-6 py-2 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full font-medium hover:shadow-lg hover:shadow-cyan-500/50 transition-all duration-300"
            >
              R?server
            </motion.button>
          </div>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden text-white focus:outline-none"
          >
            <div className="w-6 h-5 flex flex-col justify-between">
              <span
                className={`w-full h-0.5 bg-white transition-all duration-300 ${
                  menuOpen ? 'rotate-45 translate-y-2' : ''
                }`}
              ></span>
              <span
                className={`w-full h-0.5 bg-white transition-all duration-300 ${
                  menuOpen ? 'opacity-0' : ''
                }`}
              ></span>
              <span
                className={`w-full h-0.5 bg-white transition-all duration-300 ${
                  menuOpen ? '-rotate-45 -translate-y-2' : ''
                }`}
              ></span>
            </div>
          </button>
        </nav>

        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-slate-900 border-t border-slate-700"
          >
            <div className="container mx-auto px-4 py-6 flex flex-col space-y-4">
              <button className="text-slate-300 hover:text-cyan-400 transition-colors bg-transparent border-none cursor-pointer text-left">
                Accueil
              </button>
              <button className="text-slate-300 hover:text-cyan-400 transition-colors bg-transparent border-none cursor-pointer text-left">
                Spas
              </button>
              <button className="text-slate-300 hover:text-cyan-400 transition-colors bg-transparent border-none cursor-pointer text-left">
                Comment ?a marche
              </button>
              <button className="text-slate-300 hover:text-cyan-400 transition-colors bg-transparent border-none cursor-pointer text-left">
                Contact
              </button>
              <button className="px-6 py-2 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full font-medium">
                R?server
              </button>
            </div>
          </motion.div>
        )}
      </header>

      <motion.section
        style={{ opacity, scale }}
        className="relative min-h-screen flex items-center justify-center pt-20 px-4"
      >
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl"></div>
        </div>

        <div className="relative z-10 text-center max-w-5xl mx-auto">
          <h1
            className="hero-title text-5xl md:text-7xl lg:text-8xl font-bold mb-6"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            L&apos;exp?rience spa
            <br />
            <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent">
              r?invent?e
            </span>
          </h1>
          <p className="hero-subtitle text-xl md:text-2xl text-slate-300 mb-10 max-w-3xl mx-auto">
            R?servez les meilleurs spas d&apos;h?tels 5 ?toiles ? prix r?duits pendant les heures creuses.
            Une exp?rience premium ? port?e de main.
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="hero-cta px-10 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full text-lg font-semibold hover:shadow-2xl hover:shadow-cyan-500/50 transition-all duration-300"
          >
            D?couvrir les offres
          </motion.button>

          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
            <motion.div
              whileHover={{ y: -5 }}
              className="text-center"
            >
              <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                50+
              </div>
              <div className="text-slate-400 mt-2">Spas partenaires</div>
            </motion.div>
            <motion.div
              whileHover={{ y: -5 }}
              className="text-center"
            >
              <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                15K+
              </div>
              <div className="text-slate-400 mt-2">Clients satisfaits</div>
            </motion.div>
            <motion.div
              whileHover={{ y: -5 }}
              className="text-center"
            >
              <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                -50%
              </div>
              <div className="text-slate-400 mt-2">R?duction moyenne</div>
            </motion.div>
            <motion.div
              whileHover={{ y: -5 }}
              className="text-center"
            >
              <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                4.9
              </div>
              <div className="text-slate-400 mt-2">Note moyenne</div>
            </motion.div>
          </div>
        </div>

        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
        >
          <div className="w-6 h-10 border-2 border-cyan-400 rounded-full flex items-start justify-center p-2">
            <div className="w-1 h-3 bg-cyan-400 rounded-full"></div>
          </div>
        </motion.div>
      </motion.section>

      <section className="py-20 px-4 relative">
        <div className="container mx-auto max-w-6xl">
          <motion.h2
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-center mb-16"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Pourquoi choisir{' '}
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              SpaLuxe
            </span>
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                whileHover={{ y: -10, scale: 1.02 }}
                className="feature-card bg-gradient-to-br from-slate-800 to-slate-900 p-8 rounded-2xl border border-slate-700 hover:border-cyan-500/50 transition-all duration-300"
              >
                <div className="text-5xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-slate-400 leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-4 relative">
        <div className="container mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2
              className="text-4xl md:text-5xl font-bold mb-4"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Offres exclusives{' '}
              <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                du moment
              </span>
            </h2>
            <p className="text-slate-400 text-lg">
              R?servez maintenant et ?conomisez jusqu&apos;? 50% sur les meilleurs spas
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {spas.map((spa, index) => (
              <motion.div
                key={spa.id}
                whileHover={{ y: -10 }}
                className="spa-card bg-slate-800 rounded-2xl overflow-hidden border border-slate-700 hover:border-cyan-500/50 transition-all duration-300"
              >
                <div className="relative h-64 overflow-hidden group">
                  <img
                    src={spa.image}
                    alt={spa.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 right-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white px-4 py-2 rounded-full font-bold text-sm">
                    {spa.discount}
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-70"></div>
                </div>

                <div className="p-6">
                  <h3 className="text-2xl font-bold mb-2">{spa.name}</h3>
                  <p className="text-slate-400 mb-1">{spa.hotel}</p>
                  <p className="text-cyan-400 text-sm mb-4">?? {spa.location}</p>

                  <div className="flex items-center mb-4">
                    <span className="text-yellow-400 mr-1">?</span>
                    <span className="font-semibold mr-2">{spa.rating}</span>
                    <span className="text-slate-400 text-sm">({spa.reviews} avis)</span>
                  </div>

                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <span className="text-3xl font-bold text-cyan-400">{spa.price}</span>
                      <span className="text-slate-500 line-through ml-2">{spa.originalPrice}</span>
                    </div>
                  </div>

                  <div className="bg-slate-700/50 rounded-lg px-4 py-2 mb-4 text-sm text-cyan-400">
                    ? {spa.available}
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full py-3 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-xl font-semibold hover:shadow-lg hover:shadow-cyan-500/50 transition-all duration-300"
                  >
                    R?server maintenant
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-4 relative">
        <div className="container mx-auto max-w-6xl">
          <div className="bg-gradient-to-br from-cyan-500/10 to-blue-600/10 border border-cyan-500/30 rounded-3xl p-8 md:p-16 text-center">
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-bold mb-6"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Pr?t ? vivre l&apos;exp?rience ?
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
              className="text-slate-300 text-lg md:text-xl mb-10 max-w-2xl mx-auto"
            >
              Inscrivez-vous d?s aujourd&apos;hui et recevez 20? de cr?dit pour votre premi?re r?servation
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              viewport={{ once: true }}
              className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto"
            >
              <input
                type="email"
                placeholder="Votre email"
                className="flex-1 px-6 py-4 bg-slate-800 border border-slate-700 rounded-xl focus:outline-none focus:border-cyan-500 transition-colors"
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-xl font-semibold hover:shadow-xl hover:shadow-cyan-500/50 transition-all duration-300"
              >
                S&apos;inscrire
              </motion.button>
            </motion.div>
          </div>
        </div>
      </section>

      <footer className="bg-slate-900 border-t border-slate-800 py-12 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-cyan-400 to-blue-600 rounded-xl flex items-center justify-center">
                  <span className="text-2xl">??</span>
                </div>
                <span className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                  SpaLuxe
                </span>
              </div>
              <p className="text-slate-400">
                La plateforme n?1 pour r?server les meilleurs spas d&apos;h?tels ? prix r?duits.
              </p>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Navigation</h4>
              <ul className="space-y-2 text-slate-400">
                <li>
                  <button className="hover:text-cyan-400 transition-colors bg-transparent border-none cursor-pointer">
                    Accueil
                  </button>
                </li>
                <li>
                  <button className="hover:text-cyan-400 transition-colors bg-transparent border-none cursor-pointer">
                    Spas
                  </button>
                </li>
                <li>
                  <button className="hover:text-cyan-400 transition-colors bg-transparent border-none cursor-pointer">
                    ? propos
                  </button>
                </li>
                <li>
                  <button className="hover:text-cyan-400 transition-colors bg-transparent border-none cursor-pointer">
                    Contact
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">L?gal</h4>
              <ul className="space-y-2 text-slate-400">
                <li>
                  <button className="hover:text-cyan-400 transition-colors bg-transparent border-none cursor-pointer">
                    Mentions l?gales
                  </button>
                </li>
                <li>
                  <button className="hover:text-cyan-400 transition-colors bg-transparent border-none cursor-pointer">
                    Conditions g?n?rales
                  </button>
                </li>
                <li>
                  <button className="hover:text-cyan-400 transition-colors bg-transparent border-none cursor-pointer">
                    Politique de confidentialit?
                  </button>
                </li>
                <li>
                  <button className="hover:text-cyan-400 transition-colors bg-transparent border-none cursor-pointer">
                    CGV
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Suivez-nous</h4>
              <div className="flex space-x-4">
                <motion.button
                  whileHover={{ y: -3 }}
                  className="w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center hover:bg-cyan-500 transition-colors border-none cursor-pointer"
                >
                  <span>??</span>
                </motion.button>
                <motion.button
                  whileHover={{ y: -3 }}
                  className="w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center hover:bg-cyan-500 transition-colors border-none cursor-pointer"
                >
                  <span>??</span>
                </motion.button>
                <motion.button
                  whileHover={{ y: -3 }}
                  className="w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center hover:bg-cyan-500 transition-colors border-none cursor-pointer"
                >
                  <span>??</span>
                </motion.button>
              </div>
            </div>
          </div>

          <div className="border-t border-slate-800 pt-8 text-center text-slate-400">
            <p>&copy; 2025 SpaLuxe. Tous droits r?serv?s.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
