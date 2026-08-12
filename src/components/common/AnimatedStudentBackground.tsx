import React from 'react';

export const AnimatedStudentBackground: React.FC = () => {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Top Ambient Glow Spot */}
      <div 
        className="absolute -top-40 left-1/2 -translate-x-1/2 w-[600px] h-[500px] rounded-full opacity-30 dark:opacity-20 blur-3xl pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(255,107,0,0.3) 0%, rgba(245,158,11,0.15) 50%, transparent 70%)'
        }}
      />
      {/* Subtle Dot Grid Background */}
      <div 
        className="absolute inset-0 opacity-[0.2] dark:opacity-[0.12]"
        style={{
          backgroundImage: `radial-gradient(#94A3B8 1px, transparent 1px)`,
          backgroundSize: '32px 32px'
        }}
      />
    </div>
  );
};

