function calcularMedia(){
var media, nota1, nota2;
nota1= Number(document.getElementById("nota1").value);
nota2= Number(document.getElementById("nota2").value);
   media=(nota1+nota2)/2;
Document.getElementById("resultado").innerHTML= "a media"+media
}
