import { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { HomePage } from './components/HomePage';
import { PlayersPage } from './components/PlayersPage';
import { TeamsPage } from './components/TeamsPage';
import { MatchesPage } from './components/MatchesPage';

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [playerId, setPlayerId] = useState<string | undefined>();
  const [matchId, setMatchId] = useState<string | undefined>();

  useEffect(() => {
    // Simple routing based on pathname
    const path = window.location.pathname;
    const searchParams = new URLSearchParams(window.location.search);
    
    if (path === '/players') {
      setCurrentPage('players');
      const id = searchParams.get('id');
      setPlayerId(id || undefined);
      setMatchId(undefined);
    } else if (path === '/teams') {
      setCurrentPage('teams');
      setPlayerId(undefined);
      setMatchId(undefined);
    } else if (path === '/matches') {
      setCurrentPage('matches');
      const id = searchParams.get('id');
      setMatchId(id || undefined);
      setPlayerId(undefined);
    } else {
      setCurrentPage('home');
      setPlayerId(undefined);
      setMatchId(undefined);
    }
  }, []);

  // Intercept navigation clicks
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const anchor = target.closest('a');
      
      if (anchor && anchor.href && anchor.origin === window.location.origin) {
        e.preventDefault();
        const url = new URL(anchor.href);
        window.history.pushState({}, '', url.pathname + url.search);
        
        if (url.pathname === '/players') {
          setCurrentPage('players');
          const id = url.searchParams.get('id');
          setPlayerId(id || undefined);
          setMatchId(undefined);
        } else if (url.pathname === '/teams') {
          setCurrentPage('teams');
          setPlayerId(undefined);
          setMatchId(undefined);
        } else if (url.pathname === '/matches') {
          setCurrentPage('matches');
          const id = url.searchParams.get('id');
          setMatchId(id || undefined);
          setPlayerId(undefined);
        } else {
          setCurrentPage('home');
          setPlayerId(undefined);
          setMatchId(undefined);
        }
      }
    };

    document.addEventListener('click', handleClick);
    return () => document.removeEventListener('click', handleClick);
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      {currentPage === 'home' && <HomePage />}
      {currentPage === 'players' && <PlayersPage playerId={playerId} />}
      {currentPage === 'teams' && <TeamsPage />}
      {currentPage === 'matches' && <MatchesPage matchId={matchId} />}
    </div>
  );
}