const SubscriptionCard = ({ title, price, period, features, buttonText, cardType }) => {
  const getCardStyles = () => {
    switch (cardType) {
      case 'basic':
        return {
          bg: 'bg-white',
          text: 'text-gray-900',
          priceColor: 'text-purple-600',
          button: 'bg-purple-500 text-white hover:bg-purple-800',
        };
      case 'pro':
        return {
          bg: 'bg-electric-blue',
          text: 'text-white',
          priceColor: 'text-purple-600',
          button: 'bg-purple-500 text-white hover:bg-purple-800',
        };
      case 'elite':
        return {
          bg: 'bg-yellow-400',
          text: 'text-gray-900',
          priceColor: 'text-purple-600',
          button: 'bg-purple-500 text-white hover:bg-purple-800',
        };
      default:
        return {
          bg: 'bg-navy/90',
          text: 'text-white',
          priceColor: 'text-electric-blue',
          button: 'bg-green-500 text-white hover:bg-green-800',
        };
    }
  };

  const styles = getCardStyles();

  return (
    <div className={`${styles.bg} rounded-lg p-6 shadow-lg transition-all duration-300 hover:shadow-xl`}>
      <div className="text-center mb-6">
        <h3 className={`text-2xl font-bold ${styles.text} mb-2`}>{title}</h3>
        <div className={`text-3xl font-bold ${styles.priceColor} mb-1`}>{price}</div>
        <p className={`text-sm ${cardType === 'basic' ? 'text-gray-600' : cardType === 'pro' ? 'text-white/80' : 'text-gray-700'}`}>{period}</p>
      </div>

      <ul className="space-y-3 mb-6">
        {features.map((feature, index) => (
          <li key={index} className="flex items-start gap-2">
            <span className="flex-shrink-0 w-5 h-5 rounded-full bg-green-500 flex items-center justify-center mt-0.5">
              <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
              </svg>
            </span>
            <span className={`${styles.text} text-sm`}>{feature}</span>
          </li>
        ))}
      </ul>

      <button className={`w-full py-3 rounded-lg font-semibold transition-all duration-300 ${styles.button}`}>
        {buttonText}
      </button>
    </div>
  );
};

export default SubscriptionCard;

