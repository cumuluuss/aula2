class Aluno{
constructor(nome,n1,n2){
  this.nome = nome;
  this.n1 = n1;
  this.n2 = n2;
  }
  calcularMedia(){
    return (this.n1 + this.n2)/2;
  }
  verificarSituacao(){
     if(this.calcularMedia()>=6){
       return "Aprovado";
     }
     if(this.calcularMedia()>=4 && this.calcularMedia()<6){
       return "Recuperação";
     }
     if(this.calcularMedia()<4){
       return "Reprovado";
     }
    }
  exibir(){
  return "Nome: "+this.nome+"<br>"+" Média: "+ this.calcularMedia()+"<br>"+" Situação: "+ this.verificarSituacao()+"<br><br>";
  }
 }
