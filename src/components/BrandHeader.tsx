import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';

interface BrandHeaderProps {
  compact?: boolean;
  showAdminLink?: boolean;
  trailing?: ReactNode;
}

export function BrandHeader({ compact = false, showAdminLink = false, trailing }: BrandHeaderProps) {
  return (
    <header className={`brand-header ${compact ? 'brand-header--compact' : ''}`}>
      <Link to="/" className="brand-lockup">
        <span className="brand-name">365 Adventures</span>
        <span className="brand-tag">everything different.</span>
      </Link>

      <div className="brand-header-actions">
        {trailing}
        {showAdminLink && (
          <Link to="/admin" className="nav-link">
            Admin
          </Link>
        )}
      </div>
    </header>
  );
}
