import { Sparkles, Mail } from 'lucide-react'
import Link from 'next/link'

export default function SignUpSuccessPage() {
  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-background p-6">
      <div className="w-full max-w-sm">
        <div className="mb-8 flex flex-col items-center gap-2">
          <div className="flex size-12 items-center justify-center rounded-2xl bg-primary">
            <Sparkles className="size-6 text-primary-foreground" />
          </div>
          <h1 className="text-xl font-bold text-foreground">Placify</h1>
        </div>

        <div className="glass-card rounded-2xl p-6 text-center">
          <div className="mx-auto mb-4 flex size-14 items-center justify-center rounded-full bg-success/15">
            <Mail className="size-6 text-success" />
          </div>
          <h2 className="text-lg font-bold text-foreground">Check your email</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            {"We've sent you a confirmation link. Please check your email to verify your account before signing in."}
          </p>
          <Link
            href="/auth/login"
            className="mt-6 inline-block rounded-xl bg-primary px-6 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Back to Sign in
          </Link>
        </div>
      </div>
    </div>
  )
}
