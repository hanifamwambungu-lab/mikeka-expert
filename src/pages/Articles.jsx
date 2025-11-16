import ArticleCard from '../components/ArticleCard';

const Articles = () => {
  const articles = [
    {
      title: 'Mikakati ya Utabiri wa Soka: Mwongozo wa Mwanzo',
      description: 'Jifunze misingi ya utabiri wa soka na jinsi ya kutumia takwimu kufanya maamuzi sahihi. Mwongozo huu utakusaidia kuelewa mambo muhimu katika utabiri wa soka.',
      date: '12 Nov 2024',
      readTime: '5',
    },
    {
      title: 'Jinsi ya Kuchambua Timu za Soka',
      description: 'Uchambuzi wa kina wa jinsi ya kutathmini timu na kufanya utabiri sahihi. Jifunze jinsi ya kutumia takwimu na historia ya timu.',
      date: '10 Nov 2024',
      readTime: '7',
    },
    {
      title: 'Usalama katika Utabiri wa Soka',
      description: 'Vidokezo muhimu vya kudhibiti pesa zako na kuepuka hatari kubwa. Jifunze jinsi ya kuweka mipaka na kudhibiti uwekezaji wako.',
      date: '8 Nov 2024',
      readTime: '4',
    },
    {
      title: 'Aina za Utabiri wa Soka',
      description: 'Jifunze aina mbalimbali za utabiri wa soka kama vile Over/Under, BTTS, na Match Result. Kila aina ina faida zake.',
      date: '5 Nov 2024',
      readTime: '6',
    },
    {
      title: 'Jinsi ya Kusoma Odds',
      description: 'Mwongozo kamili wa kuelewa na kusoma odds katika utabiri wa soka. Jifunze jinsi ya kuhesabu faida na hatari.',
      date: '3 Nov 2024',
      readTime: '5',
    },
    {
      title: 'Makosa ya Kawaida katika Utabiri',
      description: 'Jifunze makosa ya kawaida ambayo watabiri wengi hufanya na jinsi ya kuyakwepa. Epuka hatari hizi na uongeze nafasi zako za mafanikio.',
      date: '1 Nov 2024',
      readTime: '8',
    },
  ];

  return (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-white">
            Makala ya Soka
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Pata makala za kina za soka, uchambuzi wa mechi, habari za soka, na vidokezo vya utabiri wa mpira wa miguu.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {articles.map((article, index) => (
            <ArticleCard key={index} {...article} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Articles;

