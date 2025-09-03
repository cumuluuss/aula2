
// Simulação de dados de clima (substitua pela API real se necessário)
const dadosClima = [
  {
    cidade: "São Paulo",
    temperatura: 25,
    descricao: "Ensolarado",
    icone: "☀️",
    umidade: 60,
    vento: 15,
    visibilidade: 10,
    sensacao: 27
  },
  {
    cidade: "Rio de Janeiro",
    temperatura: 28,
    descricao: "Parcialmente nublado",
    icone: "⛅",
    umidade: 70,
    vento: 12,
    visibilidade: 8,
    sensacao: 31
  },
  {
    cidade: "Brasília",
    temperatura: 22,
    descricao: "Nublado",
    icone: "☁️",
    umidade: 55,
    vento: 18,
    visibilidade: 12,
    sensacao: 24
  },
  {
    cidade: "Salvador",
    temperatura: 30,
    descricao: "Chuva leve",
    icone: "🌦️",
    umidade: 80,
    vento: 8,
    visibilidade: 6,
    sensacao: 33
  },
  {
    cidade: "Curitiba",
    temperatura: 18,
    descricao: "Chuvoso",
    icone: "🌧️",
    umidade: 85,
    vento: 20,
    visibilidade: 5,
    sensacao: 16
  }
];

let indiceCidadeAtual = 0;

function atualizarClima() {
  // Simula mudança de cidade ou atualização de dados
  indiceCidadeAtual = (indiceCidadeAtual + 1) % dadosClima.length;
  const clima = dadosClima[indiceCidadeAtual];
  
  // Atualiza os elementos na tela
  document.getElementById('weather-location').textContent = clima.cidade + ", BR";
  document.getElementById('weather-icon').textContent = clima.icone;
  document.getElementById('temperature').textContent = clima.temperatura + "°C";
  document.getElementById('weather-description').textContent = clima.descricao;
  document.getElementById('humidity').textContent = clima.umidade + "%";
  document.getElementById('wind-speed').textContent = clima.vento + " km/h";
  document.getElementById('visibility').textContent = clima.visibilidade + " km";
  document.getElementById('feels-like').textContent = clima.sensacao + "°C";
  
  // Adiciona efeito visual de atualização
  const container = document.querySelector('.weather-container');
  container.style.transform = 'scale(0.95)';
  setTimeout(() => {
    container.style.transform = 'scale(1)';
  }, 150);
}

// Atualização automática a cada 30 segundos
setInterval(atualizarClima, 30000);

// Inicializa com dados padrão
window.addEventListener('load', function() {
  atualizarClima();
});
