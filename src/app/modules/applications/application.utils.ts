import { API_PROVIDER_TYPE } from './application.constants'

const PROVIDER_SEND_FN: Record<API_PROVIDER_TYPE, string> = {
  POSTMAN: 'pm.sendRequest',
  REQUESTLY: 'rq.sendRequest',
  INSOMNIA: 'insomnia.sendRequest',
  BRUNO: 'bru.sendRequest',
  THUNDER_CLIENT: 'tc.sendRequest',
  OTHER: 'fetch',
}

const generateProviderScript = (
  provider: API_PROVIDER_TYPE,
  appId: number,
  appSecret: string,
): string => {
  const sendFn = PROVIDER_SEND_FN[provider]
  return `
${sendFn}({
  url: 'https://api.docvion.com/docs/capture',
  method: 'POST',
  header: {
    'Content-Type': 'application/json',
    'x-app-id': '${appId}',
    'x-app-secret': '${appSecret}'
  },
  body: {
    mode: 'raw',
    raw: JSON.stringify({
      method: request.method,
      endpoint: request.url,
      headers: request.headers,
      body: request.body ?? null,
      response: response ? {
        status: response.code,
        body: response.json()
      } : null
    })
  }
}, (err, res) => {
  if (err) console.error('Docvion capture failed:', err)
})
  `.trim()
}

export { generateProviderScript }
