import fastifyCors from '@fastify/cors'
import fastifyEnv from '@fastify/env'
import multipart from '@fastify/multipart'
import { TypeBoxTypeProvider } from '@fastify/type-provider-typebox'
import Fastify from 'fastify'
import { authRoutes } from './features/auth/routes'
import { commentRoutes } from './features/comments/routes'
import { magazineRoutes } from './features/magazines/routes'
import { subscriptionRoutes } from './features/subscriptions/routes'
import { prisma } from './prisma-client'
import { ensureUploadDir } from './utils'

const start = async () => {
  const fastify = Fastify({
    logger: true,
  }).withTypeProvider<TypeBoxTypeProvider>()
  fastify.setErrorHandler((error, _, reply) => {
    fastify.log.error(error)
    reply.status(500).send({ error: 'Internal Server Error' })
  })
  await fastify.register(fastifyEnv, {
    data: process.env,
    confKey: 'config',
    dotenv: true,
    schema: {
      type: 'object',
      required: ['DATABASE_URL', 'PORT', 'JWT_SECRET', 'JWT_EXPIRES_IN'],
      properties: {
        DATABASE_URL: { type: 'string' },
        PORT: { type: 'number', default: 8080 },
        JWT_SECRET: { type: 'string' },
        JWT_EXPIRES_IN: { type: 'string', default: '1d' },
      },
    },
  })

  await fastify.register(fastifyCors, {
    origin: true,
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  })
  await fastify.register(multipart)
  await ensureUploadDir()

  await fastify.register(authRoutes, { prefix: '/api/auth' })
  await fastify.register(magazineRoutes, { prefix: '/api/magazines' })
  await fastify.register(subscriptionRoutes, { prefix: '/api/subscriptions' })
  await fastify.register(commentRoutes, { prefix: '/api' })

  const port = Number(process.env.PORT || 8080)
  try {
    await fastify.listen({ port })
    console.log(`Server running on port ${port}`)
  } catch (err) {
    fastify.log.error(err)
    process.exit(1)
  }
}

process.on('SIGINT', async () => {
  await prisma.$disconnect()
  process.exit(0)
})

start()
