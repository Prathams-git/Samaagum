import React from 'react';
import { Link, Navigate, useLocation } from 'react-router-dom';
import { Loader2, ShieldAlert } from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card.jsx';

/**
 * Route guard for UI convenience only; the server always enforces auth and roles.
 * Redirects unauthenticated visitors to /login, or checks optional allowedRoles.
 */
export function ProtectedRoute({ children, allowedRoles }) {
  const { user, isLoading } = useAuth();
  const location = useLocation();

  if (isLoading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center px-4">
        <div className="flex items-center gap-2.5 text-sm text-muted-foreground">
          <Loader2 className="w-4 h-4 animate-spin text-primary" />
          <span>Loading your session...</span>
        </div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  if (Array.isArray(allowedRoles) && allowedRoles.length > 0 && !allowedRoles.includes(user.role)) {
    return (
      <div className="max-w-md mx-auto py-16 px-4">
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2 text-destructive dark:text-red-400 mb-1">
              <ShieldAlert className="w-5 h-5" />
              <span className="text-xs font-semibold uppercase tracking-wider">Access Denied</span>
            </div>
            <CardTitle className="text-xl">You do not have access to this page</CardTitle>
            <CardDescription>
              Your account role ({user.role}) is not permitted to view this area.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Link
              to="/dashboard"
              className="text-sm font-medium text-primary hover:underline"
            >
              Return to Dashboard &rarr;
            </Link>
          </CardContent>
        </Card>
      </div>
    );
  }

  return children;
}
