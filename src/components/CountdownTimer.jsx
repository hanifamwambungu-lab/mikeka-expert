import { useState, useEffect } from 'react';

const CountdownTimer = () => {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    // Set target time to end of today
    const calculateTimeLeft = () => {
      const now = new Date();
      const endOfDay = new Date();
      endOfDay.setHours(23, 59, 59, 999);
      
      const difference = endOfDay - now;

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        });
      } else {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      }
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);

    return () => clearInterval(timer);
  }, []);

  const TimeUnit = ({ value, label }) => (
    <div className="flex flex-col items-center justify-center bg-navy rounded-lg p-4 border border-electric-blue/30 min-w-[80px]">
      <span className="text-3xl md:text-4xl font-bold text-electric-blue mb-1">
        {String(value).padStart(2, '0')}
      </span>
      <span className="text-xs md:text-sm text-gray-400 uppercase">
        {label}
      </span>
    </div>
  );

  return (
    <div className="flex justify-center gap-3 md:gap-4 flex-wrap">
      <TimeUnit value={timeLeft.days} label="Siku" />
      <TimeUnit value={timeLeft.hours} label="Masaa" />
      <TimeUnit value={timeLeft.minutes} label="Dakika" />
      <TimeUnit value={timeLeft.seconds} label="Sekunde" />
    </div>
  );
};

export default CountdownTimer;

