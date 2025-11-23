import React from 'react';
import { Link } from 'react-router-dom';
import { Plane } from 'lucide-react';

const Header = () => {
  return (
    <header style={{ 
      borderBottom: '1px solid var(--glass-border)', 
      background: 'rgba(15, 23, 42, 0.8)', 
      backdropFilter: 'blur(8px)',
      position: 'sticky',
      top: 0,
      zIndex: 50
    }}>
      <div className="container" style={{ height: '70px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', textDecoration: 'none' }}>
          <div style={{ 
            background: 'linear-gradient(135deg, var(--primary), var(--secondary))', 
            padding: '8px', 
            borderRadius: '8px',
            display: 'flex'
          }}>
            <Plane color="white" size={24} />
          </div>
          <span style={{ fontSize: '1.25rem', fontWeight: '700', color: 'var(--text)', letterSpacing: '-0.025em' }}>
            SkyTrack
          </span>
        </Link>
        
        <nav>
          <Link to="/" style={{ color: 'var(--text-muted)', fontWeight: '500', transition: 'color 0.2s' }}>
            Home
          </Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;
