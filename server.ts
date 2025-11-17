import * as http from 'node:http'
import { createRequestListener } from '@remix-run/node-fetch-server'

import { router } from './app/router.ts'
import { setup } from './app/storage/storage-adapter.ts'

const server = http.createServer(
  createRequestListener(async (request) => {
    try {
      return await router.fetch(request)
    }
    catch (error) {
      console.error(error)
      return new Response('Internal Server Error', { status: 500 })
    }
  }),
)

try {
  setup()
}
catch (e) {
  console.error('Error during database setup:', e)
  process.exit(1)
}

const port = process.env.PORT ? Number.parseInt(process.env.PORT, 10) : 44100

server.listen(port, () => {
  console.log(`Bookstore is running on http://localhost:${port}`)
  console.log('')
  console.log('Demo accounts:')
  console.log('  Admin:    admin@bookstore.com / admin123')
  console.log('  Customer: customer@example.com / password123')
  console.log('')
})
