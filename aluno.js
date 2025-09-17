
class Aluno {
    constructor(nome, nota1, nota2) {
        this.nome = nome;
        this.nota1 = parseFloat(nota1) || 0;
        this.nota2 = parseFloat(nota2) || 0;
    }
    
    calcularMedia() {
        return (this.nota1 + this.nota2) / 2;
    }
    
    obterSituacao() {
        const media = this.calcularMedia();
        if (media >= 7) return "Aprovado";
        if (media >= 5) return "Recuperação";
        return "Reprovado";
    }
    
    exibir() {
        const media = this.calcularMedia();
        const situacao = this.obterSituacao();
        return `Nome: ${this.nome} | Média: ${media.toFixed(1)} | Situação: ${situacao}`;
    }
    
    validar() {
        return this.nome.trim() !== "" && 
               this.nota1 >= 0 && this.nota1 <= 10 && 
               this.nota2 >= 0 && this.nota2 <= 10;
    }
}
