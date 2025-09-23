let turma= new Turma("Programação","Professor Luiz");

function cadastrar(){
  const nome = document.getElementById("nome").value;
  const nota1 = Number(document.getElementById("n1").value);
  const nota2 = Number(document.getElementById("n2").value);

  let aluno = new Aluno(nome,nota1,nota2);
  turma.adicionarAluno(aluno);
  document.getElementById("resultado").innerHTML = "Aluno cadastrado com sucesso!";
  
  // Limpar campos
  document.getElementById("nome").value = "";
  document.getElementById("n1").value = "";
  document.getElementById("n2").value = "";
}

function criarTurma(){
  const nome = document.getElementById("nome").value;
  const nota1 = Number(document.getElementById("n1").value);
  const nota2 = Number(document.getElementById("n2").value);
  const disciplina = document.getElementById("disciplina").value;
  const professor = document.getElementById("professor").value;

  let aluno = new Aluno(nome,nota1,nota2);
  document.getElementById("resultado").innerHTML = "Aluno cadastrado com sucesso!";
  turma.adicionarAluno(aluno);  
}
function listarTurma(){
  document.getElementById("resultado").innerHTML = turma.exibir();
  document.getElementById("dadosTurma").innerHTML = "Código: "+ turma.codigo + "<br>Disciplina: " + turma.disciplina + "<br>Professor: " + turma.professor;
}
function alterar(){
  let nome = prompt("Digite o codigo da turma que deseja alterar:");
  turma.codigo = nome;
  document.getElementById("dadosTurma").innerHTML = "codigo: "+ turma.codigo;
}