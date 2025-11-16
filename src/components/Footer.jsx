const Footer = () => {
  const features = [
    '95%+ Usahihi wa Utabiri',
    '10,000+ Watumiaji',
    'Wataalamu wa Soka',
    'Dhamana ya Faida',
  ];

  const navLinks = {
    'Utabiri': ['Utabiri wa Bure', 'Premium', 'VIP', 'Uchambuzi wa Kitaalamu'],
    'Mafunzo': ['Misingi ya Utabiri', 'Mikakati ya Faida', 'Usalama', 'Vidokezo'],
    'Maelezo': ['Kuhusu Sisi', 'Wasiliana Nasi', 'Sera ya Faragha', 'Masharti'],
  };

  const supportLinks = [
    'Msaada wa Kibinafsi',
    'Maswali ya Mara Nyingi',
    'Msaada wa Simu',
  ];

  return (
    <footer className="bg-navy border-t border-electric-blue/20">
      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* About Section */}
          <div>
            <h3 className="text-xl font-bold text-white mb-4">Mikeka Expert</h3>
            <p className="text-gray-400 text-sm leading-relaxed mb-4">
              Tovuti bora ya utabiri wa mpira wa miguu kwa watumiaji wa Tanzania. 
              Pata ushauri wa kitaalamu na bashiri sahihi.
            </p>
            <div className="space-y-2">
              {features.map((feature, index) => (
                <div key={index} className="flex items-center gap-2 text-sm text-gray-300">
                  <span className="text-electric-blue">✓</span>
                  <span>{feature}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation Links */}
          {Object.entries(navLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="text-lg font-semibold text-white mb-4">{category}</h4>
              <ul className="space-y-2">
                {links.map((link, index) => (
                  <li key={index}>
                    <a
                      href="#"
                      className="text-gray-400 hover:text-electric-blue transition-colors text-sm"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Support Section */}
        <div className="border-t border-electric-blue/20 pt-8 mb-8">
          <h4 className="text-lg font-semibold text-white mb-4">Msaada</h4>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {supportLinks.map((link, index) => (
              <a
                key={index}
                href="#"
                className="text-gray-400 hover:text-electric-blue transition-colors text-sm"
              >
                {link}
              </a>
            ))}
          </div>
        </div>

        {/* Contact & Newsletter */}
        <div className="grid md:grid-cols-2 gap-8 border-t border-electric-blue/20 pt-8 mb-8">
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Wasiliana Nasi</h4>
            <div className="space-y-2 text-sm text-gray-400">
              <p className="flex items-center gap-2">
                <span>📞</span>
                <a href="tel:+255753586083" className="hover:text-electric-blue">
                  +255 753586083
                </a>
              </p>
              <p className="flex items-center gap-2">
                <span>📧</span>
                <a href="mailto:info@mikekaexpert.com" className="hover:text-electric-blue">
                  info@mikekaexpert.com
                </a>
              </p>
              <p className="flex items-center gap-2">
                <span>📍</span>
                <span>Dar es Salaam, Tanzania</span>
              </p>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Jiunge na Jarida Letu</h4>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Barua pepe yako"
                className="flex-1 bg-navy/50 border border-electric-blue/30 rounded-lg px-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:border-electric-blue"
              />
              <button className="bg-electric-blue hover:bg-blue-600 text-white font-semibold px-6 py-2 rounded-lg transition-all duration-300">
                Jiunge
              </button>
            </div>
          </div>
        </div>

        {/* Social Media & Copyright */}
        <div className="border-t border-electric-blue/20 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex gap-4">
              <a
                href="#"
                className="w-10 h-10 bg-navy/50 border border-electric-blue/30 rounded-full flex items-center justify-center hover:bg-electric-blue/20 transition-colors"
                aria-label="Facebook"
              >
                <span className="text-electric-blue">f</span>
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-navy/50 border border-electric-blue/30 rounded-full flex items-center justify-center hover:bg-electric-blue/20 transition-colors"
                aria-label="Twitter"
              >
                <span className="text-electric-blue">t</span>
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-navy/50 border border-electric-blue/30 rounded-full flex items-center justify-center hover:bg-electric-blue/20 transition-colors"
                aria-label="Instagram"
              >
                <span className="text-electric-blue">ig</span>
              </a>
            </div>
            <p className="text-gray-400 text-sm text-center">
              © {new Date().getFullYear()} Mikeka Expert. Haki zote zimehifadhiwa.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

