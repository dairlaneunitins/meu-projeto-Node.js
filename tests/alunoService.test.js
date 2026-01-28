import { describe, it, expect } from 'vitest';
import { criarAluno } from '../src/services/alunoService.js';

describe('Aluno Service', () => {
  it('deve criar um aluno', async () => {
    const aluno = await criarAluno('Teste', 'teste@email.com');
    expect(aluno).toHaveProperty('id');
  });
});