const TestimonialCard = ({ name, location, testimonial, success, avatar }) => {
  return (
    <div className="bg-navy/90 backdrop-blur-sm rounded-lg p-6 border border-electric-blue/20 hover:border-electric-blue/50 transition-all duration-300 shadow-lg hover:shadow-xl">
      <div className="flex items-start gap-4 mb-4">
        <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gradient-to-br from-electric-blue/30 to-blue-900/30 flex items-center justify-center text-white font-semibold text-lg">
          {avatar || name.charAt(0).toUpperCase()}
        </div>
        <div className="flex-1">
          <h4 className="text-white font-semibold text-lg">{name}</h4>
          <p className="text-gray-400 text-sm">{location}</p>
        </div>
      </div>
      
      <div className="mb-4">
        <div className="flex gap-1 mb-3">
          {[...Array(5)].map((_, i) => (
            <svg
              key={i}
              xmlns="http://www.w3.org/2000/svg"
              className="w-5 h-5 text-yellow-400"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
            </svg>
          ))}
        </div>
        <p className="text-gray-300 leading-relaxed italic">
          "{testimonial}"
        </p>
      </div>
      
      {success && (
        <div className="pt-4 border-t border-electric-blue/20">
          <p className="text-electric-blue font-semibold text-sm">
            {success}
          </p>
        </div>
      )}
    </div>
  );
};

export default TestimonialCard;

