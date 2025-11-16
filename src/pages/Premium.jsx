import SubscriptionCard from '../components/SubscriptionCard';

const Premium = () => {
  const packages = [
    {
      title: 'Basic',
      price: 'TZS 10,000',
      period: 'kwa Wiki',
      features: [
        'Utabiri wa Mechi Odds 2-3',
        'Taarifa za Mechi',
      ],
      buttonText: 'Chagua Basic',
      cardType: 'basic',
    },
    {
      title: 'Mikeka Pro',
      price: 'TZS 20,000',
      period: 'kwa Wiki',
      features: [
        'Utabiri wa Mechi 2-3 VIP ODDS',
        'Single VIP HIGH STAKE',
        'Taarifa za Mechi',
      ],
      buttonText: 'Chagua Mikeka Pro',
      cardType: 'pro',
    },
    {
      title: 'Mikeka Elite',
      price: 'TZS 40,000',
      period: 'kwa wiki',
      features: [
        '4-5 VIP BET',
        'ROLLOVER 1.5-2 ODDS',
        'SINGLE VIP HIGH STAKE',
        'GUARANTEED LONGBET EVERY WEEKEND 50+ ODDS',
      ],
      buttonText: 'Chagua Mikeka Elite',
      cardType: 'elite',
    },
  ];

  return (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-white">
            Vifurushi vya <span className="text-electric-blue">Premium</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Chagua kifurushi kinachokufaa na pata bashiri za hali ya juu na usahihi wa juu zaidi.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {packages.map((pkg, index) => (
            <SubscriptionCard key={index} {...pkg} />
          ))}
        </div>

        <div className="bg-electric-blue/20 border border-electric-blue/50 rounded-lg p-8 max-w-3xl mx-auto text-center">
          <h2 className="text-2xl font-semibold text-electric-blue mb-4">
            Jiunge Premium - TZS 5,000/mwezi
          </h2>
          <p className="text-gray-300 mb-6">
            Pata bashiri za hali ya juu, usahihi wa juu, na msaada wa kitaalamu kutoka kwa wataalamu wetu.
          </p>
          <button className="bg-electric-blue hover:bg-blue-600 text-white font-semibold px-8 py-3 rounded-lg transition-all duration-300">
            Anza Sasa
          </button>
        </div>
      </div>
    </div>
  );
};

export default Premium;

