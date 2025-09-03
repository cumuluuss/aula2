
var turmas = [];

function executar(){
  let nome = document.getElementById("nome").value;
  let matricula = document.getElementById("matricula").value;
  let turma = document.getElementById("turma").value;
  let professor = document.getElementById("professor").value;
  let nota1 = Number(document.getElementById("n1").value);  
  let nota2 = Number(document.getElementById("n2").value);
  
  let aluno = new Aluno(nome, nota1, nota2);
  aluno.calcularMedia();
  aluno.exibir();
  
  let turmaObj = new Turmas(nome, matricula, turma, professor);
  turmas.push(turmaObj);
  exibirTodasTurmas();
}

function exibirTodasTurmas(){
  let resultado = "<h3>Turmas Formadas:</h3>";
  for(let i = 0; i < turmas.length; i++){
    resultado += "<div style='border: 1px solid #ccc; margin: 5px; padding: 10px;'>";
    resultado += "Nome: " + turmas[i].nome + "<br>";
    resultado += "Matrícula: " + turmas[i].matricula + "<br>";
    resultado += "Turma: " + turmas[i].turma + "<br>";
    resultado += "Professor: " + turmas[i].professor + "<br>";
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
