const AdminDashboard = () => {
  const stats = [
    { label: 'Jumla ya Tips', value: '1,245', color: 'text-electric-blue' },
    { label: 'Makala', value: '24', color: 'text-green-400' },
    { label: 'Vifurushi vya Premium', value: '3', color: 'text-yellow-400' },
    { label: 'Ushuhuda', value: '128', color: 'text-purple-400' },
  ];

  const quickAnalysis = [
    { label: 'Tip iliyotazamwa zaidi', value: 'Man Utd vs Liverpool' },
    { label: 'Mapato ya Leo', value: 'TZS 120,000' },
    { label: 'Watumiaji Wapya', value: '32' },
  ];

  return (
    <div className="min-h-screen bg-navy py-8 px-4">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl md:text-4xl font-bold mb-8 text-white">
          Dashibodi ya Msimamizi
        </h1>

        {/* Tabs */}
        <div className="flex flex-wrap gap-2 mb-8 border-b border-electric-blue/20">
          {['Takwimu', 'Maudhui', 'Watumiaji'].map((tab) => (
            <button
              key={tab}
              className="px-6 py-3 font-semibold text-gray-300 hover:text-white border-b-2 border-transparent hover:border-electric-blue transition-colors"
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mb-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-navy/90 backdrop-blur-sm rounded-lg p-6 border border-electric-blue/20"
            >
              <p className="text-gray-400 text-sm mb-2">{stat.label}</p>
              <p className={`text-3xl font-bold ${stat.color}`}>{stat.value}</p>
            </div>
          ))}
        </div>

        {/* Quick Analysis */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <div className="bg-navy/90 backdrop-blur-sm rounded-lg p-6 border border-electric-blue/20">
            <h2 className="text-xl font-semibold text-white mb-4">Uchambuzi wa Haraka</h2>
            <div className="space-y-4">
              {quickAnalysis.map((item, index) => (
                <div key={index} className="flex justify-between items-center">
                  <span className="text-gray-400">{item.label}:</span>
                  <span className="text-white font-semibold">{item.value}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-navy/90 backdrop-blur-sm rounded-lg p-6 border border-electric-blue/20">
            <h2 className="text-xl font-semibold text-white mb-4">Grafu</h2>
            <div className="h-64 bg-navy/50 rounded-lg flex items-center justify-center border border-electric-blue/10">
              <p className="text-gray-500">Grafu placeholder</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;

