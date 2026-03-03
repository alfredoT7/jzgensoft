const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseKey =
  import.meta.env.VITE_SUPABASE_ANON_KEY ||
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_DEFAULT_KEY

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseKey)

function buildUrl(path) {
  return `${supabaseUrl}/rest/v1/${path}`
}

function getHeaders() {
  return {
    apikey: supabaseKey,
    Authorization: `Bearer ${supabaseKey}`,
    'Content-Type': 'application/json',
  }
}

async function request(path, options = {}) {
  const response = await fetch(buildUrl(path), {
    ...options,
    headers: {
      ...getHeaders(),
      ...(options.headers || {}),
    },
  })

  if (!response.ok) {
    const text = await response.text()
    throw new Error(text || 'Error en Supabase')
  }

  if (response.status === 204) {
    return null
  }

  return response.json()
}

export async function selectRows(table, query = '') {
  return request(`${table}?select=*&${query}`)
}

export async function insertRow(table, payload) {
  const data = await request(table, {
    method: 'POST',
    headers: {
      Prefer: 'return=representation',
    },
    body: JSON.stringify(payload),
  })
  return Array.isArray(data) ? data[0] : data
}

function sanitizeFilename(filename) {
  return filename
    .toLowerCase()
    .replace(/[^a-z0-9.-]/g, '-')
    .replace(/-+/g, '-')
}

export async function uploadPublicImage(bucket, file, folder = 'uploads') {
  if (!file) {
    return null
  }

  const safeName = sanitizeFilename(file.name || 'image.jpg')
  const path = `${folder}/${Date.now()}-${safeName}`
  const uploadUrl = `${supabaseUrl}/storage/v1/object/${bucket}/${path}`

  const response = await fetch(uploadUrl, {
    method: 'POST',
    headers: {
      apikey: supabaseKey,
      Authorization: `Bearer ${supabaseKey}`,
      'x-upsert': 'true',
      'Content-Type': file.type || 'application/octet-stream',
    },
    body: file,
  })

  if (!response.ok) {
    const text = await response.text()
    throw new Error(text || 'No se pudo subir la imagen')
  }

  return `${supabaseUrl}/storage/v1/object/public/${bucket}/${path}`
}
