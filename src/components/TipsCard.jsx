const TipsCard = ({ match, prediction, odds, confidence, status = "Hajaanza", kickoffTime, category }) => {
  const getConfidenceColor = (conf) => {
    if (conf >= 85) return 'bg-green-500';
    if (conf >= 70) return 'bg-yellow-500';
    return 'bg-orange-500';
  };

  const getStatusColor = (status) => {
    if (status === "Hajaanza") return 'text-yellow-400';
    if (status === "Inaendelea") return 'text-blue-400';
    return 'text-gray-400';
  };

  return (
    <div className="bg-navy/90 backdrop-blur-sm rounded-lg p-6 border border-electric-blue/20 hover:border-electric-blue/50 transition-all duration-300 shadow-lg hover:shadow-xl">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-4">
        <div className="flex-1">
          <h3 className="text-lg md:text-xl font-semibold text-white mb-2">
            {match}
          </h3>
          <div className="flex flex-wrap gap-2 items-center">
            <span className="text-sm text-gray-400">{category}</span>
            <span className="text-sm text-gray-500">•</span>
            <span className={`text-sm font-medium ${getStatusColor(status)}`}>
              {status}
            </span>
            {kickoffTime && (
              <>
                <span className="text-sm text-gray-500">•</span>
                <span className="text-sm text-gray-400">{kickoffTime}</span>
              </>
            )}
          </div>
        </div>
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-gray-300 font-medium">{prediction}</span>
          <span className="text-electric-blue font-bold text-lg">{odds}</span>
        </div>

        <div className="flex items-center gap-3">
          <span className="text-sm text-gray-400">Kiwango cha Uhakika:</span>
          <div className="flex-1 bg-gray-700 rounded-full h-2.5 overflow-hidden">
            <div
              className={`h-full ${getConfidenceColor(confidence)} transition-all duration-500`}
              style={{ width: `${confidence}%` }}
            />
          </div>
          <span className={`text-sm font-semibold ${getConfidenceColor(confidence)} text-white px-2 py-1 rounded`}>
            {confidence}%
          </span>
        </div>
      </div>
    </div>
  );
};

export default TipsCard;

