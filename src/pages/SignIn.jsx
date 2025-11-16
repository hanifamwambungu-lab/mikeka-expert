import { useState } from 'react';
import { Link } from 'react-router-dom';

const SignIn = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle sign in logic here
    console.log('Sign in:', formData);
  };

  return (
    <div className="min-h-screen py-12 px-4 flex items-center justify-center">
      <div className="max-w-md w-full">
        <div className="bg-navy/80 backdrop-blur-sm rounded-lg p-8 border border-electric-blue/30 shadow-xl">
          <div className="text-center mb-8">
            <h1 className="text-3xl md:text-4xl font-bold mb-2 text-white">
              Ingia
            </h1>
            <p className="text-gray-300">
              Ingia kwenye akaunti yako ili kuendelea
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
                Barua Pepe au Nambari ya Simu
              </label>
              <input
                type="text"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-navy/50 border border-electric-blue/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-electric-blue focus:ring-2 focus:ring-electric-blue/20 transition-all"
                placeholder="barua@pepe.com au 0712345678"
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
                placeholder="Ingiza nenosiri lako"
              />
            </div>

            <div className="flex items-center justify-between">
              <label className="flex items-center">
                <input
                  type="checkbox"
                  className="w-4 h-4 text-electric-blue bg-navy/50 border-electric-blue/20 rounded focus:ring-electric-blue/20"
                />
                <span className="ml-2 text-sm text-gray-300">Nikumbuke</span>
              </label>
              <Link
                to="/forgot-password"
                className="text-sm text-electric-blue hover:text-blue-400 transition-colors"
              >
                Umesahau nenosiri?
              </Link>
            </div>

            <button
              type="submit"
              className="w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold px-6 py-3 rounded-lg transition-all duration-300"
            >
              Ingia
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-gray-300">
              Huna akaunti?{' '}
              <Link
                to="/register"
                className="text-electric-blue hover:text-blue-400 font-semibold transition-colors"
              >
                Jiunge Sasa
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignIn;

