const continentes = {
    "América do Norte": {
        descricao: "A América do Norte é formada por países como Estados Unidos, Canadá e México.",
        curiosidades: [
            "Abriga as Montanhas Rochosas.",
            "Possui o Grand Canyon.",
            "É o terceiro maior continente em área."
        ]
    },

    "América do Sul": {
        descricao: "A América do Sul é conhecida por sua natureza exuberante e cultura vibrante.",
        curiosidades: [
            "Possui a Floresta Amazônica.",
            "O Rio Amazonas é o mais volumoso do mundo.",
            "Tem a Cordilheira dos Andes."
        ]
    },

    "Europa": {
        descricao: "A Europa possui grande diversidade cultural e longa história.",
        curiosidades: [
            "Berço da civilização ocidental.",
            "Maior variedade de países.",
            "Possui os Alpes."
        ]
    },

    "África": {
        descricao: "A África possui paisagens e culturas diversas.",
        curiosidades: [
            "Possui o Deserto do Saara.",
            "O Rio Nilo está localizado aqui.",
            "Abriga algumas das civilizações mais antigas."
        ]
    },

    "Ásia": {
        descricao: "A Ásia é o maior e mais populoso continente.",
        curiosidades: [
            "Possui o Monte Everest.",
            "É o continente mais populoso.",
            "Grande diversidade cultural."
        ]
    },

    "Austrália e Oceania": {
        descricao: "Inclui Austrália, Nova Zelândia e ilhas do Pacífico.",
        curiosidades: [
            "Possui a Grande Barreira de Corais.",
            "Tem fauna única como cangurus.",
            "É o menor continente."
        ]
    }
};

function mostrarInformacoes(nomeContinente) {
    const info = continentes[nomeContinente];
    const caixa = document.getElementById("infoBox");

    caixa.innerHTML = `
        <h2>${nomeContinente}</h2>
        <p>${info.descricao}</p>
        <ul>${info.curiosidades.map(c => `<li>${c}</li>`).join("")}</ul>
    `;
}

document.querySelectorAll("area").forEach(area => {
    area.addEventListener("click", (e) => {
        e.preventDefault();
        mostrarInformacoes(area.alt);
    });
});


document.getElementById("getLocation").addEventListener("click", function () {
    
    const caixa = document.getElementById("infoBox");


    if (!navigator.geolocation) {
        caixa.innerHTML = "<h2>Erro</h2><p>Seu navegador não suporta geolocalização.</p>";
        return;
    }

    caixa.innerHTML = "<h2>Localizando...</h2><p>Aguarde um momento enquanto verificamos sua localização.</p>";

    navigator.geolocation.getCurrentPosition(
        function (pos) {
            const lat = pos.coords.latitude;
            const lon = pos.coords.longitude;

            const continente = detectarContinente(lat, lon);

            mostrarInformacoes(continente);
        },

        function (erro) {
            caixa.innerHTML = `
                <h2>Não foi possível obter sua localização</h2>
                <p>${erro.message}</p>
                <p>Ative a permissão de localização e tente novamente.</p>
            `;
        }
    );

});
function detectarContinente(lat, lon) {

    if (lat > 15 && lon < -30 && lon > -170) return "América do Norte";
    if (lat < 15 && lat > -60 && lon < -30 && lon > -90) return "América do Sul";
    if (lat > 35 && lon > -10 && lon < 60) return "Europa";
    if (lat < 35 && lat > -35 && lon > -20 && lon < 55) return "África";
    if (lat > 5 && lon > 55 && lon < 180) return "Ásia";
    if (lat < -10 && lon > 110 && lon < 180) return "Austrália e Oceania";

    return "Ásia"; 
}
