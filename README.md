<h3>1. Parte Teórica</h3>
<p>Responda de forma breve (máx. 5 linhas cada), usando suas próprias palavras.</p>

<p>:page_with_curl: 1. Explique a diferença entre <code>var</code>, <code>let</code> e <code>const</code> no JavaScript.</p>
<p>:page_with_curl: 2. O que é <code>async/await</code> e como ele facilita o trabalho com código assíncrono?</p>
<p>:page_with_curl: 3. O que é uma API e qual seu papel na comunicação entre frontend e backend?</p>
<p>:page_with_curl: 4. Cite dois métodos HTTP e explique em quais casos são usados.</p>
<p>:page_with_curl: 5. Em uma requisição ao backend, como você trataria:
<br/>a) Sucesso  
<br/>b) Erro (ex.: 404 ou 500)  
<br/>c) Resposta muito lenta (informando o usuário)  
</p>

Respostas:  
1 - `var` tem escopo global ou de função e pode ser redeclarado. `let` tem escopo de bloco e pode ser reatribuído, mas não redeclarado no mesmo escopo. `const` também tem escopo de bloco, mas não pode ser reatribuído.  

2 - `async/await` é uma forma de trabalhar com Promises de maneira mais simples e legível, parecida com código síncrono. A palavra-chave `async` define uma função assíncrona, enquanto `await` pausa sua execução até que a Promise seja resolvida.  

3 - Uma API funciona como um garçom em um restaurante: o frontend (cliente) faz o pedido, o garçom (API) leva esse pedido até a cozinha (backend) e depois traz a comida (resposta) de volta para a mesa. Ela é o intermediário que garante que a comunicação entre cliente e servidor aconteça de forma organizada.  

4 - **GET** é usado para buscar informações do servidor (ex.: listar alunos). **POST** envia dados para o servidor (ex.: cadastrar um novo aluno).  

5 -  
a) Sucesso → Mostrar os dados ou confirmar a ação ao usuário.  
b) Erro → Exibir mensagem amigável informando o problema (ex.: "Aluno não encontrado").  
c) Resposta lenta → Mostrar um loading ou aviso para o usuário aguardar.  

---

<h3>2. Parte Prática</h3>
<p>Sua missão é desenvolver uma página de cadastro de alunos com as seguintes funcionalidades:</p>
<ul>
  <li><b>Cadastro:</b> Formulário para cadastrar novos alunos (nome, idade, curso)</li>
  <li><b>Listagem:</b> Exibir todos os alunos cadastrados em uma tabela</li>
  <li><b>Edição:</b> Permitir editar dados de um aluno já cadastrado</li>
  <li><b>Deleção:</b> Permitir excluir aluno já cadastrado</li>
</ul>

<h4>2.1 Detalhes Importantes</h4>
<ul>
  <li>Backend em PHP ou Node.js</li>
  <li>Frontend em PHP com JavaScript HTML/CSS ou framework (React, Vue, etc.)</li>
  <li>Frontend e backend no mesmo projeto, mas separados em camadas</li>
  <li>Comunicação via API (use requisições HTTP)</li>
  <li>Banco de dados não é obrigatório, mas vale ponto extra</li>
  <li>Se usar banco, envie script SQL</li>
</ul>

---

<h3>2.2 Instruções para Instalação e Execução</h3>

### 📂 Clonar o repositório
```bash
git clone https://github.com/
cd SEU-PROJETO

🔧 Instalar dependências

O projeto possui backend e frontend. Instale separadamente:

Backend
cd backend
npm install

Frontend
cd ../frontend
npm install

▶️ Rodar o projeto

Abra dois terminais, um para cada camada:

Backend
cd backend
npm start

Frontend
cd frontend
npm start

🌐 Acessar a aplicação

Frontend: http://localhost:3000

Backend (API): http://localhost:5000