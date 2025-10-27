'use client'

import { signIn } from 'next-auth/react'
import { Button } from '@nextui-org/react'
import { FcGoogle } from 'react-icons/fc'

export default function LoginButton() {
  return (
    <Button
      onClick={() => signIn('google')}
      className="bg-white shadow-sm hover:shadow-md transition-shadow"
      startContent={<FcGoogle size={20} />}
    >
      Continuer avec Google
    </Button>
  )
}
