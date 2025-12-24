import React, { useState } from 'react';
import { LifeBuoy } from 'lucide-react';
import { Link } from 'react-router-dom';

const SOSButton: React.FC = () => {
  const [isPulsing, setIsPulsing] = useState(false);
  
  // Start pulsing animation when hovered
  const handleMouseEnter = () => {
    setIsPulsing(true);
  };
  
  const handleMouseLeave = () => {
    setIsPulsing(false);
  };
  
  return (
    <Link 
      to="/sos"
      className={`sos-button ${isPulsing ? 'animate-pulse-subtle' : ''}`}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      aria-label="Emergency SOS button"
    >
      <div className="flex items-center">
        <LifeBuoy size={24} />
        <span className="ml-2 hidden md:inline">SOS</span>
      </div>
    </Link>
  );
};

export default SOSButton;