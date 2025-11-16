const HeroStats = () => {
  const stats = [
    {
      label: 'Win Rate',
      value: '85%',
      icon: '📊',
    },
    {
      label: 'Tips za Leo',
      value: '5',
      icon: '⚽',
    },
    {
      label: 'Wateja',
      value: '1,000+',
      icon: '👥',
    },
    {
      label: 'Mafanikio',
      value: '95%',
      icon: '🏆',
    },
  ];

  const featuredMatch = {
    match: 'Arsenal vs Chelsea',
    prediction: 'Arsenal Win',
    odds: '2.10',
    confidence: 88,
    kickoffTime: '20:00',
    category: 'Match Result',
  };

  return (
    <div className="space-y-6">
      {/* Success Stats */}
      <div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-navy/60 backdrop-blur-sm rounded-lg p-4 border border-electric-blue/20 text-center hover:border-electric-blue/50 transition-all duration-300"
            >
              <div className="text-2xl md:text-3xl mb-2">{stat.icon}</div>
              <div className="text-2xl md:text-3xl font-bold text-yellow-400 mb-1">
                {stat.value}
              </div>
              <div className="text-xs md:text-sm text-gray-400">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Featured Match */}
      <div>
        <h3 className="text-xl md:text-2xl font-bold mb-6 text-center text-yellow-400">
          Mechi ya Siku
        </h3>
        <div className="bg-gradient-to-br from-electric-blue/10 to-blue-900/20 rounded-lg p-5 border border-electric-blue/30">
          <div className="flex items-center justify-end mb-3">
            <span className="text-xs text-yellow-400 bg-navy/50 px-2 py-1 rounded font-semibold">
              {featuredMatch.kickoffTime}
            </span>
          </div>
          
          <div className="mb-4">
            <h4 className="text-xl font-bold text-yellow-400 mb-2">{featuredMatch.match}</h4>
            <div className="flex items-center justify-between">
              <span className="text-yellow-400 font-semibold">{featuredMatch.prediction}</span>
              <span className="text-purple-500 font-bold text-xl">{featuredMatch.odds}</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-sm text-gray-400">Kiwango cha Uhakika:</span>
            <div className="flex-1 bg-gray-700 rounded-full h-2.5 overflow-hidden">
              <div
                className="h-full bg-green-500 transition-all duration-500"
                style={{ width: `${featuredMatch.confidence}%` }}
              />
            </div>
            <span className="text-sm font-semibold bg-green-500 text-white px-2 py-1 rounded">
              {featuredMatch.confidence}%
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroStats;

