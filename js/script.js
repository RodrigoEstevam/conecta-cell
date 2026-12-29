// ======================================
// 1. MENU DE NAVEGAÇÃO
// ======================================

const botaoMenu = document.getElementById("botaoMenu");
const menuNavegacao = document.getElementById("menuNavegacao");

botaoMenu.addEventListener("click", function() {

    // Adiciona ou remove a classe aberto
    menuNavegacao.classList.toggle("aberto");

    // Verifica se o menu está aberto
    const aberto = menuNavegacao.classList.contains("aberto");

    botaoMenu.setAttribute("aria-expanded", aberto);

});

// Fecha o menu quando o usuário escolhe uma opção
const linksMenu = menuNavegacao.querySelectorAll("a");

linksMenu.forEach(function(link) {

    link.addEventListener("click", function() {
        menuNavegacao.classList.remove("aberto");
        botaoMenu.setAttribute("aria-expanded", "false");
    });

});

// ======================================
// 2. SIMULADOR DE ORÇAMENTO
// ======================================

const botaoCalcular = document.getElementById("calcular");
const resultado = document.getElementById("resultado");

// Tabela de preços fictícios
const precos = {
    tela: 350,
    bateria: 180,
    conector: 120,
    software: 90
};

// Acréscimos fictícios por marca
const marcas = {
    samsung: 1.00,
    motorola: 0.90,
    apple: 1.50,
    xiaomi: 0.95
};

// Acréscimos conforme o estado do aparelho
const estados = {
    funcionando: 0,
    parcial: 50,
    desligado: 100
};

botaoCalcular.addEventListener("click", function() {

    // Captura as opções escolhidas
    const marca = document.getElementById("marca").value;
    const servico = document.getElementById("servico").value;
    const estado = document.getElementById("estado").value;

    // Obtém os valores correspondentes
    const precoBase = precos[servico];
    const multiplicador = marcas[marca];
    const adicional = estados[estado];


    // Calcula a estimativa
    const valorFinal = (precoBase * multiplicador) + adicional;

    // Formata o valor como moeda brasileira
    const valorFormatado = valorFinal.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });

    // Apresenta o resultado
    resultado.innerHTML = "Estimativa do orçamento: " + valorFormatado;

});

// ======================================
// 3. HORÁRIO DE FUNCIONAMENTO
// ======================================

function verificarHorario() {

    const horario = document.getElementById("horario");
    const agora = new Date();
    const dia = agora.getDay();
    const hora = agora.getHours();
    const minutos = agora.getMinutes();
    const horarioAtual = hora + (minutos / 60);
    let aberto = false;

    // Segunda a sexta: 09h às 18h
    if (dia >= 1 && dia <= 5) {
        if (horarioAtual >= 9 && horarioAtual < 18) {
            aberto = true;
        }
    }

    // Sábado: 09h às 13h
    if (dia === 6) {
        if (horarioAtual >= 9 && horarioAtual < 13) {
            aberto = true;
        }
    }

    // Domingo: fechado
    if (aberto) {
        horario.textContent = "Estamos abertos!";
        horario.style.color = "#15803d";
    } else {
        horario.textContent = "Estamos fechados no momento.";
        horario.style.color = "#dc2626";
    }
}


// Executa a verificação
verificarHorario();

// Atualiza o horário a cada minuto
setInterval(verificarHorario, 60000);


// ======================================
// 4. REGISTRO DO SERVICE WORKER
// ======================================

if ("serviceWorker" in navigator) {
    window.addEventListener("load", function() {
        navigator.serviceWorker.register("./service-worker.js")
            .then(function() {
                console.log("Service Worker registrado com sucesso!");
            })
            .catch(function(erro) {
                console.log("Erro ao registrar Service Worker:", erro);
            });
    });
}