import { Home, Users, Shield, Trophy, Calendar } from 'lucide-react';

export function Navbar() {
  return (
    <nav className="bg-gradient-to-r from-blue-900 to-purple-900 text-white shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <Trophy className="size-8" />
            <span className="text-xl">LOL Pro Players</span>
          </div>
          <div className="flex items-center gap-6">
            <div className="flex gap-6">
              <a
                href="/"
                className="flex items-center gap-2 px-3 py-2 rounded-md hover:bg-white/10 transition-colors"
              >
                <Home className="size-4" />
                <span>首页</span>
              </a>
              <a
                href="/players"
                className="flex items-center gap-2 px-3 py-2 rounded-md hover:bg-white/10 transition-colors"
              >
                <Users className="size-4" />
                <span>选手</span>
              </a>
              <a
                href="/teams"
                className="flex items-center gap-2 px-3 py-2 rounded-md hover:bg-white/10 transition-colors"
              >
                <Shield className="size-4" />
                <span>战队</span>
              </a>
              <a
                href="/matches"
                className="flex items-center gap-2 px-3 py-2 rounded-md hover:bg-white/10 transition-colors"
              >
                <Calendar className="size-4" />
                <span>比赛</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
