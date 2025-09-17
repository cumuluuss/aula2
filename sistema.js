
let turma = new Turma("123B", "João Silva");

function cadastrar() {
    const nome = document.getElementById("nome").value.trim();
    const nota1 = document.getElementById("n1").value;
    const nota2 = document.getElementById("n2").value;
    
    if (!nome) {
        alert("Por favor, digite o nome do aluno!");
        return;
    }
    
    if (!nota1 || !nota2) {
        alert("Por favor, digite ambas as notas!");
        return;
    }
    
    const aluno = new Aluno(nome, nota1, nota2);
    
    if (!aluno.validar()) {
        alert("Dados inválidos! Verifique se as notas estão entre 0 e 10.");
        return;
    }
    
    if (turma.consultarAluno(nome)) {
        alert("Já existe um aluno com este nome!");
        return;
    }
    
    if (turma.adicionarAluno(aluno)) {
        alert("Aluno cadastrado com sucesso!");
        limparFormulario();
    } else {
        alert("Erro ao cadastrar aluno!");
    }
}

function listarTurma() {
    if (turma.alunos.length === 0) {
        document.getElementById("resultado").innerHTML = "<p>Nenhum aluno cadastrado.</p>";
        document.getElementById("dadosTurma").innerHTML = `Código: ${turma.codigo} - Professor: ${turma.professor}`;
        return;
    }
    
    let lista = "<h4>Lista de Alunos:</h4>";
    turma.alunos.forEach((aluno, index) => {
        lista += `<div class="aluno-item">${index + 1}. ${aluno.exibir()}</div>`;
    });
    
    const stats = turma.obterEstatisticas();
    lista += `<div class="estatisticas">
                <h4>Estatísticas:</h4>
                <p>Total de alunos: ${stats.total}</p>
                <p>Aprovados: ${stats.aprovados}</p>
                <p>Em recuperação: ${stats.recuperacao}</p>
                <p>Reprovados: ${stats.reprovados}</p>
                <p>Média geral da turma: ${stats.mediaGeral}</p>
              </div>`;
    
    document.getElementById("resultado").innerHTML = lista;
    document.getElementById("dadosTurma").innerHTML = `Código: ${turma.codigo} - Professor: ${turma.professor}`;
}

function alterar() {
    const novoCodigo = prompt("Digite o novo código da turma:");
    if (novoCodigo && novoCodigo.trim() !== "") {
        turma.codigo = novoCodigo.trim();
        alert("Código da turma alterado com sucesso!");
    }
}

function limparFormulario() {
    document.getElementById("nome").value = "";
    document.getElementById("n1").value = "";
    document.getElementById("n2").value = "";
    document.getElementById("nome").focus();
}
