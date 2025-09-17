var nomes = [], medias = [], situacoes = [];

function calcularMedia(){
  let media, nota1, nota2;

  //adicionar o nome no vetor
  let nome = document.getElementById("nome").value;
  nomes.push(nome);

  //calcular a media e adicionar no vetor
  nota1 = Number(document.getElementById("n1").value);
  nota2 = Number(document.getElementById("n2").value);
  media = (nota1 + nota2)/2;
  medias.push(media);

  //calcular a situação e adicionar no vetor
  let situcao = estado(media);
  situacoes.push(situcao);

  //mostrar o resultado
  let final = "";
  for(i in nomes){
    final = final + "Nome: "+nomes[i]+"<br>Media: "+medias[i] +"<br> Situação: "+situacoes[i]+"";
  }
  document.getElementById("resultado").innerHTML = final;
}
function estado(media){
  if(media >= 6){
    return "Aprovado";
  }
  if(media >= 3 && media <6){
    return "Recuperação";
  }
  if(media < 3){
    return "Reprovado";
  }
}
function SepararSituação(){
  let aprovados =
}


