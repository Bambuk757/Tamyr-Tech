import { getLang, translate } from '../i18n'
import type { ComparisonResult, NewPlant, Observation, Plant, SensorReading } from '../types/api'

export interface AuthSession {
  token: string
  username: string
}

export type CompareTarget = 'previous' | 'first'

/**
 * Адрес бэкенда. Если VITE_API_BASE_URL пуст (или указывает на localhost, а сайт открыт с телефона),
 * берём тот же компьютер, с которого открыт сайт, порт 8000. Так сайт работает и на ноутбуке, и на телефоне по Wi-Fi.
 */
function resolveApiBase(): string {
  const env = ((import.meta.env.VITE_API_BASE_URL as string | undefined) ?? '').trim()
  const host = window.location.hostname
  const isLocalPage = host === 'localhost' || host === '127.0.0.1'
  const envIsLocal = /\/\/(localhost|127\.0\.0\.1)/.test(env)
  if (env && !(envIsLocal && !isLocalPage)) return env
  return `${window.location.protocol}//${host}:8000`
}

export const API_BASE_URL: string = resolveApiBase()

/**
 * Случайный ID этого браузера: по нему сервер показывает человеку только его растения.
 * randomUUID не работает по http в локальной сети, поэтому используем getRandomValues.
 */
function getOwnerId(): string {
  const fresh = Array.from(crypto.getRandomValues(new Uint8Array(16)), (b) => b.toString(16).padStart(2, '0')).join('')
  try {
    const saved = localStorage.getItem('plant-owner-id')
    if (saved) return saved
    localStorage.setItem('plant-owner-id', fresh)
  } catch {
    /* хранилище недоступно: ID будет действовать до перезагрузки страницы */
  }
  return fresh
}

const OWNER_ID = getOwnerId()

/** Токен входа в аккаунт. Хранится в браузере; на каждом устройстве входят отдельно. */
const TOKEN_KEY = 'plant-token'
export function getToken(): string {
  try {
    return localStorage.getItem(TOKEN_KEY) ?? ''
  } catch {
    return ''
  }
}
export function setToken(token: string) {
  try {
    if (token) localStorage.setItem(TOKEN_KEY, token)
    else localStorage.removeItem(TOKEN_KEY)
  } catch {
    /* хранилище недоступно */
  }
}

export class ApiError extends Error {
  status?: number
  constructor(message: string, status?: number) {
    super(message)
    this.status = status
  }
}

/** Backend envelope: { success: true, data } or { success: false, error: { code, message, details } } */
interface Envelope<T> {
  success: boolean
  data?: T
  error?: { code?: string; message?: string; details?: { field?: string; message?: string }[] | null }
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  let res: Response
  try {
    const headers = new Headers(init?.headers)
    headers.set('X-User-Id', OWNER_ID)
    const token = getToken()
    if (token) headers.set('Authorization', `Bearer ${token}`)
    res = await fetch(`${API_BASE_URL}${path}`, { ...init, headers })
  } catch {
    throw new ApiError(translate('api.cantConnect', { url: API_BASE_URL }))
  }

  let body: Envelope<T> | null = null
  try {
    body = (await res.json()) as Envelope<T>
  } catch {
    /* not JSON */
  }

  if (!res.ok || !body || body.success === false) {
    const err = body?.error
    const details = err?.details?.map((d) => (d.field ? `${d.field}: ${d.message}` : d.message)).join('; ')
    const message = err?.message
      ? details
        ? `${err.message} (${details})`
        : err.message
      : translate('api.serverError', { status: res.status, path })
    throw new ApiError(message, res.status)
  }
  return body.data as T
}

const json = (body: unknown): RequestInit => ({
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(body),
})

export const api = {
  /** Any successful response counts as "connected". */
  async health(): Promise<void> {
    await request<unknown>('/api/health')
  },
  login: (username: string, password: string) => request<AuthSession>('/api/auth/login', json({ username, password })),
  register: (username: string, password: string) => request<AuthSession>('/api/auth/register', json({ username, password })),
  me: () => request<AuthSession>('/api/auth/me'),
  listPlants: () => request<Plant[]>('/api/plants'),
  createPlant: (plant: NewPlant) => request<Plant>('/api/plants', json(plant)),
  getPlant: (id: string | number) => request<Plant>(`/api/plants/${id}`),
  deletePlant: (id: string | number) => request<number>(`/api/plants/${id}`, { method: 'DELETE' }),
  deleteSpecies: (id: string | number) => request<Plant>(`/api/plants/${id}/species`, { method: 'DELETE' }),
  getObservations: (id: string | number) => request<Observation[]>(`/api/plants/${id}/observations`),
  /** Two photos side by side: the latest and the previous (or the very first) one. */
  compare: (id: string | number, against: CompareTarget = 'previous') =>
    request<ComparisonResult>(`/api/plants/${id}/compare?against=${against}`),
  /** Asks the AI what visibly changed between the two photos (takes up to ~30 s) and stores the answer. */
  compareAi: (id: string | number, against: CompareTarget = 'previous') =>
    request<ComparisonResult>(`/api/plants/${id}/compare?against=${against}&lang=${getLang()}`, { method: 'POST' }),
  getSensors: (id: string | number) => request<SensorReading[]>(`/api/plants/${id}/sensors`),
  /** Uploads a photo; the backend analyses it with AI and stores the observation. */
  analyze(image: Blob, plantId: string | number): Promise<Observation> {
    const form = new FormData()
    form.append('image', image)
    form.append('plant_id', String(plantId))
    form.append('lang', getLang()) // язык, на котором ИИ напишет ответ (ru или ky)
    return request<Observation>('/api/analyze', { method: 'POST', body: form })
  },
  // POST /api/sensors is called by the IoT device, not by the frontend.
}

/** image_url from the backend is relative (/uploads/...); make it absolute. */
export function assetUrl(path?: string | null): string | null {
  if (!path) return null
  return path.startsWith('/') ? `${API_BASE_URL}${path}` : path
}
