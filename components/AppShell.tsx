'use client'

import { ReactNode } from 'react'
import { Home, User, Music, Heart } from 'lucide-react'
import { User as UserType } from '@/types'
import { cn } from '@/lib/utils'

interface AppShellProps {
  children: ReactNode
  currentView: string
  onNavigate: (view: string) => void
  currentUser: UserType | null
}

export function AppShell({ children, currentView, onNavigate, currentUser }: AppShellProps) {
  const navigationItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'profile', label: 'Profile', icon: User },
  ]

  return (
    <div className="min-h-screen bg-bg text-text-primary">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-surface/80 backdrop-blur-sm border-b border-surface">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Music className="w-8 h-8 text-accent" />
              <h1 className="text-2xl font-bold text-primary">TuneSphere</h1>
            </div>
            {currentUser && (
              <div className="flex items-center space-x-2">
                <img
                  src={currentUser.profilePicture}
                  alt={currentUser.username}
                  className="w-8 h-8 rounded-full"
                />
                <span className="text-sm font-medium">{currentUser.username}</span>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-6">
        {children}
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-surface/80 backdrop-blur-sm border-t border-surface">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-around py-3">
            {navigationItems.map((item) => {
              const Icon = item.icon
              const isActive = currentView === item.id

              return (
                <button
                  key={item.id}
                  onClick={() => onNavigate(item.id)}
                  className={cn(
                    'flex flex-col items-center space-y-1 px-3 py-2 rounded-lg transition-colors',
                    isActive
                      ? 'text-accent bg-accent/10'
                      : 'text-text-secondary hover:text-text-primary'
                  )}
                >
                  <Icon className="w-5 h-5" />
                  <span className="text-xs font-medium">{item.label}</span>
                </button>
              )
            })}
          </div>
        </div>
      </nav>

      {/* Bottom padding to account for fixed navigation */}
      <div className="pb-20" />
    </div>
  )
}

