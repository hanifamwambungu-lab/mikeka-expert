import HeroSection from '../components/HeroSection';
import TipsCard from '../components/TipsCard';
import SafetyGuide from '../components/SafetyGuide';
import ArticleCard from '../components/ArticleCard';
import TestimonialCard from '../components/TestimonialCard';
import evidenceImage from '../assets/evidence.jpeg';

const Home = () => {
  const featuredTips = [
    {
      match: 'Man Utd vs Liverpool',
      prediction: 'Over 2.5 Goals',
      odds: '1.85',
      confidence: 85,
      status: 'Haijaanza',
      kickoffTime: '20:00',
      category: 'Goals',
    },
    {
      match: 'Barcelona vs Real Madrid',
      prediction: 'BTTS',
      odds: '1.75',
      confidence: 90,
      status: 'Haijaanza',
      kickoffTime: '21:00',
      category: 'BTTS',
    },
    {
      match: 'Arsenal vs Chelsea',
      prediction: 'Win',
      odds: '2.10',
      confidence: 80,
      status: 'Haijaanza',
      kickoffTime: '19:30',
      category: 'Match Result',
    },
  ];

  const recentArticles = [
    {
      title: 'Mikakati ya Utabiri wa Soka: Mwongozo wa Mwanzo',
      description: 'Jifunze misingi ya utabiri wa soka na jinsi ya kutumia takwimu kufanya maamuzi sahihi.',
      date: '12 Nov 2024',
      readTime: '5',
    },
    {
      title: 'Jinsi ya Kuchambua Timu za Soka',
      description: 'Uchambuzi wa kina wa jinsi ya kutathmini timu na kufanya utabiri sahihi.',
      date: '10 Nov 2024',
      readTime: '7',
    },
    {
      title: 'Usalama katika Utabiri wa Soka',
      description: 'Vidokezo muhimu vya kudhibiti pesa zako na kuepuka hatari kubwa.',
      date: '8 Nov 2024',
      readTime: '4',
    },
  ];

  const testimonials = [
    {
      name: 'Ahmed Hassan',
      location: 'Dar es Salaam',
      testimonial: 'Mikeka Expert imenisaidia sana! Kwa kufuata tips zao, nimeweza kuongeza mapato yangu kwa asilimia 200. Uchambuzi wao ni wa kina na sahihi.',
      success: '✅ Mafanikio: +200% mapato katika miezi 3',
    },
    {
      name: 'Fakii Juma',
      location: 'Mwanza',
      testimonial: 'Sikuwahi kuwa na ujasiri wa kuwekeza kwenye soka, lakini baada ya kusoma makala zao na kufuata vidokezo, nimeanza kupata faida. Asante Mikeka Expert!',
      success: '✅ Mafanikio: Tsh 2.5M katika mwezi mmoja',
    },
    {
      name: 'John Mwangi',
      location: 'Nairobi',
      testimonial: 'Nimekuwa nikifuata tips za Mikeka Expert kwa zaidi ya miezi 6. Kiwango cha usahihi wao ni cha juu sana. Nimeongeza uwezo wangu wa kufanya maamuzi sahihi.',
      success: '✅ Mafanikio: 85% win rate katika miezi 6',
    },
    {
      name: 'Rashidi Salim',
      location: 'Zanzibar',
      testimonial: 'Makala zao za kuelimisha zimenisaidia kuelewa mambo mengi ya utabiri wa soka. Sasa nina uhakika zaidi wakati wa kufanya bets. Hii ni tovuti bora kabisa!',
      success: '✅ Mafanikio: Elimu + faida kubwa',
    },
    {
      name: 'Robert Mwambi',
      location: 'Dar es Salaam',
      testimonial: 'Nimekuwa nikipoteza pesa kwenye betting, lakini baada ya kujiunga na Mikeka Expert, nimeanza kupata faida mara kwa mara. Tips zao ni za uhakika na zimenisaidia sana.',
      success: '✅ Mafanikio: Kutoka hasara hadi faida thabiti',
    },
    {
      name: 'Jackson Faustine',
      location: 'Dodoma',
      testimonial: 'Mikeka Expert imenifundisha jinsi ya kuchambua mechi za soka kwa kina. Sasa nina ufahamu bora na ninaweza kufanya maamuzi sahihi. Nimeongeza mapato yangu kwa kiasi kikubwa!',
      success: '✅ Mafanikio: +150% mapato katika miezi 4',
    },
  ];

  return (
    <div className="min-h-screen">
      <HeroSection />

      {/* Featured Tips Section */}
      <section className="py-12 md:py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-8 items-start">
            {/* Mkeka ulioshinda hivi punde card - Left side */}
            <div>
              <h2 className="text-2xl md:text-3xl font-bold mb-6 text-white">
                Mkeka ulioshinda hivi punde
              </h2>
              <div className="bg-navy/80 border-2 border-electric-blue/30 rounded-lg p-4 shadow-lg hover:shadow-xl transition-all duration-300">
                <div className="rounded-lg overflow-hidden border border-electric-blue/20 bg-gradient-to-br from-electric-blue/10 to-blue-900/10">
                  <img 
                    src={evidenceImage} 
                    alt="Mkeka ulioshinda - Winning betslip" 
                    className="w-full h-auto object-contain rounded-lg"
                  />
                </div>
                <div className="mt-4 text-center">
                  <a href="#/results" className="inline-block bg-electric-blue hover:bg-blue-600 text-white px-6 py-2 rounded-lg font-semibold transition-all duration-300">
                    Angalia
                  </a>
                </div>
              </div>
            </div>

            {/* Tips mpya kabisa - Right side */}
            <div>
              <h2 className="text-2xl md:text-3xl font-bold mb-6 text-white">
                Tips mpya kabisa
              </h2>
              <div className="grid md:grid-cols-1 lg:grid-cols-1 gap-6">
                {featuredTips.map((tip, index) => (
                  <TipsCard key={index} {...tip} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Safety Guide */}
      <SafetyGuide />

      {/* Testimonials Section */}
      <section className="py-12 md:py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">
              Wateja Wetu Wanachosema
            </h2>
            <p className="text-gray-300 max-w-2xl mx-auto">
              Soma jinsi Mikeka Expert imewasaidia watumiaji wetu kufanikiwa katika utabiri wa soka na kuongeza mapato yao.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <TestimonialCard key={index} {...testimonial} />
            ))}
          </div>
        </div>
      </section>

      {/* Articles Section */}
      <section className="py-12 md:py-16 px-4 bg-navy/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">
              Makala ya Soka
            </h2>
            <p className="text-gray-300 max-w-2xl mx-auto">
              Pata makala za kina za soka, uchambuzi wa mechi, habari za soka, na vidokezo vya utabiri wa mpira wa miguu.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {recentArticles.map((article, index) => (
              <ArticleCard key={index} {...article} />
            ))}
          </div>
          <div className="text-center mt-8">
            <a
              href="#/articles"
              className="inline-block bg-electric-blue hover:bg-blue-600 text-white font-semibold px-8 py-3 rounded-lg transition-all duration-300"
            >
              Angalia Makala Zote
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;

