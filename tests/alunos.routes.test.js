import request from 'supertest';
import { describe, it, expect } from 'vitest';
import app from '../src/app.js';

describe('Rotas /alunos', () => {
  it('deve cadastrar um aluno', async () => {
    const res = await request(app)
      .post('/alunos')
      .send({ nome: 'Maria', email: 'maria@email.com' });

    expect(res.status).toBe(201);
    expect(res.body).toHaveProperty('id');
  });
});