import express from 'express';
import prisma from '../prismaClient.js';

const router = express.Router();

router.post('/', async (req, res) => {
  const { nome, email } = req.body;
  const aluno = await prisma.aluno.create({ data: { nome, email } });
  res.status(201).json(aluno);
});

router.get('/', async (req, res) => {
  const alunos = await prisma.aluno.findMany();
  res.json(alunos);
});

export default router;