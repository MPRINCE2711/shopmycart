import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { loadEnv } from 'vite'
import subscribe from './api/subscribe.js'

function localNewsletterApi(mode) {
  return {
    name: 'local-newsletter-api',
    configureServer(server) {
      server.middlewares.use('/api/subscribe', (req, res) => {
        const env = loadEnv(mode, process.cwd(), '')
        const apiResponse = {
          status(code) {
            res.statusCode = code
            return this
          },
          json(payload) {
            res.setHeader('Content-Type', 'application/json')
            res.end(JSON.stringify(payload))
            return this
          }
        }

        if (req.method !== 'POST') {
          return subscribe(req, apiResponse, env)
        }

        let body = ''
        let tooLarge = false
        req.on('data', (chunk) => {
          if (tooLarge) return
          body += chunk
          if (body.length > 10_000) {
            tooLarge = true
            res.statusCode = 413
            res.setHeader('Content-Type', 'application/json')
            res.end(JSON.stringify({ error: 'Request is too large.' }))
            req.resume()
          }
        })

        req.on('end', () => {
          if (tooLarge) return
          try {
            req.body = JSON.parse(body)
          } catch {
            res.statusCode = 400
            res.setHeader('Content-Type', 'application/json')
            res.end(JSON.stringify({ error: 'Invalid request.' }))
            return
          }

          subscribe(req, apiResponse, env)
        })
      })
    }
  }
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => ({
  plugins: [
    react(),
    tailwindcss(),
    localNewsletterApi(mode),
  ],
}))
