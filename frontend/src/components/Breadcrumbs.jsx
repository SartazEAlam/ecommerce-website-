import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';

const Breadcrumbs = () => {
  const location = useLocation();
  const pathnames = location.pathname.split('/').filter((x) => x);

  if (location.pathname === '/') return null;

  return (
    <nav className="flex items-center space-x-2 text-xs font-bold uppercase tracking-widest text-gray-400 py-4 container mx-auto px-4">
      <Link to="/" className="hover:text-blue-600 flex items-center gap-1 transition-colors">
        <Home size={14} /> HOME
      </Link>
      {pathnames.map((name, index) => {
        const routeTo = `/${pathnames.slice(0, index + 1).join('/')}`;
        const isLast = index === pathnames.length - 1;
        
        return (
          <React.Fragment key={name}>
            <ChevronRight size={14} className="text-gray-300" />
            {isLast ? (
              <span className="text-gray-900 truncate max-w-[150px]">{name.replace(/-/g, ' ')}</span>
            ) : (
              <Link to={routeTo} className="hover:text-blue-600 transition-colors">
                {name.replace(/-/g, ' ')}
              </Link>
            )}
          </React.Fragment>
        );
      })}
    </nav>
  );
};

export default Breadcrumbs;
