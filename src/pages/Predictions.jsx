import { useState } from 'react';
import TipsCard from '../components/TipsCard';

const Predictions = () => {
  const [activeTab, setActiveTab] = useState('free');

  const longbetMatches = [
    {
      match: 'Tottenham vs Man City',
      prediction: 'Over 2.5 Goals',
      odds: '1.90',
      confidence: 82,
      status: 'Hajaanza',
      kickoffTime: '18:00',
      category: 'Goals',
    },
    {
      match: 'Bayern Munich vs Dortmund',
      prediction: 'BTTS',
      odds: '1.80',
      confidence: 88,
      status: 'Hajaanza',
      kickoffTime: '19:30',
      category: 'BTTS',
    },
    {
      match: 'PSG vs Marseille',
      prediction: 'Win',
      odds: '2.05',
      confidence: 75,
      status: 'Hajaanza',
      kickoffTime: '20:00',
      category: 'Match Result',
    },
    {
      match: 'Roma vs Napoli',
      prediction: 'Over 1.5 First Half',
      odds: '1.70',
      confidence: 78,
      status: 'Hajaanza',
      kickoffTime: '17:00',
      category: 'First Half',
    },
    {
      match: 'Sevilla vs Villarreal',
      prediction: 'Under 3.5 Goals',
      odds: '1.65',
      confidence: 72,
      status: 'Hajaanza',
      kickoffTime: '16:00',
      category: 'Goals',
    },
    {
      match: 'Feyenoord vs Ajax',
      prediction: 'Win',
      odds: '2.10',
      confidence: 80,
      status: 'Hajaanza',
      kickoffTime: '21:00',
      category: 'Match Result',
    },
  ];

  const megaoddsMatches = [
    {
      match: 'Real Madrid vs Barcelona',
      prediction: 'Win',
      odds: '2.50',
      confidence: 92,
      status: 'Hajaanza',
      kickoffTime: '20:00',
      category: 'Match Result',
    },
    {
      match: 'Liverpool vs Arsenal',
      prediction: 'Over 2.5 Goals',
      odds: '2.20',
      confidence: 90,
      status: 'Hajaanza',
      kickoffTime: '20:30',
      category: 'Goals',
    },
    {
      match: 'Juventus vs Inter Milan',
      prediction: 'BTTS',
      odds: '1.95',
      confidence: 89,
      status: 'Hajaanza',
      kickoffTime: '21:00',
      category: 'BTTS',
    },
  ];

  const premiumTips = [
    {
      match: 'Juventus vs Inter Milan',
      prediction: 'Over 2.5 Goals',
      odds: '1.95',
      confidence: 92,
      status: 'Hajaanza',
      kickoffTime: '21:00',
      category: 'Goals',
    },
    {
      match: 'Atletico Madrid vs Real Madrid',
      prediction: 'BTTS',
      odds: '1.85',
      confidence: 95,
      status: 'Hajaanza',
      kickoffTime: '22:00',
      category: 'BTTS',
    },
    {
      match: 'Liverpool vs Arsenal',
      prediction: 'Win',
      odds: '2.20',
      confidence: 90,
      status: 'Hajaanza',
      kickoffTime: '20:30',
      category: 'Match Result',
    },
    {
      match: 'Chelsea vs Man Utd',
      prediction: 'Over 3.5 Goals',
      odds: '2.50',
      confidence: 85,
      status: 'Hajaanza',
      kickoffTime: '19:00',
      category: 'Goals',
    },
  ];

  return (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold text-center mb-8 text-white">
          Utabiri wa Leo
        </h1>

        {/* Tabs */}
        <div className="flex justify-center gap-4 mb-8">
          <button
            onClick={() => setActiveTab('free')}
            className={`px-6 py-3 rounded-lg font-semibold transition-all duration-300 ${
              activeTab === 'free'
                ? 'bg-electric-blue text-white'
                : 'bg-navy/50 text-gray-300 hover:bg-navy/70 border border-electric-blue/20'
            }`}
          >
            Bashiri za Bure
          </button>
          <button
            onClick={() => setActiveTab('premium')}
            className={`px-6 py-3 rounded-lg font-semibold transition-all duration-300 ${
              activeTab === 'premium'
                ? 'bg-electric-blue text-white'
                : 'bg-navy/50 text-gray-300 hover:bg-navy/70 border border-electric-blue/20'
            }`}
          >
            Bashiri zote
          </button>
        </div>

        {/* Tips Grid */}
        {activeTab === 'free' ? (
          <div className="grid md:grid-cols-3 gap-6">
            {/* Longbet (spans 2 cols on md+) - single container */}
              <div className="md:col-span-2">
                <div className="bg-green-900/5 border-4 border-green-500/90 rounded-lg p-6 shadow-lg">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-2xl font-semibold text-white">Longbet</h2>
                    <span className="text-sm text-green-200">Multiple matches</span>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-6">
                    {longbetMatches.map((tip, index) => (
                      <TipsCard key={index} {...tip} />
                    ))}
                  </div>
                </div>
              </div>

            {/* Megaodds (single container) */}
            <div>
              <div className="bg-blue-900/6 border-4 border-blue-500/90 rounded-lg p-6 shadow-lg">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-2xl font-semibold text-white">Megaodds</h2>
                  <span className="text-sm text-blue-200">Top 3 picks</span>
                </div>
                <div className="space-y-6">
                  {megaoddsMatches.map((tip, index) => (
                    <TipsCard key={index} {...tip} />
                  ))}
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="grid md:grid-cols-3 gap-6">
            {[...longbetMatches, ...megaoddsMatches, ...premiumTips].map((tip, index) => (
              <TipsCard key={index} {...tip} />
            ))}
          </div>
        )}

        {activeTab === 'free' && (
          <div className="mt-12 text-center">
            <div className="bg-electric-blue/20 border border-electric-blue/50 rounded-lg p-8 max-w-2xl mx-auto">
              <h3 className="text-2xl font-semibold text-electric-blue mb-4">
                Pata Bashiri za Premium
              </h3>
              <p className="text-gray-300 mb-6">
                Jiunge na Premium ili upate bashiri za hali ya juu na usahihi wa juu zaidi.
              </p>
              <a
                href="#/premium"
                className="inline-block bg-electric-blue hover:bg-blue-600 text-white font-semibold px-8 py-3 rounded-lg transition-all duration-300"
              >
                Jiunge Premium - TZS 5,000/mwezi
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Predictions;

