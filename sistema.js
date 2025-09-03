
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
  turmaObj.exibir();
}
