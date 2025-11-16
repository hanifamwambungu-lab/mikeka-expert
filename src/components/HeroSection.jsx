import HeroStats from './HeroStats';

const HeroSection = () => {
  return (
    <section className="relative bg-gradient-to-br from-navy via-navy to-blue-900 py-16 md:py-24 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 animate-fade-in">
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold mb-6 text-white leading-tight">
            Tips za Ubashiri wa Matokeo ya Mpira wa Miguu
          </h1>
          <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Pata ushauri wa kitaalamu wa mpira wa miguu, uchambuzi wa kina, bashiri sahihi kutoka kwa wataalamu wetu. 
            Jiunge na jamii ya wanaogeuza Mpira wa miguu kuwa Pesa.
          </p>
        </div>
        
        <div className="max-w-4xl mx-auto">
          <div className="bg-navy/80 backdrop-blur-sm rounded-lg p-6 border border-electric-blue/30 shadow-xl">
            <h2 className="text-xl md:text-2xl font-bold mb-6 text-center text-yellow-400">
              Takwimu za Mafanikio
            </h2>
            <HeroStats />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;

