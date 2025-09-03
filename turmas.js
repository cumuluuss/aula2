class Turmas{
  constructor (nome, matricula, turma, professor){
    this.turma = turma;
    this.nome = nome;
    this.matricula = matricula;
    this.professor = professor;
  }
  exibir(){
    let resp= "Nome: "+this.nome+"<br>Matricula: "+this.matricula+"<br>Turma: "+this.turma+"<br>Professor: "+this.professor;
    document.getElementById("nomeMatricula").innerHTML = resp;
  }
}