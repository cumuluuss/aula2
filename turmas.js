
class Turma {
    constructor(codigo, professor) {
        this.codigo = codigo;
        this.professor = professor;
        this.alunos = [];
    }
    
    adicionarAluno(aluno) {
        if (aluno.validar()) {
            this.alunos.push(aluno);
            return true;
        }
        return false;
    }
    
    consultarAluno(nome) {
        return this.alunos.find(aluno => 
            aluno.nome.toLowerCase() === nome.toLowerCase()
        );
    }
    
    removerAluno(nome) {
        const index = this.alunos.findIndex(aluno => 
            aluno.nome.toLowerCase() === nome.toLowerCase()
        );
        if (index !== -1) {
            this.alunos.splice(index, 1);
            return true;
        }
        return false;
    }
    
    obterEstatisticas() {
        if (this.alunos.length === 0) {
            return { total: 0, aprovados: 0, recuperacao: 0, reprovados: 0, mediaGeral: 0 };
        }
        
        let aprovados = 0, recuperacao = 0, reprovados = 0;
        let somaMedias = 0;
        
        this.alunos.forEach(aluno => {
            const situacao = aluno.obterSituacao();
            somaMedias += aluno.calcularMedia();
            
            switch(situacao) {
                case "Aprovado": aprovados++; break;
                case "Recuperação": recuperacao++; break;
                case "Reprovado": reprovados++; break;
            }
        });
        
        return {
            total: this.alunos.length,
            aprovados,
            recuperacao,
            reprovados,
            mediaGeral: (somaMedias / this.alunos.length).toFixed(1)
        };
    }
}
