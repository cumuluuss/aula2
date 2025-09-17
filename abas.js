
function abrirAbas(evt, nomeAba) {
    let i, tabcontent, tablinks;
    
    // Esconder todo o conteúdo das abas
    tabcontent = document.getElementsByClassName("tabcontent");
    for (i = 0; i < tabcontent.length; i++) {
        tabcontent[i].style.display = "none";
    }
    
    // Remover a classe "active" de todos os botões das abas
    tablinks = document.getElementsByClassName("tablinks");
    for (i = 0; i < tablinks.length; i++) {
        tablinks[i].className = tablinks[i].className.replace(" active", "");
    }
    
    // Mostrar a aba selecionada e marcar o botão como ativo
    document.getElementById(nomeAba).style.display = "block";
    evt.currentTarget.className += " active";
}

// Abrir a primeira aba por padrão quando a página carregar
document.addEventListener("DOMContentLoaded", function() {
    document.getElementById("defaultOpen").click();
});
