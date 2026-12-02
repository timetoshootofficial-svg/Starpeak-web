import 'server-only'
/**
 * Server-only configuration. These values come from Vercel environment
 * variables and are never sent to the browser.
 */
export interface ServerEnv {
  supabaseUrl: string
  supabaseServiceRoleKey: string
  resendApiKey: string
  emailFrom: string
  teamNotifyEmail: string
}

function read(name: string): string {
  return (process.env[name] || '').trim()
}

export function env(): ServerEnv {
  return {
    supabaseUrl: read('SUPABASE_URL'),
    supabaseServiceRoleKey: read('SUPABASE_SERVICE_ROLE_KEY'),
    resendApiKey: read('RESEND_API_KEY'),
    emailFrom: read('EMAIL_FROM'),
    teamNotifyEmail: read('TEAM_NOTIFY_EMAIL'),
  }
}

export function databaseConfigured(e = env()): boolean {
  return !!(e.supabaseUrl && e.supabaseServiceRoleKey)
}

export function emailConfigured(e = env()): boolean {
  return !!(e.resendApiKey && e.emailFrom)
}
