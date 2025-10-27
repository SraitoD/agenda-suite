import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import LoginButton from '@/components/LoginButton'
import Calendar from '@/components/Calendar'

export default async function Home() {
  const session = await getServerSession(authOptions)

  return (
    <main className="min-h-screen p-8 bg-pastel-50">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-pastel-900 mb-8">
          Agenda Suite
        </h1>

        {!session ? (
          <div className="flex flex-col items-center gap-4">
            <p className="text-pastel-700">
              Connectez-vous pour accéder à votre agenda
            </p>
            <LoginButton />
          </div>
        ) : (
          <Calendar user={session.user} />
        )}
      </div>
    </main>
  )
}
