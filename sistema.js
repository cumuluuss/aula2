
var turmasAgrupadas = {};

function executar(){
  let nome = document.getElementById("nome").value;
  let matricula = document.getElementById("matricula").value;
  let turma = document.getElementById("turma").value;
  let professor = document.getElementById("professor").value;
  let nota1 = Number(document.getElementById("n1").value);  
  let nota2 = Number(document.getElementById("n2").value);
  
  let aluno = new Aluno(nome, nota1, nota2);
  let media = aluno.calcularMedia();
  let situacao = aluno.situacao();
  aluno.exibir();
  
  // Se a turma não existe, cria ela
  if(!turmasAgrupadas[turma]){
    turmasAgrupadas[turma] = {
      professor: professor,
      alunos: []
    };
  }
  
  // Adiciona o aluno na turma
  turmasAgrupadas[turma].alunos.push({
    nome: nome,
    matricula: matricula,
    media: media,
    situacao: situacao
  });
  
  exibirTurmasAgrupadas();
}

function exibirTurmasAgrupadas(){
  let resultado = "<h3>Alunos Agrupados por Turma:</h3>";
  
  for(let nomeTurma in turmasAgrupadas){
    resultado += "<div style='border: 2px solid #007bff; margin: 10px; padding: 15px; border-radius: 8px;'>";
    resultado += "<h4 style='color: #007bff; margin-top: 0;'>Turma: " + nomeTurma + "</h4>";
    resultado += "<strong>Professor:</strong> " + turmasAgrupadas[nomeTurma].professor + "<br><br>";
    resultado += "<strong>Alunos:</strong><br>";
    
    for(let i = 0; i < turmasAgrupadas[nomeTurma].alunos.length; i++){
      let aluno = turmasAgrupadas[nomeTurma].alunos[i];
      resultado += "<div style='border: 1px solid #ddd; margin: 5px 0; padding: 8px; background-color: #f8f9fa;'>";
      resultado += "Nome: " + aluno.nome + "<br>";
      resultado += "Matrícula: " + aluno.matricula + "<br>";
      resultado += "Média: " + aluno.media + "<br>";
      resultado += "Situação: " + aluno.situacao + "<br>";
      resultado += "</div>";
    }
    resultado += "</div>";
  }
  
  document.getElementById("nomeMatricula").innerHTML = resultado;
}

function limparCampos(){
  document.getElementById("nome").value = "";
  document.getElementById("matricula").value = "";
  document.getElementById("turma").value = "";
  document.getElementById("professor").value = "";
  document.getElementById("n1").value = "";
  document.getElementById("n2").value = "";
}
