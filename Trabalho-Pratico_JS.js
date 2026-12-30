const INICIO_EVENTO = new Date(2027, 2, 15);
const FIM_EVENTO = new Date(2027, 2, 21);

const PRECOS = {
    Geral: { util: 30, fimDeSemana: 45 },
    VIP:   { util: 50, fimDeSemana: 70 }
};

const PRECO_WORKSHOP = 25;

const SESSOES = [
    { titulo: "O Futuro da Inteligência Artificial", orador: "Marta Silva",    data: "2027-03-15", hora: "10:00" },
    { titulo: "Cibersegurança no Dia a Dia",         orador: "João Pereira",   data: "2027-03-15", hora: "15:30" },
    { titulo: "Do Código à Cloud",                   orador: "Inês Costa",     data: "2027-03-16", hora: "11:00" },
    { titulo: "Design de Interfaces Acessíveis",     orador: "Rui Almeida",    data: "2027-03-17", hora: "14:00" },
    { titulo: "Startups: da Ideia ao Produto",       orador: "Sofia Martins",  data: "2027-03-18", hora: "10:30" },
    { titulo: "Computação Quântica para Iniciantes", orador: "Pedro Santos",   data: "2027-03-19", hora: "16:00" },
    { titulo: "Dados que Contam Histórias",          orador: "Beatriz Lopes",  data: "2027-03-20", hora: "11:30" },
    { titulo: "Robótica e Sustentabilidade",         orador: "Tiago Ferreira", data: "2027-03-21", hora: "15:00" }
];

const DIAS_SEMANA = ["domingo", "segunda-feira", "terça-feira", "quarta-feira", "quinta-feira", "sexta-feira", "sábado"];

let totalAtual = 0;

function lerData(texto) {
    if (!texto) return null;
    const partes = texto.split("-");
    return new Date(Number(partes[0]), Number(partes[1]) - 1, Number(partes[2]));
}

function formatarEuros(valor) {
    return valor.toFixed(2).replace(".", ",") + "€";
}

function formatarDia(data) {
    const dia = String(data.getDate()).padStart(2, "0");
    const mes = String(data.getMonth() + 1).padStart(2, "0");
    return dia + "/" + mes + " (" + DIAS_SEMANA[data.getDay()] + ")";
}

function eFimDeSemana(data) {
    return data.getDay() === 0 || data.getDay() === 6; 
}

function arredondar(valor) {
    return Math.round(valor * 100) / 100;
}

function criar(tag, texto, classe) {
    const el = document.createElement(tag);
    if (texto) el.textContent = texto;
    if (classe) el.className = classe;
    return el;
}

function escolherSessoes(n) {
    const copia = SESSOES.slice();
    for (let i = copia.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        const temp = copia[i];
        copia[i] = copia[j];
        copia[j] = temp;
    }
    return copia.slice(0, n).sort(function (a, b) {
        return (a.data + a.hora).localeCompare(b.data + b.hora);
    });
}

function calcularPreco(tipo, quantidade, inicio, fim, comWorkshop) {
    const dias = [];
    const dia = new Date(inicio);
    while (dia <= fim) {
        const preco = eFimDeSemana(dia) ? PRECOS[tipo].fimDeSemana : PRECOS[tipo].util;
        dias.push({ data: new Date(dia), preco: preco });
        dia.setDate(dia.getDate() + 1);
    }

    let porBilhete = 0;
    for (const d of dias) porBilhete += d.preco;
    const valorBilhetes = porBilhete * quantidade;

    let percDesconto = 0;
    if (dias.length === 2) percDesconto = 10;
    else if (dias.length >= 3) percDesconto = 20;

    const desconto = arredondar(valorBilhetes * percDesconto / 100);
    const bilhetesComDesconto = arredondar(valorBilhetes - desconto);
    const workshop = comWorkshop ? PRECO_WORKSHOP * quantidade : 0;

    return {
        dias: dias,
        porBilhete: porBilhete,
        valorBilhetes: valorBilhetes,
        percDesconto: percDesconto,
        desconto: desconto,
        bilhetesComDesconto: bilhetesComDesconto,
        workshop: workshop,
        total: arredondar(bilhetesComDesconto + workshop)
    };
}

function validarFormulario(quantidade, inicio, fim) {
    const erros = [];

    if (!Number.isInteger(quantidade) || quantidade < 1 || quantidade > 6) {
        erros.push("O número de bilhetes tem de ser um número inteiro entre 1 e 6.");
    }

    if (!inicio || !fim) {
        erros.push("Indique a data de início e a data de fim.");
    } else {
        if (inicio < INICIO_EVENTO || inicio > FIM_EVENTO ||
            fim < INICIO_EVENTO || fim > FIM_EVENTO) {
            erros.push("As datas têm de estar entre 15 e 21 de março de 2027.");
        }
        if (fim < inicio) {
            erros.push("A data de fim não pode ser anterior à data de início.");
        }
    }

    return erros;
}

function emailValido(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function mostrarErros(caixa, erros) {
    caixa.innerHTML = "";
    if (erros.length === 0) {
        caixa.hidden = true;
        return;
    }
    const lista = criar("ul");
    for (const erro of erros) lista.appendChild(criar("li", erro));
    caixa.appendChild(lista);
    caixa.hidden = false;
}

function criarPrograma() {
    const bloco = criar("div", null, "resultado-bloco");
    bloco.appendChild(criar("h3", "Programa"));

    const lista = criar("ul", null, "lista-sessoes");
    for (const s of escolherSessoes(4)) {
        const item = criar("li");
        item.appendChild(criar("strong", s.titulo));
        item.appendChild(criar("span", s.orador, "sessao-orador"));
        item.appendChild(criar("span", formatarDia(lerData(s.data)) + " · " + s.hora, "sessao-data"));
        lista.appendChild(item);
    }
    bloco.appendChild(lista);
    return bloco;
}

function criarListaBilhetes(tipo, quantidade) {
    const bloco = criar("div", null, "resultado-bloco");
    bloco.appendChild(criar("h3", "Bilhetes"));

    const lista = criar("ul", null, "lista-bilhetes");
    for (let i = 1; i <= quantidade; i++) {
        lista.appendChild(criar("li", tipo + "-" + i));
    }
    bloco.appendChild(lista);
    return bloco;
}

function criarTotal(tipo, quantidade, calculo) {
    const bloco = criar("div", null, "resultado-bloco");

    const linhaTotal = criar("p", null, "total");
    linhaTotal.appendChild(document.createTextNode("Total: " + formatarEuros(calculo.total) + " ("));
    const botaoDetalhes = criar("button", "ver detalhes", "link-detalhes");
    botaoDetalhes.type = "button";
    linhaTotal.appendChild(botaoDetalhes);
    linhaTotal.appendChild(document.createTextNode(")"));
    bloco.appendChild(linhaTotal);

    const detalhes = criar("div", null, "detalhes");
    detalhes.hidden = true;

    const listaDias = criar("ul");
    for (const d of calculo.dias) {
        listaDias.appendChild(criar("li", formatarDia(d.data) + ": " + formatarEuros(d.preco)));
    }
    detalhes.appendChild(criar("p", "Preço de um bilhete " + tipo + " por dia:"));
    detalhes.appendChild(listaDias);

    detalhes.appendChild(criar("p",
        "Bilhetes: " + formatarEuros(calculo.porBilhete) + " × " + quantidade +
        " = " + formatarEuros(calculo.valorBilhetes)));

    if (calculo.percDesconto > 0) {
        detalhes.appendChild(criar("p",
            "Desconto de " + calculo.percDesconto + "% (" + calculo.dias.length + " dias): −" +
            formatarEuros(calculo.desconto) + " → " + formatarEuros(calculo.bilhetesComDesconto)));
    } else {
        detalhes.appendChild(criar("p", "Sem desconto (1 dia)."));
    }

    if (calculo.workshop > 0) {
        detalhes.appendChild(criar("p",
            "Workshop: " + quantidade + " × " + formatarEuros(PRECO_WORKSHOP) +
            " = " + formatarEuros(calculo.workshop)));
    }

    detalhes.appendChild(criar("p", "Total: " + formatarEuros(calculo.total), "detalhes-total"));
    bloco.appendChild(detalhes);

    botaoDetalhes.addEventListener("click", function () {
        detalhes.hidden = !detalhes.hidden;
        botaoDetalhes.textContent = detalhes.hidden ? "ver detalhes" : "ocultar detalhes";
    });

    return bloco;
}

document.addEventListener("DOMContentLoaded", function () {
    const formBilhetes   = document.getElementById("form-bilhetes");
    const caixaErros     = document.getElementById("erros-bilhetes");
    const resultados     = document.getElementById("resultados-bilhetes");
    const confirmacao    = document.getElementById("confirmacao-bilhetes");
    const btnConfirmar   = document.getElementById("btn-confirmar");
    const btnCancelar    = document.getElementById("btn-cancelar");
    const formComprador  = document.getElementById("form-comprador");
    const errosComprador = document.getElementById("erros-comprador");
    const mensagemFinal  = document.getElementById("mensagem-final");

    function reporConfirmacao() {
        confirmacao.hidden = true;
        formComprador.hidden = true;
        formComprador.reset();
        errosComprador.hidden = true;
        mensagemFinal.hidden = true;
        btnConfirmar.disabled = false;
    }

    formBilhetes.addEventListener("submit", function (evento) {
        evento.preventDefault();
    
        const tipo       = document.getElementById("tipo-bilhete").value;
        const quantidade = Number(document.getElementById("num-bilhetes").value);
        const inicio     = lerData(document.getElementById("data-inicio").value);
        const fim        = lerData(document.getElementById("data-fim").value);
        const comWorkshop = document.getElementById("incluir-workshop").checked;

        resultados.innerHTML = "";
        reporConfirmacao();

        const erros = validarFormulario(quantidade, inicio, fim);
        mostrarErros(caixaErros, erros);
        if (erros.length > 0) return;

        const calculo = calcularPreco(tipo, quantidade, inicio, fim, comWorkshop);
        totalAtual = calculo.total;

        resultados.appendChild(criarPrograma());
        resultados.appendChild(criarListaBilhetes(tipo, quantidade));
        resultados.appendChild(criarTotal(tipo, quantidade, calculo));

        confirmacao.hidden = false;
    });

    btnConfirmar.addEventListener("click", function () {
        formComprador.hidden = false;
        document.getElementById("nome-comprador").focus();
    });

    formComprador.addEventListener("submit", function (evento) {
        evento.preventDefault();

        const nome  = document.getElementById("nome-comprador").value.trim();
        const email = document.getElementById("email-comprador").value.trim();

        const erros = [];
        if (nome === "")  erros.push("Indique o seu nome.");
        if (email === "") erros.push("Indique o seu email.");
        else if (!emailValido(email)) erros.push("O email não tem um formato válido.");

        mostrarErros(errosComprador, erros);
        if (erros.length > 0) return;

        formComprador.hidden = true;
        btnConfirmar.disabled = true;
        mensagemFinal.textContent = "Obrigado, " + nome + "! A sua compra de " +
                                    formatarEuros(totalAtual) + " foi registada.";
        mensagemFinal.hidden = false;
    });

    btnCancelar.addEventListener("click", function () {
        resultados.innerHTML = "";
        reporConfirmacao();
        mostrarErros(caixaErros, []);
        formBilhetes.reset();
    });
});

const container = document.getElementById("speakers-container");
const setaAnterior = document.getElementById("seta-anterior");
const setaProximo = document.getElementById("seta-proximo");
setaProximo.addEventListener("click", function() {
    let limite = container.scrollWidth - container.clientWidth;
    if (container.scrollLeft >= limite -5) {
        container.scrollTo({
            left:0,
            behavior: "smooth"
        });
    } else {
        container.scrollBy({
            left: 292,
            behavior: "smooth"
        });
    }
});
setaAnterior.addEventListener("click", function() {
    let limite = container.scrollWidth - container.clientWidth;
    if (container.scrollLeft <= 5) {
        container.scrollTo({
            left:limite,
            behavior: "smooth"
        });
    } else {
        container.scrollBy({
            left: -292,
            behavior: "smooth"
        });
    }
});
setInterval(function(){
    let limite = container.scrollWidth - container.clientWidth;
    if (container.scrollLeft >= limite -5) {
        container.scrollTo({
            left: 0,
            behavior: "smooth"
        });
    } else {
        container.scrollBy({
            left: 292,
            behavior: "smooth"
        });
    }
}, 3000);

container.addEventListener("mouseenter", function(){
    setaAnterior.style.opacity = "1";
    setaProximo.style.opacity = "1";
});
speakers.addEventListener("mouseleave", function(){
    if (!setaAnterior.matches(":hover") && !setaProximo.matches(":hover")) {
        setaAnterior.style.opacity = "0";
        setaProximo.style.opacity = "0";
    }
});


    const header = document.querySelector("header");
    window.addEventListener("scroll", function(){
        if (window.scrollY > 50) {
        header.classList.add("scrolled");
    } else {
        header.classList.remove("scrolled");
    }
    });