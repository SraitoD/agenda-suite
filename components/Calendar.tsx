'use client'

import { User } from 'next-auth'
import { Card } from '@nextui-org/react'

export default function Calendar({ user }: { user: User }) {
  return (
    <Card className="p-6 bg-white/80 backdrop-blur-sm">
      <h2 className="text-xl font-semibold text-pastel-800 mb-4">
        Bonjour, {user.name}!
      </h2>
      <div className="h-96 flex items-center justify-center bg-pastel-100 rounded-lg">
        <p className="text-pastel-500">
          Calendrier interactif (à implémenter)
        </p>
      </div>
    </Card>
  )
}
