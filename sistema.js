let turma= new Turma("asd","luiz");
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
  let lista= "";
  for(let i = 0; i<turma.alunos.length;i++){
    lista += turma.alunos[i].exibir()+"<br>";
  }
  document.getElementById("resultado").innerHTML = turma.exibir();
  document.getElementById("dadosTurma").innerHTML = "codigo: "+ turma.codigo;
  document.getElementById("disciplina").innerHTML = "Disciplina: "+ turma.disciplina;
  document.getElementById("professor").innerHTML = "Professor: "+ turma.professor;
}
function alterar(){
  let nome = prompt("Digite o codigo da turma que deseja alterar:");
  turma.codigo = nome;
  document.getElementById("dadosTurma").innerHTML = "codigo: "+ turma.codigo;
}