export async function checkUrl(url: string): Promise<{
  status: 'up' | 'down'
  responseTime: number
  statusCode: number | null
}> {
  const start = Date.now()
  try {
    const res = await fetch(url, {
      method: 'GET',
      signal: AbortSignal.timeout(10000),
      headers: { 'User-Agent': 'LinkPulse-Monitor/1.0' },
    })
    const responseTime = Date.now() - start
    return {
      status: res.ok ? 'up' : 'down',
      responseTime,
      statusCode: res.status,
    }
  } catch {
    return {
      status: 'down',
      responseTime: Date.now() - start,
      statusCode: null,
    }
  }
}
