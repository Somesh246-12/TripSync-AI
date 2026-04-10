import { useState } from 'react'
import { loginWithEmail, registerWithEmail, loginWithGoogle } from '../firebase.js'

export default function Login({ onLogin }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [isRegister, setIsRegister] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')
    setLoading(true)

    try {
      if (isRegister) {
        await registerWithEmail(email, password)
      } else {
        await loginWithEmail(email, password)
      }
      onLogin()
    } catch (err) {
      setError(err?.message || 'Authentication failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const handleGoogleSignIn = async () => {
    setError('')
    setLoading(true)

    try {
      await loginWithGoogle()
      onLogin()
    } catch (err) {
      setError(err?.message || 'Google sign-in failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-stone-50 flex items-center justify-center p-6">
      <div className="w-full max-w-md bg-white rounded-3xl border border-stone-200 p-8 shadow-xl shadow-stone-200">
        <div className="text-center mb-8">
          <p className="text-sm uppercase tracking-[0.3em] text-emerald-600 font-semibold">TripSync AI</p>
          <h1 className="mt-4 text-3xl font-black text-stone-900">Sign {isRegister ? 'up' : 'in'} to continue</h1>
          <p className="mt-2 text-stone-500 text-sm">Secure your itinerary with Firebase authentication.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <label className="block text-sm font-semibold text-stone-700">
            Email
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="mt-2 w-full rounded-2xl border border-stone-200 px-4 py-3 text-stone-700 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
            />
          </label>

          <label className="block text-sm font-semibold text-stone-700">
            Password
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={6}
              className="mt-2 w-full rounded-2xl border border-stone-200 px-4 py-3 text-stone-700 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
            />
          </label>

          {error && <div className="rounded-2xl bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700">{error}</div>}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-2xl bg-emerald-600 text-white font-semibold px-4 py-3 transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? 'Working…' : isRegister ? 'Create account' : 'Sign in'}
          </button>

          <button
            type="button"
            onClick={handleGoogleSignIn}
            disabled={loading}
            className="w-full rounded-2xl border border-stone-200 bg-white text-stone-800 font-semibold px-4 py-3 mt-3 transition hover:bg-stone-50 disabled:cursor-not-allowed disabled:opacity-60 flex items-center justify-center gap-3"
          >
            <span className="text-xl">G</span>
            {loading ? 'Working…' : 'Continue with Google'}
          </button>
        </form>

        <div className="mt-6 text-center text-sm text-stone-500">
          <button
            type="button"
            onClick={() => setIsRegister((value) => !value)}
            className="font-semibold text-emerald-600 hover:text-emerald-700"
          >
            {isRegister ? 'Already have an account? Sign in' : 'New here? Create an account'}
          </button>
        </div>

        <div className="mt-6 text-center text-xs text-stone-400">
          <p>Firebase email/password auth is enabled as a placeholder.</p>
        </div>
      </div>
    </div>
  )
}
