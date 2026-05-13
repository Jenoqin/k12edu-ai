import React from 'react';
import './TabletFrame.css';
import { Battery, Wifi, ChevronLeft } from 'lucide-react';

const TabletFrame = ({ children }) => {
  // Get current time formatted HH:MM
  const [time, setTime] = React.useState('');
  
  React.useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
    };
    updateTime();
    const interval = setInterval(updateTime, 60000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="tablet-container">
      <div className="tablet-device">
        {/* Hardware details: camera, etc */}
        <div className="tablet-camera"></div>
        
        <div className="tablet-screen">
          {/* Status Bar */}
          <div className="status-bar">
            <div className="status-left">
              <span className="time">{time}</span>
            </div>
            <div className="status-center">
              <div className="notch-area"></div>
            </div>
            <div className="status-right">
              <Wifi size={14} strokeWidth={2.5} />
              <Battery size={16} strokeWidth={2.5} />
            </div>
          </div>
          
          {/* App Content Area */}
          <div className="app-content">
            {children}
          </div>
          
          {/* Home Indicator (iOS style) or Nav bar */}
          <div className="home-indicator-container">
            <div className="home-indicator"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TabletFrame;
