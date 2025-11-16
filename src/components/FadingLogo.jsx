import { useEffect, useState } from 'react';
import logo from '../assets/3logovec.png';

const FadingLogo = () => {
  const [opacity, setOpacity] = useState(1);

  useEffect(() => {
    const interval = setInterval(() => {
      setOpacity((prev) => (prev === 1 ? 0.3 : 1));
    }, 2000); // Fade every 2 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <div className="bg-white rounded-full w-24 h-24 md:w-32 md:h-32 flex items-center justify-center shadow-lg overflow-hidden">
        <img
          src={logo}
          alt="Mikeka Expert Logo"
          className="w-46 h-24 object-contain transition-opacity duration-1000 ease-in-out"
          style={{ opacity }}
        />
      </div>
    </div>
  );
};

export default FadingLogo;

