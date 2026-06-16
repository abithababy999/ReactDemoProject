import React, { useEffect, useState } from 'react';
import { FiClock } from 'react-icons/fi';

interface TimerProps {
  seconds: number;
  onExpire?: () => void;
}

const Timer: React.FC<TimerProps> = ({ seconds, onExpire }) => {
  const [timeLeft, setTimeLeft] = useState(seconds);

  useEffect(() => {
    if (timeLeft === 0) {
      onExpire?.();
      return;
    }
    const timer = setInterval(() => {
      setTimeLeft(prev => prev - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [timeLeft, onExpire]);

  const mins = Math.floor(timeLeft / 60).toString().padStart(2, '0');
  const secs = (timeLeft % 60).toString().padStart(2, '0');
  const isLow = timeLeft <= 10;

  return (
    <div className={`timer ${isLow ? 'timer--low' : ''}`}>
      <FiClock size={16} />
      <span>{mins}:{secs}</span>
    </div>
  );
};

export default Timer;