import { DEFAULT_MODEL } from '../shared/image-options'
import { DEFAULT_PROMPT_MODEL } from '../shared/prompt-options'

export type ServerEnv = {
  port: number
  dataDir: string
  imagesDir: string
  baseURL: string
  apiKey: string
  imageModel: string
  promptModel: string
  enableImageEdit: boolean
  enablePromptAssist: boolean
  maxImageCount: number
  maxConcurrentRequests: number
  requestTimeoutMs: number
}

export function loadEnv(): ServerEnv {
  const dataDir = process.env.PIXAI_DATA_DIR || 'data'
  return {
    port: toInteger(process.env.PIXAI_PORT, 3000, 1, 65535),
    dataDir,
    imagesDir: `${dataDir.replace(/[\\/]+$/, '')}/images`,
    baseURL: (process.env.PIXAI_BASE_URL || 'https://api.openai.com').replace(/\/+$/, ''),
    apiKey: process.env.PIXAI_API_KEY || '',
    imageModel: process.env.PIXAI_IMAGE_MODEL || DEFAULT_MODEL,
    promptModel: process.env.PIXAI_PROMPT_MODEL || DEFAULT_PROMPT_MODEL,
    enableImageEdit: toBoolean(process.env.PIXAI_ENABLE_IMAGE_EDIT, true),
    enablePromptAssist: toBoolean(process.env.PIXAI_ENABLE_PROMPT_ASSIST, true),
    maxImageCount: toInteger(process.env.PIXAI_MAX_IMAGE_COUNT, 4, 1, 10),
    maxConcurrentRequests: toInteger(process.env.PIXAI_MAX_CONCURRENT_REQUESTS, 5, 1, 100),
    requestTimeoutMs: toInteger(process.env.PIXAI_REQUEST_TIMEOUT_MS, 300000, 1000, 900000)
  }
}

function toBoolean(value: string | undefined, fallback: boolean): boolean {
  if (value === undefined) return fallback
  return ['1', 'true', 'yes', 'on'].includes(value.trim().toLowerCase())
}

function toInteger(value: string | undefined, fallback: number, min: number, max: number): number {
  const parsed = Number(value)
  if (!Number.isFinite(parsed)) return fallback
  return Math.min(max, Math.max(min, Math.trunc(parsed)))
}
