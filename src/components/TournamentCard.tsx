'use client';

import React from 'react';
import Link from 'next/link';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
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

interface TournamentCardProps {
  tournament: Tournament;
  showRegisterButton?: boolean;
  onRegister?: (tournamentId: string) => void;
  onUnregister?: (tournamentId: string) => void;
  isRegistered?: boolean;
  canRegister?: boolean;
  loading?: boolean;
}

export function TournamentCard({
  tournament,
  showRegisterButton = true,
  onRegister,
  onUnregister,
  isRegistered = false,
  canRegister = false,
  loading = false,
}: TournamentCardProps) {
  const statusColor = getStatusColor(tournament.status);
  const statusText = formatTournamentStatus(tournament.status);

  return (
    <Card className="hover:shadow-md transition-shadow duration-200">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <CardTitle className="text-lg font-semibold text-gray-900 mb-2">
              {tournament.name}
            </CardTitle>
            <div className="flex items-center space-x-2 mb-2">
              <Badge variant="info" size="sm">
                {tournament.map}
              </Badge>
              <Badge 
                variant={tournament.status === 'REGISTRATION_OPEN' ? 'success' : 'default'} 
                size="sm"
              >
                {statusText}
              </Badge>
            </div>
          </div>
        </div>
        
        {tournament.description && (
          <p className="text-gray-600 text-sm mt-2 line-clamp-2">
            {tournament.description}
          </p>
        )}
      </CardHeader>

      <CardContent>
        <div className="space-y-3">
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-500">Players:</span>
            <span className="font-medium">
              {tournament.currentPlayers}/{tournament.maxPlayers}
            </span>
          </div>
          
          {tournament.waitlistCount !== undefined && tournament.waitlistCount > 0 && (
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-500">Waitlist:</span>
              <span className="font-medium text-orange-600">
                {tournament.waitlistCount} {tournament.waitlistCount === 1 ? 'player' : 'players'}
              </span>
            </div>
          )}
          
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-500">Registration Deadline:</span>
            <span className="font-medium">
              {formatDate(tournament.registrationDeadline)}
            </span>
          </div>
          
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-500">Start Date:</span>
            <span className="font-medium">
              {formatDate(tournament.startDate)}
            </span>
          </div>
        </div>
      </CardContent>

      <CardFooter className="flex flex-col space-y-2">
        <div className="flex w-full space-x-2">
          <Link href={`/tournaments/${tournament.id}`} className="flex-1">
            <Button variant="outline" size="sm" className="w-full">
              View Details
            </Button>
          </Link>
          
          {showRegisterButton && (
            <>
              {isRegistered ? (
                <Button
                  variant="destructive"
                  size="sm"
                  onClick={() => onUnregister?.(tournament.id)}
                  loading={loading}
                  className="flex-1"
                >
                  Unregister
                </Button>
              ) : (
                <Button
                  size="sm"
                  onClick={() => onRegister?.(tournament.id)}
                  disabled={!canRegister}
                  loading={loading}
                  className="flex-1"
                >
                  Register
                </Button>
              )}
            </>
          )}
        </div>
        
        {!canRegister && !isRegistered && tournament.status === 'REGISTRATION_OPEN' && (
          <p className="text-xs text-gray-500 text-center">
            Registration not available
          </p>
        )}
      </CardFooter>
    </Card>
  );
}
