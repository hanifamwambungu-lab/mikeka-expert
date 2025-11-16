const ArticleCard = ({ title, description, date, readTime, image }) => {
  return (
    <div className="bg-navy/90 backdrop-blur-sm rounded-lg overflow-hidden border border-electric-blue/20 hover:border-electric-blue/50 transition-all duration-300 shadow-lg hover:shadow-xl group">
      {image && (
        <div className="h-48 bg-gradient-to-br from-electric-blue/20 to-blue-900/20 overflow-hidden">
          <div className="w-full h-full bg-navy/50 group-hover:bg-navy/30 transition-all duration-300" />
        </div>
      )}
      <div className="p-6">
        <div className="flex items-center gap-3 text-sm text-gray-400 mb-3">
          <span>{date}</span>
          <span>•</span>
          <span>{readTime} dakika za kusoma</span>
        </div>
        <h3 className="text-xl font-semibold text-white mb-3 group-hover:text-electric-blue transition-colors">
          {title}
        </h3>
        <p className="text-gray-300 leading-relaxed line-clamp-3">
          {description}
        </p>
        <button className="mt-4 text-electric-blue hover:text-blue-400 font-medium text-sm flex items-center gap-2">
          Soma zaidi
          <span>→</span>
        </button>
      </div>
    </div>
  );
};

export default ArticleCard;

