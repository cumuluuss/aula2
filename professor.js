class Professor{
  constructor(nome, disciplina, id){
    this.nome = nome;
    this.disciplina = disciplina;
    this.id = id;
  }
  exibir(){
    return "Nome: "+this.nome+"<br>"+"Disciplina: "+this.disciplina+"<br>"+"ID: "+this.id;
  }
}