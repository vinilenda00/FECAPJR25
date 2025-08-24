import React, { useState, useEffect } from "react";
import AlunoForm from "./components/AlunoForm";
import AlunoTable from "./components/AlunoTable";
import "./index.css";

const API_URL = "http://localhost:3000/alunos";

function App() {
  const [alunos, setAlunos] = useState([]);
  const [alunoEditando, setAlunoEditando] = useState(null);
  const [mensagem, setMensagem] = useState({ texto: "", tipo: "" });

  useEffect(() => {
    fetchAlunos();
  }, []);

  const fetchAlunos = async () => {
    try {
      const res = await fetch(API_URL);
      const data = await res.json();
      setAlunos(data);
    } catch {
      exibirMensagem("Erro ao carregar alunos.", "erro");
    }
  };

  const exibirMensagem = (texto, tipo) => {
    setMensagem({ texto, tipo });
    setTimeout(() => setMensagem({ texto: "", tipo: "" }), 3000);
  };

  const adicionarAluno = async (aluno) => {
    try {
      await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(aluno),
      });
      exibirMensagem("Aluno cadastrado com sucesso!", "sucesso");
      fetchAlunos();
    } catch {
      exibirMensagem("Erro ao criar aluno.", "erro");
    }
  };

  const atualizarAluno = async (id, aluno) => {
    try {
      await fetch(`${API_URL}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(aluno),
      });
      exibirMensagem("Aluno atualizado com sucesso!", "sucesso");
      setAlunoEditando(null);
      fetchAlunos();
    } catch {
      exibirMensagem("Erro ao atualizar aluno.", "erro");
    }
  };

  const excluirAluno = async (id) => {
    if (!window.confirm("Tem certeza que deseja excluir?")) return;
    try {
      await fetch(`${API_URL}/${id}`, { method: "DELETE" });
      exibirMensagem("Aluno excluído com sucesso!", "sucesso");
      fetchAlunos();
    } catch {
      exibirMensagem("Erro ao excluir aluno.", "erro");
    }
  };

  return (
    <div className="container">
      <h1>Sistema de Cadastro de Alunos</h1>
      {mensagem.texto && (
        <div className={`mensagem ${mensagem.tipo}`}>{mensagem.texto}</div>
      )}
      <AlunoForm
        onAdd={adicionarAluno}
        onUpdate={atualizarAluno}
        alunoEditando={alunoEditando}
        cancelarEdicao={() => setAlunoEditando(null)}
      />
      <AlunoTable
        alunos={alunos}
        onEdit={setAlunoEditando}
        onDelete={excluirAluno}
      />
    </div>
  );
}

export default App;
