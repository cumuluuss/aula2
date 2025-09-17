class Turma{
  constructor(codigo, professor){
    this.codigo = codigo;
    this.professor = professor;
    this.alunos = [];
  }
  adicionarAluno(aluno){
    this.alunos.push(aluno);
  }
  consultarAluno(nome){
    for(i in this.alunos){
      if(this.alunos[i].nome == nome){
        return this.alunos[i];
      }
    }
  }
}

