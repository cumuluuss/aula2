class turma{
  #codigo= "teste";
  disciplina;
  professor;
  alunos
  constructor(disciplina,professor){
    this.#codigo =this.#gerarCodigo();
    this.disciplina = disciplina;
    this.professor = professor;
    this.alunos = [];
  }
  #gerarCodigo(){
    return Math.floor(Math.random()*1000);
  }
  
  consultarAluno(){
    for(let i = 0; i<this.alunos.length;i++){
      if(this.alunos[i].nome == nome){
      return this.alunos[i].exibir();
      }
    }
  }
  listarAlunosPorSituacao(situacao){
    let lista = "";
    for(let i = 0; i<this.alunos.length;i++){
      if(this.alunos[i].verificarSituacao() == situacao){
        lista += this.alunos[i].exibir()+"<br>";
      }
    }
    return lista;
  }
}