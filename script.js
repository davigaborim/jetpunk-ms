// ======================================
// DADOS DOS MUNICÍPIOS
// ======================================

const MUNICIPIOS = [
    {nome:"Água Clara",lon:-52.877,lat:-19.980},
    {nome:"Alcinópolis",lon:-53.700,lat:-18.328},
    {nome:"Amambai",lon:-55.226,lat:-23.105},
    {nome:"Anastácio",lon:-55.810,lat:-20.487},
    {nome:"Anaurilândia",lon:-52.726,lat:-22.184},
    {nome:"Angélica",lon:-53.756,lat:-22.152},
    {nome:"Antônio João",lon:-55.950,lat:-22.196},
    {nome:"Aparecida do Taboado",lon:-51.090,lat:-20.088},
    {nome:"Aquidauana",lon:-55.786,lat:-20.468},
    {nome:"Aral Moreira",lon:-55.633,lat:-23.002},
    {nome:"Bataguassu",lon:-52.421,lat:-21.715},
    {nome:"Batayporã",lon:-52.820,lat:-22.295},
    {nome:"Bela Vista",lon:-56.524,lat:-22.108},
    {nome:"Bodoquena",lon:-56.713,lat:-20.542},
    {nome:"Bonito",lon:-56.482,lat:-21.120},
    {nome:"Brasilândia",lon:-52.039,lat:-21.255},
    {nome:"Caarapó",lon:-54.822,lat:-22.635},
    {nome:"Camapuã",lon:-54.043,lat:-19.531},
    {nome:"Campo Grande",lon:-54.620,lat:-20.470},
    {nome:"Caracol",lon:-57.023,lat:-22.003},
    {nome:"Cassilândia",lon:-51.733,lat:-19.115},
    {nome:"Chapadão do Sul",lon:-52.620,lat:-18.790},
    {nome:"Corguinho",lon:-54.830,lat:-19.836},
    {nome:"Coronel Sapucaia",lon:-55.533,lat:-23.275},
    {nome:"Corumbá",lon:-57.650,lat:-19.010},
    {nome:"Costa Rica",lon:-53.127,lat:-18.541},
    {nome:"Coxim",lon:-54.760,lat:-18.506},
    {nome:"Deodápolis",lon:-54.169,lat:-22.272},
    {nome:"Dois Irmãos do Buriti",lon:-55.294,lat:-20.685},
    {nome:"Douradina",lon:-54.614,lat:-22.042},
    {nome:"Dourados",lon:-54.805,lat:-22.221},
    {nome:"Eldorado",lon:-54.288,lat:-23.788},
    {nome:"Fátima do Sul",lon:-54.514,lat:-22.378},
    {nome:"Figueirão",lon:-53.635,lat:-18.680},
    {nome:"Glória de Dourados",lon:-54.233,lat:-22.414},
    {nome:"Guia Lopes da Laguna",lon:-56.113,lat:-21.459},
    {nome:"Iguatemi",lon:-54.563,lat:-23.679},
    {nome:"Inocência",lon:-51.920,lat:-19.731},
    {nome:"Itaquiraí",lon:-54.185,lat:-23.447},
    {nome:"Itaporã",lon:-54.793,lat:-22.081},
    {nome:"Ivinhema",lon:-53.820,lat:-22.305},
    {nome:"Japorã",lon:-54.434,lat:-23.891},
    {nome:"Jaraguari",lon:-54.399,lat:-20.138},
    {nome:"Jardim",lon:-56.137,lat:-21.480},
    {nome:"Jateí",lon:-54.306,lat:-22.481},
    {nome:"Juti",lon:-54.605,lat:-22.862},
    {nome:"Ladário",lon:-57.601,lat:-19.008},
    {nome:"Laguna Carapã",lon:-55.150,lat:-22.540},
    {nome:"Maracaju",lon:-55.168,lat:-21.613},
    {nome:"Miranda",lon:-56.373,lat:-20.240},
    {nome:"Mundo Novo",lon:-54.278,lat:-23.935},
    {nome:"Naviraí",lon:-54.199,lat:-23.061},
    {nome:"Nioaque",lon:-55.830,lat:-21.144},
    {nome:"Nova Alvorada do Sul",lon:-54.383,lat:-21.465},
    {nome:"Nova Andradina",lon:-53.343,lat:-22.238},
    {nome:"Novo Horizonte do Sul",lon:-53.860,lat:-22.670},
    {nome:"Paraíso das Águas",lon:-53.010,lat:-19.010},
    {nome:"Paranaíba",lon:-51.191,lat:-19.681},
    {nome:"Paranhos",lon:-55.433,lat:-23.891},
    {nome:"Pedro Gomes",lon:-54.550,lat:-18.100},
    {nome:"Ponta Porã",lon:-55.726,lat:-22.536},
    {nome:"Porto Murtinho",lon:-57.882,lat:-21.699},
    {nome:"Ribas do Rio Pardo",lon:-53.759,lat:-20.443},
    {nome:"Rio Brilhante",lon:-54.544,lat:-21.802},
    {nome:"Rio Negro",lon:-54.990,lat:-19.449},
    {nome:"Rio Verde de Mato Grosso",lon:-54.844,lat:-18.924},
    {nome:"Rochedo",lon:-54.885,lat:-19.956},
    {nome:"Santa Rita do Pardo",lon:-52.827,lat:-21.303},
    {nome:"São Gabriel do Oeste",lon:-54.565,lat:-19.398},
    {nome:"Selvíria",lon:-51.419,lat:-20.367},
    {nome:"Sete Quedas",lon:-55.041,lat:-23.973},
    {nome:"Sidrolândia",lon:-54.961,lat:-20.931},
    {nome:"Sonora",lon:-54.758,lat:-17.574},
    {nome:"Tacuru",lon:-55.014,lat:-23.635},
    {nome:"Taquarussu",lon:-53.357,lat:-22.489},
    {nome:"Terenos",lon:-54.864,lat:-20.442},
    {nome:"Três Lagoas",lon:-51.700,lat:-20.784},
    {nome:"Vicentina",lon:-54.437,lat:-22.410}
];

// ======================================
// UTIL
// ======================================

function norm(s){
    return s
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g,"")
        .toLowerCase()
        .trim();
}

const nomeMap = {};

MUNICIPIOS.forEach(m=>{
    nomeMap[norm(m.nome)] = m;
});

let acertados = new Set();
let desistido = false;

let geojson;
let projection;
let path;

const svg = d3.select("#ms-svg");

// ======================================
// INICIALIZAÇÃO
// ======================================

async function init(){

    try{

        const response = await fetch(
            "https://raw.githubusercontent.com/tbrugz/geodata-br/master/geojson/geojs-50-mun.json"
        );

        geojson = await response.json();

        render();

    }catch(e){

        console.error(e);

        document.getElementById("map-area").innerHTML =
            "Erro ao carregar mapa.";

    }

}

// ======================================
// RENDERIZA MAPA
// ======================================

function render(){

    const container = document.getElementById("map-area");

    const width = container.offsetWidth;
    const height = container.offsetHeight;

    // SOMENTE MUNICÍPIOS DO MS
    const msFeatures = geojson.features.filter(f=>{

        const codigo = String(
            f.properties.id ||
            f.properties.cod_ibge ||
            ""
        );

        return codigo.startsWith("50");

    });

    projection = d3.geoMercator()
        .fitSize(
            [width * .95, height * .95],
            {
                type:"FeatureCollection",
                features:msFeatures
            }
        );

    path = d3.geoPath().projection(projection);

    svg.selectAll("*").remove();

    // ======================================
    // DESENHA POLÍGONOS
    // ======================================

    const paths = svg.append("g")
        .selectAll("path")
        .data(msFeatures)
        .enter()
        .append("path")
        .attr("d", path)
        .attr("class", "mun");

    // ======================================
    // ASSOCIAÇÃO POR GEOLOCALIZAÇÃO
    // ======================================

    const usados = new Set();

    MUNICIPIOS.forEach(m=>{

        const ponto = [m.lon, m.lat];

        let achou = null;

        // tenta encontrar o polígono correto
        for(const feature of msFeatures){

            if(usados.has(feature)) continue;

            if(d3.geoContains(feature, ponto)){

                achou = feature;
                break;

            }

        }

        // fallback por distância do centroide
        if(!achou){

            let menor = Infinity;

            for(const feature of msFeatures){

                if(usados.has(feature)) continue;

                const centroide = d3.geoCentroid(feature);

                const dx = centroide[0] - m.lon;
                const dy = centroide[1] - m.lat;

                const dist = Math.sqrt(dx*dx + dy*dy);

                if(dist < menor){

                    menor = dist;
                    achou = feature;

                }

            }

        }

        if(achou){

            usados.add(achou);

            paths
                .filter(d=>d===achou)
                .attr("data-nome", norm(m.nome));

        }else{

            console.warn(
                "Não encontrou:",
                m.nome
            );

        }

    });

    // ======================================
    // CORREÇÃO MANUAL JARAGUARI
    // ======================================

    const jaraguariFeature = msFeatures.find(f=>{

        const centroide = d3.geoCentroid(f);

        const dx = centroide[0] - (-54.399);
        const dy = centroide[1] - (-20.138);

        const dist = Math.sqrt(dx*dx + dy*dy);

        return dist < 0.15;

    });

    if(jaraguariFeature){

        paths
            .filter(d=>d===jaraguariFeature)
            .attr("data-nome","jaraguari");

    }

    // ======================================
    // TOOLTIPS
    // ======================================

    paths
        .on("mouseover", function(event){

            const nome = d3.select(this)
                .attr("data-nome");

            if(nome && (acertados.has(nome) || desistido)){

                const m = MUNICIPIOS.find(
                    x=>norm(x.nome)===nome
                );

                if(m){

                    showTooltip(event,m.nome);

                }

            }

        })
        .on("mouseout", hideTooltip);

    // ======================================
    // BOLINHAS
    // ======================================

    svg.append("g")
        .selectAll("circle")
        .data(MUNICIPIOS)
        .enter()
        .append("circle")
        .attr("class","city-dot")
        .attr("id",d=>"dot-"+norm(d.nome))
        .attr("cx",d=>projection([d.lon,d.lat])[0])
        .attr("cy",d=>projection([d.lon,d.lat])[1]);

}

// ======================================
// TOOLTIP
// ======================================

function showTooltip(event,text){

    const t = document.getElementById("tooltip");

    t.textContent = text;

    t.style.opacity = 1;
    t.style.left = (event.pageX + 10) + "px";
    t.style.top = (event.pageY - 20) + "px";

}

function hideTooltip(){

    document.getElementById("tooltip").style.opacity = 0;

}

// ======================================
// UI
// ======================================

function updateUI(){

    const total = MUNICIPIOS.length;
    const n = acertados.size;

    document.getElementById("n-acertos").textContent = n;
    document.getElementById("n-restantes").textContent = total - n;

    const pct = Math.round((n / total) * 100);

    document.getElementById("pct").textContent = pct + "%";

    document.getElementById("progress-bar").style.width =
        pct + "%";

}

// ======================================
// INPUT
// ======================================

document
.getElementById("cidade-input")
.addEventListener("input", function(){

    if(desistido) return;

    const texto = norm(this.value);

    const municipio = nomeMap[texto];

    if(municipio && !acertados.has(texto)){

        acertados.add(texto);

        svg.select(`[data-nome="${texto}"]`)
            .classed("acerto", true);

        d3.select("#dot-" + texto)
            .classed("show", true);

        const tag = document.createElement("div");

        tag.className = "tag";
        tag.textContent = municipio.nome;

        document.getElementById("lista")
            .prepend(tag);

        const feedback =
            document.getElementById("feedback");

        feedback.textContent =
            "✓ " + municipio.nome;

        feedback.className = "ok";

        this.value = "";

        updateUI();

    }

});

// ======================================
// DESISTIR
// ======================================

document
.getElementById("btn-desistir")
.addEventListener("click", ()=>{

    desistido = true;

    document.getElementById("cidade-input")
        .disabled = true;

    MUNICIPIOS.forEach(m=>{

        const nome = norm(m.nome);

        if(!acertados.has(nome)){

            svg.select(`[data-nome="${nome}"]`)
                .classed("erro", true);

        }

    });

});

// ======================================
// RESET
// ======================================

document
.getElementById("btn-reset")
.addEventListener("click", ()=>{

    location.reload();

});

window.addEventListener("resize", render);

init();