const express = require('express');
const cors = require('cors');
const app = express();
const port = 3000;

app.use(cors());
app.use(express.json());

let alunos = [];
let proximoId = 1;

app.get('/alunos', (req, res) => {
  res.json(alunos);
});

app.get('/alunos/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const aluno = alunos.find(a => a.id === id);
  if (!aluno) return res.status(404).json({ erro: 'Aluno não encontrado' });
  res.json(aluno);
});

app.post('/alunos', (req, res) => {
  const { nome, idade, curso } = req.body;
  if (!nome || idade == null || !curso) {
    return res.status(400).json({ erro: 'Nome, idade e curso são obrigatórios' });
  }
  const novoAluno = { id: proximoId++, nome, idade, curso };
  alunos.push(novoAluno);
  res.status(201).json(novoAluno);
});

app.put('/alunos/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const { nome, idade, curso } = req.body;
  if (!nome || idade == null || !curso) {
    return res.status(400).json({ erro: 'Nome, idade e curso são obrigatórios' });
  }
  const index = alunos.findIndex(a => a.id === id);
  if (index === -1) return res.status(404).json({ erro: 'Aluno não encontrado' });
  alunos[index] = { id, nome, idade, curso };
  res.json(alunos[index]);
});

app.delete('/alunos/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = alunos.findIndex(a => a.id === id);
  if (index === -1) return res.status(404).json({ erro: 'Aluno não encontrado' });
  alunos.splice(index, 1);
  res.status(204).send();
});

app.listen(port, () => {
  console.log(`Servidor rodando em http://localhost:${port}`);
});
