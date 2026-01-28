import prisma from '../prismaClient.js';

export async function criarAluno(nome, email) {
  return prisma.aluno.create({
    data: { nome, email }
  });
}