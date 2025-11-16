import { useState } from 'react';
import { Link } from 'react-router-dom';

const Register = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle registration logic here
    console.log('Register:', formData);
  };

  return (
    <div className="min-h-screen py-12 px-4 flex items-center justify-center">
      <div className="max-w-md w-full">
        <div className="bg-navy/80 backdrop-blur-sm rounded-lg p-8 border border-electric-blue/30 shadow-xl">
          <div className="text-center mb-8">
            <h1 className="text-3xl md:text-4xl font-bold mb-2 text-white">
              Jiunge
            </h1>
            <p className="text-gray-300">
              Unda akaunti mpya na uanze kupata tips bora
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">
                Jina Kamili
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-navy/50 border border-electric-blue/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-electric-blue focus:ring-2 focus:ring-electric-blue/20 transition-all"
                placeholder="Jina lako kamili"
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
                Barua Pepe
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-navy/50 border border-electric-blue/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-electric-blue focus:ring-2 focus:ring-electric-blue/20 transition-all"
                placeholder="barua@pepe.com"
              />
            </div>

            <div>
              <label htmlFor="phone" className="block text-sm font-medium text-gray-300 mb-2">
                Nambari ya Simu
              </label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-navy/50 border border-electric-blue/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-electric-blue focus:ring-2 focus:ring-electric-blue/20 transition-all"
                placeholder="0712345678"
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-300 mb-2">
                Nenosiri
              </label>
              <input
                type="password"
                id="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-navy/50 border border-electric-blue/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-electric-blue focus:ring-2 focus:ring-electric-blue/20 transition-all"
                placeholder="Angalau herufi 8"
              />
            </div>

            <div>
              <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-300 mb-2">
                Thibitisha Nenosiri
              </label>
              <input
                type="password"
                id="confirmPassword"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-navy/50 border border-electric-blue/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-electric-blue focus:ring-2 focus:ring-electric-blue/20 transition-all"
                placeholder="Ingiza nenosiri tena"
              />
            </div>

            <div className="flex items-start">
              <input
                type="checkbox"
                id="terms"
                required
                className="mt-1 w-4 h-4 text-electric-blue bg-navy/50 border-electric-blue/20 rounded focus:ring-electric-blue/20"
              />
              <label htmlFor="terms" className="ml-2 text-sm text-gray-300">
                Nakubali{' '}
                <Link to="/terms" className="text-electric-blue hover:text-blue-400">
                  Masharti ya Matumizi
                </Link>{' '}
                na{' '}
                <Link to="/privacy" className="text-electric-blue hover:text-blue-400">
                  Sera ya Faragha
                </Link>
              </label>
            </div>

            <button
              type="submit"
              className="w-full bg-white text-electric-blue hover:bg-gray-100 font-semibold px-6 py-3 rounded-lg transition-all duration-300"
            >
              Jiunge Sasa
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-gray-300">
              Tayari una akaunti?{' '}
              <Link
                to="/signin"
                className="text-electric-blue hover:text-blue-400 font-semibold transition-colors"
              >
                Ingia Hapa
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;

