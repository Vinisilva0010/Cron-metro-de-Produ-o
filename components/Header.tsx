
import React from 'react';

const ZanvexisLogo: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
    <path d="M20 20 L80 20 L20 80 L80 80" stroke="currentColor" strokeWidth="12" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const Header: React.FC = () => {
  return (
    <header className="bg-gray-900/80 backdrop-blur-sm text-white sticky top-0 z-10 p-4 shadow-lg shadow-cyan-500/10">
      <div className="container mx-auto flex items-center">
        <ZanvexisLogo className="h-8 w-8 text-cyan-400 mr-3" />
        <h1 className="text-xl md:text-2xl font-bold tracking-tight text-gray-100">
          Zanvexis <span className="font-light text-gray-300">Cronômetro de Produção</span>
        </h1>
      </div>
    </header>
  );
};

export default Header;
