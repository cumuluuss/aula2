let turma= new Turma("Programação","Professor Luiz");

function cadastrar(){
  const nome = document.getElementById("nome").value;
  const nota1 = Number(document.getElementById("n1").value);
  const nota2 = Number(document.getElementById("n2").value);

  if(nome && !isNaN(nota1) && !isNaN(nota2)){
    let aluno = new Aluno(nome,nota1,nota2);
    turma.adicionarAluno(aluno);
    document.getElementById("resultado").innerHTML = "Aluno cadastrado com sucesso!";
    
    // Limpar campos
    document.getElementById("nome").value = "";
    document.getElementById("n1").value = "";
    document.getElementById("n2").value = "";
  } else {
    document.getElementById("resultado").innerHTML = "Por favor, preencha todos os campos do aluno corretamente!";
  }
}

function criarTurma(){
  const disciplina = document.getElementById("disciplina").value;
  const professor = document.getElementById("professor").value;

  if(disciplina && professor){
    turma = new Turma(disciplina, professor);
    document.getElementById("resultado").innerHTML = "Turma criada com sucesso!";
    document.getElementById("disciplina").value = "";
    document.getElementById("professor").value = "";
  } else {
    document.getElementById("resultado").innerHTML = "Por favor, preencha disciplina e professor!";
  }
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