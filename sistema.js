
var turmasAgrupadas = {};

function validarCampos(){
  let nome = document.getElementById("nome").value;
  let matricula = document.getElementById("matricula").value;
  let turma = document.getElementById("turma").value;
  let professor = document.getElementById("professor").value;
  let nota1 = document.getElementById("n1").value;
  let nota2 = document.getElementById("n2").value;

  // Validar nome (apenas letras e espaços)
  if(!/^[a-zA-ZÀ-ÿ\s]+$/.test(nome) || nome.trim() === ""){
    alert("Nome deve conter apenas letras e espaços!");
    return false;
  }

  // Validar matrícula (apenas números)
  if(!/^\d+$/.test(matricula) || matricula.trim() === ""){
    alert("Matrícula deve conter apenas números!");
    return false;
  }

  // Validar turma (apenas letras, números e espaços)
  if(!/^[a-zA-Z0-9À-ÿ\s]+$/.test(turma) || turma.trim() === ""){
    alert("Turma deve conter apenas letras, números e espaços!");
    return false;
  }

  // Validar professor (apenas letras e espaços)
  if(!/^[a-zA-ZÀ-ÿ\s]+$/.test(professor) || professor.trim() === ""){
    alert("Nome do professor deve conter apenas letras e espaços!");
    return false;
  }

  // Validar nota1 (float de 0 a 10)
  let n1 = parseFloat(nota1);
  if(isNaN(n1) || n1 < 0 || n1 > 10){
    alert("Nota 1 deve ser um número entre 0 e 10!");
    return false;
  }

  // Validar nota2 (float de 0 a 10)
  let n2 = parseFloat(nota2);
  if(isNaN(n2) || n2 < 0 || n2 > 10){
    alert("Nota 2 deve ser um número entre 0 e 10!");
    return false;
  }

  return true;
}

function executar(){
  // Validar campos antes de executar
  if(!validarCampos()){
    return;
  }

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

// Funções de validação em tempo real
function validarNome(input){
  // Remove caracteres que não são letras ou espaços
  input.value = input.value.replace(/[^a-zA-ZÀ-ÿ\s]/g, '');
}

function validarMatricula(input){
  // Remove caracteres que não são números
  input.value = input.value.replace(/[^0-9]/g, '');
}

function validarTurma(input){
  // Remove caracteres que não são letras, números ou espaços
  input.value = input.value.replace(/[^a-zA-Z0-9À-ÿ\s]/g, '');
}

function validarProfessor(input){
  // Remove caracteres que não são letras ou espaços
  input.value = input.value.replace(/[^a-zA-ZÀ-ÿ\s]/g, '');
}

function validarNota(input){
  let valor = parseFloat(input.value);
  
  // Se não é um número válido, limpa o campo
  if(isNaN(valor)){
    return;
  }
  
  // Limita entre 0 e 10
  if(valor < 0){
    input.value = 0;
  } else if(valor > 10){
    input.value = 10;
  }
}

function limparCampos(){
  document.getElementById("nome").value = "";
  document.getElementById("matricula").value = "";
  document.getElementById("turma").value = "";
  document.getElementById("professor").value = "";
  document.getElementById("n1").value = "";
  document.getElementById("n2").value = "";
}
