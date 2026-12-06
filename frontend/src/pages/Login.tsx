import { type FormEvent, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useI18n } from '../i18n/LanguageContext'

export default function Login() {
  const { t } = useI18n()
  const { login, register } = useAuth()
  const navigate = useNavigate()
  const [mode, setMode] = useState<'login' | 'register'>('login')
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)

  async function submit(e: FormEvent) {
    e.preventDefault()
    setBusy(true)
    setError(null)
    try {
      await (mode === 'login' ? login : register)(username, password)
      navigate('/plants')
    } catch (err) {
      setError(err instanceof Error ? err.message : t('common.wentWrong'))
    } finally {
      setBusy(false)
    }
  }

  const input = 'w-full rounded-lg border border-mist-line bg-mist-card px-3 py-2 text-sm'
  return (
    <div className="mx-auto max-w-sm">
      <h1 className="font-display text-3xl font-bold">{mode === 'login' ? t('auth.login') : t('auth.register')}</h1>
      <p className="mt-2 text-sm text-bark">{t('auth.hint')}</p>
      <form onSubmit={submit} className="mt-6 space-y-3">
        <label className="block text-sm">
          {t('auth.username')}
          <input className={input} value={username} onChange={(e) => setUsername(e.target.value)}
            autoComplete="username" autoCapitalize="none" required minLength={3} maxLength={30} />
        </label>
        <label className="block text-sm">
          {t('auth.password')}
          <input className={input} type="password" value={password} onChange={(e) => setPassword(e.target.value)}
            autoComplete={mode === 'login' ? 'current-password' : 'new-password'} required minLength={6} />
        </label>
        {error && <p role="alert" className="text-sm text-blight">{error}</p>}
        <button type="submit" disabled={busy}
          className="w-full rounded-lg bg-fern px-4 py-2 text-sm font-semibold text-white disabled:opacity-60">
          {busy ? t('common.loading') : mode === 'login' ? t('auth.login') : t('auth.register')}
        </button>
      </form>
      <button type="button" className="mt-4 text-sm text-fern underline"
        onClick={() => { setMode(mode === 'login' ? 'register' : 'login'); setError(null) }}>
        {mode === 'login' ? t('auth.toRegister') : t('auth.toLogin')}
      </button>
    </div>
  )
}
