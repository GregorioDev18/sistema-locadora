const API_URL = 'http://localhost:8080/api'

export async function apiRequest(endpoint, options = {}) {
  const response = await fetch(`${API_URL}${endpoint}`, {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  })

  if (!response.ok) {
    const error = await response.json().catch(() => null)

    throw new Error(
      error?.message || `Erro na requisição: ${response.status}`
    )
  }

  if (response.status === 204) {
    return null
  }

  return response.json()
}