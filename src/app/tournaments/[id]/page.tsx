'use client';

import React, { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useSession } from 'next-auth/react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { LoadingSpinner } from '@/components/ui/LoadingSpinner';
import { formatDate, formatTournamentStatus, getStatusColor } from '@/lib/utils';

interface Tournament {
  id: string;
  name: string;
  description?: string;
  map: string;
  status: string;
  maxPlayers: number;
  currentPlayers: number;
  waitlistCount?: number;
  registrationDeadline: string;
  checkinDate: string;
  startDate: string;
}

interface Registration {
  id: string;
  userId: string;
  status: string;
  registrationDate: string;
  user: {
    id: string;
    displayName: string;
    avatarUrl: string | null;
  };
}

interface TournamentDetails {
  tournament: Tournament;
  registrations: Registration[];
  canRegister: boolean;
  isRegistered: boolean;
}

export default function TournamentDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { data: session } = useSession();
  const [tournamentDetails, setTournamentDetails] = useState<TournamentDetails | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [actionLoading, setActionLoading] = useState(false);

  const tournamentId = params.id as string;

  const fetchTournamentDetails = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await fetch(`/api/tournaments/${tournamentId}`);
      
      if (!response.ok) {
        if (response.status === 404) {
          throw new Error('Tournament not found');
        }
        throw new Error('Failed to fetch tournament details');
      }
      
      const data = await response.json();
      setTournamentDetails(data.data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (tournamentId) {
      fetchTournamentDetails();
    }
  }, [tournamentId]);

  const handleRegister = async () => {
    if (!session || !tournamentDetails) return;
    
    try {
      setActionLoading(true);
      
      const response = await fetch(`/api/tournaments/${tournamentId}/register`, {
        method: 'POST',
      });
      
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to register');
      }
      
      // Refresh tournament details
      await fetchTournamentDetails();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Registration failed');
    } finally {
      setActionLoading(false);
    }
  };

  const handleUnregister = async () => {
    if (!session || !tournamentDetails) return;
    
    try {
      setActionLoading(true);
      
      const response = await fetch(`/api/tournaments/${tournamentId}/unregister`, {
        method: 'DELETE',
      });
      
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to unregister');
      }
      
      // Refresh tournament details
      await fetchTournamentDetails();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unregistration failed');
    } finally {
      setActionLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (error || !tournamentDetails) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">
            {error || 'Tournament not found'}
          </h1>
          <Button onClick={() => router.push('/tournaments')}>
            Back to Tournaments
          </Button>
        </div>
      </div>
    );
  }

  const { tournament, registrations, canRegister, isRegistered } = tournamentDetails;
  const statusColor = getStatusColor(tournament.status);
  const statusText = formatTournamentStatus(tournament.status);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Button */}
        <Button
          variant="ghost"
          onClick={() => router.push('/tournaments')}
          className="mb-6"
        >
          ← Back to Tournaments
        </Button>

        {/* Error Message */}
        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
            <p className="text-red-600">{error}</p>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setError(null)}
              className="mt-2"
            >
              Dismiss
            </Button>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Tournament Info */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <CardTitle className="text-2xl font-bold text-gray-900 mb-2">
                      {tournament.name}
                    </CardTitle>
                    <div className="flex items-center space-x-2 mb-4">
                      <Badge variant="info" size="md">
                        {tournament.map}
                      </Badge>
                      <Badge 
                        variant={tournament.status === 'REGISTRATION_OPEN' ? 'success' : 'default'} 
                        size="md"
                      >
                        {statusText}
                      </Badge>
                    </div>
                  </div>
                </div>
                
                {tournament.description && (
                  <p className="text-gray-600 text-base">
                    {tournament.description}
                  </p>
                )}
              </CardHeader>

              <CardContent>
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <h4 className="font-medium text-gray-900 mb-2">Tournament Details</h4>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-gray-500">Players:</span>
                          <span className="font-medium">
                            {tournament.currentPlayers}/{tournament.maxPlayers}
                          </span>
                        </div>
                        {tournament.waitlistCount !== undefined && tournament.waitlistCount > 0 && (
                          <div className="flex justify-between">
                            <span className="text-gray-500">Waitlist:</span>
                            <span className="font-medium text-orange-600">
                              {tournament.waitlistCount} {tournament.waitlistCount === 1 ? 'player' : 'players'}
                            </span>
                          </div>
                        )}
                        <div className="flex justify-between">
                          <span className="text-gray-500">Map:</span>
                          <span className="font-medium">{tournament.map}</span>
                        </div>
                      </div>
                    </div>
                    
                    <div>
                      <h4 className="font-medium text-gray-900 mb-2">Schedule</h4>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-gray-500">Registration Deadline:</span>
                          <span className="font-medium">
                            {formatDate(tournament.registrationDeadline)}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-500">Check-in Date:</span>
                          <span className="font-medium">
                            {formatDate(tournament.checkinDate)}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-500">Start Date:</span>
                          <span className="font-medium">
                            {formatDate(tournament.startDate)}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Registration Panel */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle>Registration</CardTitle>
              </CardHeader>
              <CardContent>
                {session ? (
                  <div className="space-y-4">
                    {isRegistered ? (
                      <div className="text-center">
                        <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                          <svg className="w-6 h-6 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                        </div>
                        <p className="text-green-600 font-medium mb-3">
                          You are registered for this tournament
                        </p>
                        <Button
                          variant="destructive"
                          onClick={handleUnregister}
                          loading={actionLoading}
                          className="w-full"
                        >
                          Unregister
                        </Button>
                      </div>
                    ) : canRegister ? (
                      <div className="text-center">
                        <Button
                          onClick={handleRegister}
                          loading={actionLoading}
                          className="w-full"
                        >
                          Register for Tournament
                        </Button>
                      </div>
                    ) : (
                      <div className="text-center">
                        <p className="text-gray-500 text-sm mb-3">
                          Registration is not available for this tournament
                        </p>
                        <Button variant="outline" disabled className="w-full">
                          Registration Closed
                        </Button>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="text-center">
                    <p className="text-gray-500 text-sm mb-3">
                      Sign in to register for tournaments
                    </p>
                    <Button
                      onClick={() => router.push('/auth/signin')}
                      className="w-full"
                    >
                      Sign In
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Registered Players */}
            <Card className="mt-6">
              <CardHeader>
                <CardTitle>Registered Players</CardTitle>
              </CardHeader>
              <CardContent>
                {registrations.length > 0 ? (
                  <div className="space-y-3">
                    {registrations.map((registration) => (
                      <div key={registration.id} className="flex items-center space-x-3">
                        {registration.user.avatarUrl ? (
                          <img
                            src={registration.user.avatarUrl}
                            alt={registration.user.displayName}
                            className="w-8 h-8 rounded-full"
                          />
                        ) : (
                          <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">
                            <span className="text-sm font-medium text-gray-600">
                              {registration.user.displayName.charAt(0)}
                            </span>
                          </div>
                        )}
                        <div className="flex-1">
                          <p className="text-sm font-medium text-gray-900">
                            {registration.user.displayName}
                          </p>
                          <p className="text-xs text-gray-500">
                            Registered {formatDate(registration.registrationDate)}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-500 text-sm text-center">
                    No players registered yet
                  </p>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
