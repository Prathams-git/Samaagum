import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { LogOut, Menu, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';
import { cn } from '../lib/utils.js';
import { Button } from './ui/button.jsx';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Features', to: '/#features' },
  { label: 'Tickets', to: '/#tickets' },
  { label: 'Contact', to: '/#contact' },
];

export function Navbar() {
  const { user, isLoading, logout } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const prefersReduced = useReducedMotion();
  const isHome = location.pathname === '/';

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.hash]);

  const handleNavClick = (e, to) => {
    setMobileOpen(false);
    if (to === '/') {
      if (location.pathname === '/') {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' });
      }
      return;
    }

    if (to.startsWith('/#') && location.pathname === '/') {
      e.preventDefault();
      const id = to.slice(2);
      const target = document.getElementById(id);
      if (target) {
        target.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth' });
      }
    }
  };

  const handleLogout = async () => {
    setLoggingOut(true);
    try {
      await logout();
      navigate('/login');
    } finally {
      setLoggingOut(false);
    }
  };

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 h-16 border-b border-border bg-[rgba(7,8,13,0.7)] backdrop-blur-md"
      style={{ transform: 'translateZ(0)' }}
    >
      <motion.div
        initial={prefersReduced ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={
          prefersReduced
            ? { duration: 0 }
            : { duration: 0.4, delay: isHome ? 0.3 : 0, ease: 'easeOut' }
        }
        className="mx-auto flex h-full max-w-[1200px] items-center justify-between gap-4 px-4 sm:px-6"
      >
        {/* Left: Wordmark (single element, no duplicate/layout animation) */}
        <Link
          to="/"
          onClick={(e) => handleNavClick(e, '/')}
          className="inline-flex items-baseline gap-1 text-lg font-semibold tracking-tight text-foreground shrink-0 rounded-full px-1"
        >
          <span>Samaagum</span>
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
        </Link>

        {/* Center: Navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-6 text-sm font-medium"
        >
          {NAV_LINKS.map((item) => {
            const isActive =
              item.to === '/'
                ? location.pathname === '/' && !location.hash
                : location.pathname === '/' && location.hash === item.to.slice(1);
            return (
              <Link
                key={item.label}
                to={item.to}
                onClick={(e) => handleNavClick(e, item.to)}
                className={cn(
                  'link-underline py-1 transition-colors duration-200',
                  isActive ? 'text-foreground' : 'text-muted hover:text-foreground'
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Right: CTA + Mobile menu button */}
        <div className="flex items-center gap-2 shrink-0">
          {isLoading ? (
            <div className="hidden sm:block h-9 w-24 rounded-full bg-surface-raised border border-border animate-pulse" />
          ) : user ? (
            <div className="hidden sm:flex items-center gap-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={handleLogout}
                disabled={loggingOut}
                className="text-xs"
              >
                <LogOut className="w-3.5 h-3.5" strokeWidth={1.75} />
                <span>{loggingOut ? 'Signing out...' : 'Logout'}</span>
              </Button>
              <Link to="/dashboard">
                <Button variant="primary" size="default" arrow>
                  Dashboard
                </Button>
              </Link>
            </div>
          ) : (
            <Link to="/login" className="hidden sm:inline-flex">
              <Button variant="primary" size="default" arrow>
                Sign in
              </Button>
            </Link>
          )}

          <Button
            variant="ghost"
            size="icon"
            className="md:hidden text-foreground"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? (
              <X className="w-5 h-5" strokeWidth={1.75} />
            ) : (
              <Menu className="w-5 h-5" strokeWidth={1.75} />
            )}
          </Button>
        </div>
      </motion.div>

      {/* Mobile menu drawer */}
      {mobileOpen && (
        <div className="md:hidden border-b border-border-strong bg-[rgba(7,8,13,0.96)] backdrop-blur-md px-4 py-4 space-y-3">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.label}
                to={item.to}
                onClick={(e) => handleNavClick(e, item.to)}
                className="rounded-[12px] px-3.5 py-2.5 text-sm font-medium text-foreground hover:bg-surface-raised transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="pt-2 border-t border-border flex flex-col gap-2">
            {user ? (
              <>
                <Link to="/dashboard" onClick={() => setMobileOpen(false)}>
                  <Button variant="primary" className="w-full" arrow>
                    Dashboard
                  </Button>
                </Link>
                <Button
                  variant="secondary"
                  className="w-full"
                  onClick={handleLogout}
                  disabled={loggingOut}
                >
                  <LogOut className="w-4 h-4" strokeWidth={1.75} />
                  <span>{loggingOut ? 'Signing out...' : 'Logout'}</span>
                </Button>
              </>
            ) : (
              <Link to="/login" onClick={() => setMobileOpen(false)}>
                <Button variant="primary" className="w-full" arrow>
                  Sign in
                </Button>
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
