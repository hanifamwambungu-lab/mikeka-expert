const SafetyGuide = () => {
  const safetyTips = [
    "Usitumie pesa zaidi ya unazoweza kupoteza",
    "Dhibiti pesa zako na epuka hatari kubwa",
    "Jifunze misingi kabla ya kuanza",
    "Omba msaada ikiwa unahitaji",
  ];

  return (
    <section className="py-12 md:py-16 px-4 bg-navy/50">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-8 text-white">
          Mwongozo wa kuzingatia kabla ya Kubeti
        </h2>
        
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {safetyTips.map((tip, index) => (
            <div
              key={index}
              className="bg-navy/90 backdrop-blur-sm rounded-lg p-6 border border-electric-blue/20 hover:border-electric-blue/50 transition-all duration-300"
            >
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-10 h-10 bg-electric-blue/20 rounded-full flex items-center justify-center">
                  <span className="text-electric-blue font-bold">{index + 1}</span>
                </div>
                <p className="text-gray-300 leading-relaxed">{tip}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-blue-600/20 border border-electric-blue/50 rounded-lg p-6 md:p-8">
          <h3 className="text-xl md:text-2xl font-semibold text-electric-blue mb-4">
            Jifunze zaidi na Mikeka Expert
          </h3>
          <p className="text-gray-300 mb-6">
            Pata msaada wa kitaalamu na uongozi kutoka kwa wataalamu wetu. Jiunge na jamii yetu leo!
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <button className="flex-1 bg-electric-blue hover:bg-blue-600 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-300">
              Jiunge Premium
            </button>
            <button className="flex-1 bg-transparent border border-electric-blue text-electric-blue hover:bg-electric-blue/10 font-semibold py-3 px-6 rounded-lg transition-all duration-300">
              Ona Vifurushi
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SafetyGuide;

