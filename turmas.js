class Turma{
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
  
  get codigo(){
    return this.#codigo;
  }
  
  set codigo(novoCodigo){
    this.#codigo = novoCodigo;
  }
  
  adicionarAluno(aluno){
    this.alunos.push(aluno);
  }
  
  exibir(){
    let lista = "";
    for(let i = 0; i<this.alunos.length;i++){
      lista += this.alunos[i].exibir()+"<br>";
    }
    return lista;
  }
  
  consultarAluno(nome){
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