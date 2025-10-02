'use client';

import React, { useState, useEffect } from 'react';
import { useSession } from 'next-auth/react';
import { TournamentCard } from '@/components/TournamentCard';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { LoadingSpinner } from '@/components/ui/LoadingSpinner';
import { formatTournamentStatus } from '@/lib/utils';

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

interface TournamentFilters {
  status?: string;
  limit: number;
  offset: number;
}

export default function TournamentsPage() {
  const { data: session } = useSession();
  const [tournaments, setTournaments] = useState<Tournament[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [filters, setFilters] = useState<TournamentFilters>({
    limit: 20,
    offset: 0,
  });
  const [total, setTotal] = useState(0);
  const [registeringTournament, setRegisteringTournament] = useState<string | null>(null);

  const fetchTournaments = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const queryParams = new URLSearchParams();
      if (filters.status) queryParams.append('status', filters.status);
      queryParams.append('limit', filters.limit.toString());
      queryParams.append('offset', filters.offset.toString());
      
      const response = await fetch(`/api/tournaments?${queryParams}`);
      
      if (!response.ok) {
        throw new Error('Failed to fetch tournaments');
      }
      
      const data = await response.json();
      setTournaments(data.data.tournaments);
      setTotal(data.data.total);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTournaments();
  }, [filters]);

  const handleRegister = async (tournamentId: string) => {
    if (!session) return;
    
    try {
      setRegisteringTournament(tournamentId);
      
      const response = await fetch(`/api/tournaments/${tournamentId}/register`, {
        method: 'POST',
      });
      
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to register');
      }
      
      // Refresh tournaments to update player counts
      await fetchTournaments();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Registration failed');
    } finally {
      setRegisteringTournament(null);
    }
  };

  const handleUnregister = async (tournamentId: string) => {
    if (!session) return;
    
    try {
      setRegisteringTournament(tournamentId);
      
      const response = await fetch(`/api/tournaments/${tournamentId}/unregister`, {
        method: 'DELETE',
      });
      
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to unregister');
      }
      
      // Refresh tournaments to update player counts
      await fetchTournaments();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unregistration failed');
    } finally {
      setRegisteringTournament(null);
    }
  };

  const statusOptions = [
    { value: '', label: 'All Tournaments' },
    { value: 'UPCOMING', label: 'Upcoming' },
    { value: 'REGISTRATION_OPEN', label: 'Registration Open' },
    { value: 'FULL', label: 'Full' },
    { value: 'IN_PROGRESS', label: 'In Progress' },
    { value: 'COMPLETED', label: 'Completed' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            CS2 Tournaments
          </h1>
          <p className="text-gray-600">
            Compete in 1v1 Counter-Strike 2 tournaments
          </p>
        </div>

        {/* Filters */}
        <div className="mb-6">
          <div className="flex flex-wrap gap-2">
            {statusOptions.map((option) => (
              <Button
                key={option.value}
                variant={filters.status === option.value ? 'primary' : 'outline'}
                size="sm"
                onClick={() => setFilters(prev => ({ ...prev, status: option.value || undefined, offset: 0 }))}
              >
                {option.label}
              </Button>
            ))}
          </div>
        </div>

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

        {/* Loading State */}
        {loading ? (
          <div className="flex justify-center items-center py-12">
            <LoadingSpinner size="lg" />
          </div>
        ) : (
          <>
            {/* Results Count */}
            <div className="mb-6">
              <p className="text-gray-600">
                Showing {tournaments.length} of {total} tournaments
              </p>
            </div>

            {/* Tournaments Grid */}
            {tournaments.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {tournaments.map((tournament) => (
                  <TournamentCard
                    key={tournament.id}
                    tournament={tournament}
                    showRegisterButton={!!session}
                    onRegister={handleRegister}
                    onUnregister={handleUnregister}
                    loading={registeringTournament === tournament.id}
                    canRegister={tournament.status === 'REGISTRATION_OPEN' && tournament.currentPlayers < tournament.maxPlayers}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  No tournaments found
                </h3>
                <p className="text-gray-600">
                  Try adjusting your filters or check back later for new tournaments.
                </p>
              </div>
            )}

            {/* Pagination */}
            {total > filters.limit && (
              <div className="mt-8 flex justify-center">
                <div className="flex space-x-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setFilters(prev => ({ ...prev, offset: Math.max(0, prev.offset - prev.limit) }))}
                    disabled={filters.offset === 0}
                  >
                    Previous
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setFilters(prev => ({ ...prev, offset: prev.offset + prev.limit }))}
                    disabled={filters.offset + filters.limit >= total}
                  >
                    Next
                  </Button>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
