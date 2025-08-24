import React, { useState, useEffect } from "react";

function AlunoForm({ onAdd, onUpdate, alunoEditando, cancelarEdicao }) {
  const [nome, setNome] = useState("");
  const [idade, setIdade] = useState("");
  const [curso, setCurso] = useState("");

  useEffect(() => {
    if (alunoEditando) {
      setNome(alunoEditando.nome);
      setIdade(alunoEditando.idade);
      setCurso(alunoEditando.curso);
    } else {
      setNome("");
      setIdade("");
      setCurso("");
    }
  }, [alunoEditando]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const aluno = { nome, idade: parseInt(idade), curso };
    if (alunoEditando) {
      onUpdate(alunoEditando.id, aluno);
    } else {
      onAdd(aluno);
    }
    setNome("");
    setIdade("");
    setCurso("");
  };

  return (
    <div className="card">
      <h2>{alunoEditando ? "Editar Aluno" : "Cadastrar Novo Aluno"}</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Nome:</label>
          <input
            type="text"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            required
          />
        </div>
        <div className="form-group">
          <label>Idade:</label>
          <input
            type="number"
            min="1"
            value={idade}
            onChange={(e) => setIdade(e.target.value)}
            required
          />
        </div>
        <div className="form-group">
          <label>Curso:</label>
          <input
            type="text"
            value={curso}
            onChange={(e) => setCurso(e.target.value)}
            required
          />
        </div>
        <button type="submit">
          {alunoEditando ? "Atualizar Aluno" : "Cadastrar Aluno"}
        </button>
        {alunoEditando && (
          <button type="button" onClick={cancelarEdicao} className="cancelar">
            Cancelar
          </button>
        )}
      </form>
    </div>
  );
}

export default AlunoForm;
