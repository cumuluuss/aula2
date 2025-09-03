class Aluno{
  constructor (nome, nota1, nota2){
    this.nome = nome;
    this.nota1 = nota1;
    this.nota2 = nota2;
  }
calcularMedia(){
  return (this.nota1 + this.nota2)/2;
}
  exibir(){
   let m = this.calcularMedia();
   let sit = this.situacao();
    let resp= "Nome: "+this.nome+"<br>Media: "+m+"<br>Situação: "+sit;
    document.getElementById("resultado").innerHTML = resp;
  }
  situacao(){
    let m = this.calcularMedia();
    if(m >= 6){
      return "Aprovado";
    }
    if(m >= 3 && m <6){
      return "Recuperação";
    }
    if(m < 3){
      return "Reprovado";
    }
  }
}