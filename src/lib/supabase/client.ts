import { createBrowserClient } from '@supabase/ssr'

export function createClient() {
  // Use environment variables if available, otherwise fallback to hardcoded values for development
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://mbxeafzneqmizvwzkasr.supabase.co'
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im1ieGVhZnpuZXFtaXp2d3prYXNyIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTg2OTM3MzAsImV4cCI6MjA3NDI2OTczMH0.ml6ydhqCCNnPUtpPxTa-hMoYqV_2c_7yucMkkkjC288'

  console.log('Supabase URL:', supabaseUrl ? 'Present' : 'Missing')
  console.log('Supabase Anon Key:', supabaseAnonKey ? 'Present' : 'Missing')

  if (!supabaseUrl || !supabaseAnonKey) {
    console.error('Missing Supabase environment variables:', {
      url: supabaseUrl,
      key: supabaseAnonKey ? 'Present' : 'Missing'
    })
    throw new Error('Missing Supabase environment variables')
  }

  return createBrowserClient(supabaseUrl, supabaseAnonKey)
}
