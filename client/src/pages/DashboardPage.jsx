import React from 'react';
import { Calendar, Mail, Shield, Ticket, UserCheck, Users } from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';
import { Badge } from '../components/ui/badge.jsx';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card.jsx';

export function DashboardPage() {
  const { user } = useAuth();

  return (
    <div className="max-w-5xl mx-auto py-10 px-4 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Welcome, {user.name}</h1>
          <p className="text-muted-foreground mt-1">
            Your session is active and verified via an httpOnly cookie.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="default">{user.role}</Badge>
          <Badge variant="outline">{user.status}</Badge>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Account Details</CardTitle>
          <CardDescription>
            Loaded fresh from the database via GET /api/auth/me.
          </CardDescription>
        </CardHeader>
        <CardContent className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
          <div className="rounded-lg border p-3.5 space-y-1">
            <div className="flex items-center gap-1.5 text-muted-foreground text-xs font-medium">
              <Mail className="w-3.5 h-3.5" />
              <span>Email</span>
            </div>
            <p className="font-medium break-all">{user.email}</p>
          </div>

          <div className="rounded-lg border p-3.5 space-y-1">
            <div className="flex items-center gap-1.5 text-muted-foreground text-xs font-medium">
              <Shield className="w-3.5 h-3.5" />
              <span>Role</span>
            </div>
            <p className="font-medium">{user.role}</p>
          </div>

          <div className="rounded-lg border p-3.5 space-y-1">
            <div className="flex items-center gap-1.5 text-muted-foreground text-xs font-medium">
              <UserCheck className="w-3.5 h-3.5" />
              <span>Account Status</span>
            </div>
            <p className="font-medium">{user.status}</p>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="border-dashed">
          <CardHeader>
            <Users className="w-5 h-5 text-muted-foreground mb-1" />
            <CardTitle className="text-base">Clubs</CardTitle>
            <CardDescription>Coming in Phase 4 — browse and join campus clubs.</CardDescription>
          </CardHeader>
        </Card>

        <Card className="border-dashed">
          <CardHeader>
            <Calendar className="w-5 h-5 text-muted-foreground mb-1" />
            <CardTitle className="text-base">Events</CardTitle>
            <CardDescription>Coming in Phase 5 — discover and host events.</CardDescription>
          </CardHeader>
        </Card>

        <Card className="border-dashed">
          <CardHeader>
            <Ticket className="w-5 h-5 text-muted-foreground mb-1" />
            <CardTitle className="text-base">Tickets &amp; QR Passes</CardTitle>
            <CardDescription>Coming in Phase 6 — rotating QR passes and check-in.</CardDescription>
          </CardHeader>
        </Card>
      </div>
    </div>
  );
}
