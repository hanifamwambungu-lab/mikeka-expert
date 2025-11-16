import { Link } from 'react-router-dom';
import { useState } from 'react';
import logo2 from '../assets/1logowhite.png';
import logo from '../assets/3logovec.png';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-gradient-to-r from-black to-purple-500 border-b border-electric-blue/20 sticky top-0 z-40 backdrop-blur-sm">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-start items-center h-16 w-full">
          <Link to="/" className="inline-flex items-center gap-3 h-16 flex-none mr-6">
            <img src={logo2} alt="Mikeka Expert Text" className="h-24 w-auto object-contain" />
            <img src={logo} alt="Mikeka Expert Logo" className="h-full w-auto object-contain" />
            <span className="sr-only">Mikeka Expert</span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center ml-auto pr-4">
            <div className="flex items-center space-x-4 text-base md:text-lg mr-6">
              <Link to="/" className="text-gray-300 hover:text-electric-blue transition-colors text-base md:text-lg font-medium px-2 whitespace-nowrap">
                Nyumbani
              </Link>
              <Link to="/predictions" className="text-gray-300 hover:text-electric-blue transition-colors text-base md:text-lg font-medium px-2 whitespace-nowrap">
                Utabiri
              </Link>
              <Link to="/premium" className="text-gray-300 hover:text-electric-blue transition-colors text-base md:text-lg font-medium px-2 whitespace-nowrap">
                Premium
              </Link>
              <Link to="/articles" className="text-gray-300 hover:text-electric-blue transition-colors text-base md:text-lg font-medium px-2 whitespace-nowrap">
                Makala
              </Link>
              <Link to="/admin" className="text-gray-300 hover:text-electric-blue transition-colors text-base md:text-lg font-medium px-2 whitespace-nowrap">
                Admin
              </Link>
            </div>
            <div className="flex items-center space-x-4">
              <Link
                to="/register"
                className="bg-white text-electric-blue px-4 py-2 rounded-lg font-semibold transition-all duration-300 text-sm md:text-base border border-transparent hover:opacity-95"
              >
                Jiunge
              </Link>
              <Link
                to="/signin"
                className="bg-orange-500 text-white px-4 py-2 rounded-lg font-semibold transition-all duration-300 text-sm md:text-base hover:brightness-95"
              >
                Ingia
              </Link>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-white"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden py-4 space-y-3">
            <Link to="/" onClick={() => setIsOpen(false)} className="block text-gray-300 hover:text-electric-blue transition-colors text-lg">
              Nyumbani
            </Link>
            <Link to="/predictions" onClick={() => setIsOpen(false)} className="block text-gray-300 hover:text-electric-blue transition-colors text-lg">
              Utabiri
            </Link>
            <Link to="/premium" onClick={() => setIsOpen(false)} className="block text-gray-300 hover:text-electric-blue transition-colors text-lg">
              Premium
            </Link>
            <Link to="/articles" onClick={() => setIsOpen(false)} className="block text-gray-300 hover:text-electric-blue transition-colors text-lg">
              Makala
            </Link>
            <Link to="/admin" onClick={() => setIsOpen(false)} className="block text-gray-300 hover:text-electric-blue transition-colors text-lg">
              Admin
            </Link>
            <Link
              to="/register"
              onClick={() => setIsOpen(false)}
              className="block w-full bg-white text-electric-blue px-6 py-2 rounded-lg font-semibold transition-all duration-300 text-center"
            >
              Jiunge
            </Link>
            <Link
              to="/signin"
              onClick={() => setIsOpen(false)}
              className="block w-full bg-orange-500 text-white px-6 py-2 rounded-lg font-semibold transition-all duration-300 text-center"
            >
              Ingia
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;

