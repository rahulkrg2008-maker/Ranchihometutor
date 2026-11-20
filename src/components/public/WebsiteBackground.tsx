import React from 'react';
import { GeometryCompass, Protractor, SetSquareTriangle, GeometryDivider } from './StationeryItems';

export const WebsiteBackground: React.FC = () => {
  return (
    <div 
      aria-hidden="true" 
      className="fixed inset-0 pointer-events-none -z-10 overflow-hidden select-none bg-[#071A36] dark:bg-[#071A36]"
    >
      {/* 1. Organic Dark Navy & Blueprint Paper Sheets Behind Content */}
      <div className="absolute top-12 left-10 w-[720px] h-[520px] rounded-[48px] bg-sky-950/25 dark:bg-sky-950/25 -rotate-[2deg] shadow-lg shadow-sky-950/30 blur-[1px] pointer-events-none" />
      <div className="absolute top-20 right-8 w-[640px] h-[580px] rounded-[54px] bg-blue-950/30 dark:bg-blue-950/30 rotate-[3deg] shadow-md shadow-sky-950/30 pointer-events-none" />
      <div className="absolute top-1/2 left-1/3 w-[800px] h-[600px] rounded-[60px] bg-slate-900/25 dark:bg-slate-900/25 -rotate-[1deg] pointer-events-none" />

      {/* 2. Sky Blue #0BA3FF Blueprint Graph Paper Grid across entire viewport */}
      <div 
        className="absolute inset-0 opacity-[0.24]"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(11, 163, 255, 0.22) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(11, 163, 255, 0.22) 1px, transparent 1px)
          `,
          backgroundSize: '26px 26px',
        }}
      />

      {/* 3. Soft Ambient Lighting Gradients in #0BA3FF */}
      <div className="absolute -top-24 left-1/4 w-[600px] h-[600px] rounded-full bg-[#0BA3FF]/15 blur-3xl pointer-events-none" />
      <div className="absolute top-1/3 -right-20 w-[500px] h-[500px] rounded-full bg-[#0BA3FF]/12 blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-[500px] h-[400px] rounded-full bg-blue-700/15 blur-2xl pointer-events-none" />

      {/* 4. Subtle Drafting Stationery Watermarks placed along scrolling margins */}
      <div className="absolute top-[28%] -left-12 opacity-[0.14] hidden 2xl:block -rotate-12 pointer-events-none">
        <GeometryCompass size={220} arc={true} />
      </div>
      <div className="absolute top-[52%] -right-14 opacity-[0.12] hidden 2xl:block rotate-15 pointer-events-none">
        <Protractor size={220} />
      </div>
      <div className="absolute top-[75%] -left-10 opacity-[0.12] hidden 2xl:block rotate-45 pointer-events-none">
        <SetSquareTriangle size={180} />
      </div>
      <div className="absolute top-[88%] -right-8 opacity-[0.12] hidden 2xl:block -rotate-15 pointer-events-none">
        <GeometryDivider size={160} />
      </div>
    </div>
  );
};
