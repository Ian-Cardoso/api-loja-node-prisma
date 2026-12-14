import { describe, it, expect, vi } from 'vitest'
import request from 'supertest'
import { app } from '../src/app.js'

vi.mock('../src/lib/prisma.js')

describe('rota inexistente', () => {
  it('GET /rota-que-nao-existe responde 404', async () => {
    const resposta = await request(app).get('/rota-que-nao-existe')

    expect(resposta.status).toBe(404)
    expect(resposta.body.erro).toBe('Rota não encontrada')
  })
})
