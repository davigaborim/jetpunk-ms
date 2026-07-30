// ======================================
// DADOS DOS MUNICÍPIOS
// 79 municípios · código IBGE + sede (lon/lat)
// ======================================

const MUNICIPIOS = [
    {ibge:"5000203", nome:"Água Clara", lon:-52.877, lat:-19.98},
    {ibge:"5000252", nome:"Alcinópolis", lon:-53.7, lat:-18.328},
    {ibge:"5000609", nome:"Amambai", lon:-55.226, lat:-23.105},
    {ibge:"5000708", nome:"Anastácio", lon:-55.81, lat:-20.487},
    {ibge:"5000807", nome:"Anaurilândia", lon:-52.726, lat:-22.184},
    {ibge:"5000856", nome:"Angélica", lon:-53.756, lat:-22.152},
    {ibge:"5000906", nome:"Antônio João", lon:-55.95, lat:-22.196},
    {ibge:"5001003", nome:"Aparecida do Taboado", lon:-51.09, lat:-20.088},
    {ibge:"5001102", nome:"Aquidauana", lon:-55.786, lat:-20.468},
    {ibge:"5001243", nome:"Aral Moreira", lon:-55.633, lat:-23.002},
    {ibge:"5001508", nome:"Bandeirantes", lon:-54.3583, lat:-19.9236},
    {ibge:"5001904", nome:"Bataguassu", lon:-52.421, lat:-21.715},
    {ibge:"5002001", nome:"Batayporã", lon:-53.2711, lat:-22.2953},
    {ibge:"5002100", nome:"Bela Vista", lon:-56.524, lat:-22.108},
    {ibge:"5002159", nome:"Bodoquena", lon:-56.713, lat:-20.542},
    {ibge:"5002209", nome:"Bonito", lon:-56.482, lat:-21.12},
    {ibge:"5002308", nome:"Brasilândia", lon:-52.039, lat:-21.255},
    {ibge:"5002407", nome:"Caarapó", lon:-54.822, lat:-22.635},
    {ibge:"5002605", nome:"Camapuã", lon:-54.043, lat:-19.531},
    {ibge:"5002704", nome:"Campo Grande", lon:-54.62, lat:-20.47},
    {ibge:"5002803", nome:"Caracol", lon:-57.023, lat:-22.003},
    {ibge:"5002902", nome:"Cassilândia", lon:-51.733, lat:-19.115},
    {ibge:"5002951", nome:"Chapadão do Sul", lon:-52.62, lat:-18.79},
    {ibge:"5003108", nome:"Corguinho", lon:-54.83, lat:-19.836},
    {ibge:"5003157", nome:"Coronel Sapucaia", lon:-55.533, lat:-23.275},
    {ibge:"5003207", nome:"Corumbá", lon:-57.65, lat:-19.01},
    {ibge:"5003256", nome:"Costa Rica", lon:-53.127, lat:-18.541},
    {ibge:"5003306", nome:"Coxim", lon:-54.76, lat:-18.506},
    {ibge:"5003454", nome:"Deodápolis", lon:-54.169, lat:-22.272},
    {ibge:"5003488", nome:"Dois Irmãos do Buriti", lon:-55.294, lat:-20.685},
    {ibge:"5003504", nome:"Douradina", lon:-54.614, lat:-22.042},
    {ibge:"5003702", nome:"Dourados", lon:-54.805, lat:-22.221},
    {ibge:"5003751", nome:"Eldorado", lon:-54.288, lat:-23.788},
    {ibge:"5003801", nome:"Fátima do Sul", lon:-54.514, lat:-22.378},
    {ibge:"5003900", nome:"Figueirão", lon:-53.635, lat:-18.68},
    {ibge:"5004007", nome:"Glória de Dourados", lon:-54.233, lat:-22.414},
    {ibge:"5004106", nome:"Guia Lopes da Laguna", lon:-56.113, lat:-21.459},
    {ibge:"5004304", nome:"Iguatemi", lon:-54.563, lat:-23.679},
    {ibge:"5004403", nome:"Inocência", lon:-51.92, lat:-19.731},
    {ibge:"5004502", nome:"Itaporã", lon:-54.793, lat:-22.081},
    {ibge:"5004601", nome:"Itaquiraí", lon:-54.185, lat:-23.447},
    {ibge:"5004700", nome:"Ivinhema", lon:-53.82, lat:-22.305},
    {ibge:"5004809", nome:"Japorã", lon:-54.434, lat:-23.891},
    {ibge:"5004908", nome:"Jaraguari", lon:-54.399, lat:-20.138},
    {ibge:"5005004", nome:"Jardim", lon:-56.137, lat:-21.48},
    {ibge:"5005103", nome:"Jateí", lon:-54.306, lat:-22.481},
    {ibge:"5005152", nome:"Juti", lon:-54.605, lat:-22.862},
    {ibge:"5005202", nome:"Ladário", lon:-57.601, lat:-19.008},
    {ibge:"5005251", nome:"Laguna Carapã", lon:-55.15, lat:-22.54},
    {ibge:"5005400", nome:"Maracaju", lon:-55.168, lat:-21.613},
    {ibge:"5005608", nome:"Miranda", lon:-56.373, lat:-20.24},
    {ibge:"5005681", nome:"Mundo Novo", lon:-54.278, lat:-23.935},
    {ibge:"5005707", nome:"Naviraí", lon:-54.199, lat:-23.061},
    {ibge:"5005806", nome:"Nioaque", lon:-55.83, lat:-21.144},
    {ibge:"5006002", nome:"Nova Alvorada do Sul", lon:-54.383, lat:-21.465},
    {ibge:"5006200", nome:"Nova Andradina", lon:-53.343, lat:-22.238},
    {ibge:"5006259", nome:"Novo Horizonte do Sul", lon:-53.86, lat:-22.67},
    {ibge:"5006275", nome:"Paraíso das Águas", lon:-53.01, lat:-19.01},
    {ibge:"5006309", nome:"Paranaíba", lon:-51.191, lat:-19.681},
    {ibge:"5006358", nome:"Paranhos", lon:-55.433, lat:-23.891},
    {ibge:"5006408", nome:"Pedro Gomes", lon:-54.55, lat:-18.1},
    {ibge:"5006606", nome:"Ponta Porã", lon:-55.726, lat:-22.536},
    {ibge:"5006903", nome:"Porto Murtinho", lon:-57.882, lat:-21.699},
    {ibge:"5007109", nome:"Ribas do Rio Pardo", lon:-53.759, lat:-20.443},
    {ibge:"5007208", nome:"Rio Brilhante", lon:-54.544, lat:-21.802},
    {ibge:"5007307", nome:"Rio Negro", lon:-54.99, lat:-19.449},
    {ibge:"5007406", nome:"Rio Verde de Mato Grosso", lon:-54.844, lat:-18.924},
    {ibge:"5007505", nome:"Rochedo", lon:-54.885, lat:-19.956},
    {ibge:"5007554", nome:"Santa Rita do Pardo", lon:-52.827, lat:-21.303},
    {ibge:"5007695", nome:"São Gabriel do Oeste", lon:-54.565, lat:-19.398},
    {ibge:"5007703", nome:"Sete Quedas", lon:-55.041, lat:-23.973},
    {ibge:"5007802", nome:"Selvíria", lon:-51.419, lat:-20.367},
    {ibge:"5007901", nome:"Sidrolândia", lon:-54.961, lat:-20.931},
    {ibge:"5007935", nome:"Sonora", lon:-54.758, lat:-17.574},
    {ibge:"5007950", nome:"Tacuru", lon:-55.014, lat:-23.635},
    {ibge:"5007976", nome:"Taquarussu", lon:-53.357, lat:-22.489},
    {ibge:"5008008", nome:"Terenos", lon:-54.864, lat:-20.442},
    {ibge:"5008305", nome:"Três Lagoas", lon:-51.7, lat:-20.784},
    {ibge:"5008404", nome:"Vicentina", lon:-54.437, lat:-22.41}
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
const porIbge = {};

MUNICIPIOS.forEach(m=>{
    nomeMap[norm(m.nome)] = m;
    porIbge[m.ibge] = m;
});

let acertados = new Set();
let desistido = false;

let msFeatures = null;
let projection;
let path;

const svg = d3.select("#ms-svg");

// raio dos pinos das sedes (em pixels de tela, antes do zoom)
const R_PIN = 2;
const R_PIN_ON = 4.5;

let zoomAtual = 1;
let zoomBehavior = null;

// ======================================
// FONTES DO MAPA
// ======================================
// Principal: malha oficial do IBGE (79 municípios, atualizada).
// Cada feature traz properties.codarea = código IBGE, então o
// vínculo polígono <-> município é EXATO, sem adivinhar por
// coordenada. Reserva: geodata-br, casado pelo nome (essa base
// é de 2010 e não tem Paraíso das Águas).

const URL_IBGE =
    "https://servicodados.ibge.gov.br/api/v3/malhas/estados/50" +
    "?formato=application/vnd.geo+json&intrarregiao=municipio" +
    "&qualidade=intermediaria";

const URL_RESERVA =
    "https://raw.githubusercontent.com/tbrugz/geodata-br/master/geojson/geojs-50-mun.json";

// O d3-geo usa a convenção esférica: anel externo em sentido
// HORÁRIO, buracos em anti-horário — o inverso do RFC 7946.
// A malha do IBGE vem no padrão RFC, e com o sentido trocado o
// d3 entende cada município como "o planeta inteiro menos o
// município": geoBounds vira [-180,-90],[180,90], o fitSize
// devolve escala 0 e o mapa some. Então normalizamos aqui.

function areaAnel(anel){

    let s = 0;

    for(let i=0, j=anel.length-1; i<anel.length; j=i++){
        s += anel[j][0]*anel[i][1] - anel[i][0]*anel[j][1];
    }

    return s / 2;

}

function corrigirSentido(feature){

    const g = feature.geometry;

    if(!g) return feature;

    const polys = g.type === "Polygon"
        ? [g.coordinates]
        : g.type === "MultiPolygon"
            ? g.coordinates
            : [];

    polys.forEach(poly=>{

        poly.forEach((anel,i)=>{

            const a = areaAnel(anel);

            // externo (i=0) precisa ser horário -> área negativa
            // buracos (i>0) precisam ser anti-horário -> positiva
            if((i === 0 && a > 0) || (i > 0 && a < 0)){
                anel.reverse();
            }

        });

    });

    return feature;

}

async function carregarMalha(){

    // --- IBGE (por código) ---
    try{

        const r = await fetch(URL_IBGE);

        if(!r.ok) throw new Error("HTTP " + r.status);

        const gj = await r.json();

        const feats = gj.features.filter(f=>{
            const m = porIbge[String(f.properties.codarea)];
            if(m){
                f.municipio = m;
                corrigirSentido(f);
            }
            return !!m;
        });

        if(feats.length === MUNICIPIOS.length) return feats;

        console.warn(
            "Malha IBGE incompleta:",
            feats.length,
            "de",
            MUNICIPIOS.length
        );

    }catch(e){

        console.warn("Falha na malha do IBGE:", e);

    }

    // --- reserva (por nome) ---
    const r = await fetch(URL_RESERVA);
    const gj = await r.json();

    const feats = gj.features.filter(f=>{
        const m = nomeMap[norm(f.properties.name || "")];
        if(m){
            f.municipio = m;
            corrigirSentido(f);
        }
        return !!m;
    });

    const faltando = MUNICIPIOS.filter(
        m=>!feats.some(f=>f.municipio === m)
    );

    if(faltando.length){
        console.warn(
            "Sem polígono na base reserva:",
            faltando.map(m=>m.nome)
        );
    }

    return feats;

}

// ======================================
// INICIALIZAÇÃO
// ======================================

async function init(){

    try{

        msFeatures = await carregarMalha();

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

    if(!msFeatures) return;

    const container = document.getElementById("map-area");

    const width = container.offsetWidth;
    const height = container.offsetHeight;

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

    // tudo mora dentro deste <g>; é ele que o zoom transforma
    const raiz = svg.append("g").attr("class","raiz");

    // ======================================
    // POLÍGONOS
    // ======================================

    const paths = raiz.append("g")
        .selectAll("path")
        .data(msFeatures)
        .enter()
        .append("path")
        .attr("d", path)
        .attr("class", "mun")
        .attr("data-nome", d=>norm(d.municipio.nome));

    // no desktop o hover basta; no toque não existe hover,
    // então um toque no município revela o nome por 2s
    paths
        .on("mouseover", function(event, d){
            if(event.pointerType !== "touch"){
                revelarNome(event, d.municipio);
            }
        })
        .on("mouseout", function(event){
            if(event.pointerType !== "touch"){
                hideTooltip();
            }
        })
        .on("click", function(event, d){
            revelarNome(event, d.municipio, true);
        });

    // ======================================
    // PINOS DAS SEDES
    // ======================================

    raiz.append("g")
        .selectAll("circle")
        .data(MUNICIPIOS)
        .enter()
        .append("circle")
        .attr("class","city-dot")
        .attr("data-nome",d=>norm(d.nome))
        .attr("r", R_PIN)
        .attr("cx",d=>projection([d.lon,d.lat])[0])
        .attr("cy",d=>projection([d.lon,d.lat])[1]);

    // ======================================
    // PAN / ZOOM (arrastar e pinçar no celular)
    // ======================================

    zoomAtual = 1;

    zoomBehavior = d3.zoom()
        .scaleExtent([1, 12])
        .translateExtent([[0,0],[width,height]])
        .on("zoom", ev=>{

            zoomAtual = ev.transform.k;

            raiz.attr("transform", ev.transform);

            // o <g> escala tudo junto; os pinos precisam
            // encolher na mesma proporção pra não virarem bolas
            ajustarPinos();

            hideTooltip();

        });

    svg.call(zoomBehavior)
        // o duplo clique padrão do d3 dá zoom in; aqui ele volta
        // o mapa pro enquadramento inicial
        .on("dblclick.zoom", null)
        .on("dblclick", resetarZoom);

    // reaplica o estado atual do jogo
    aplicarEstado();

}

function resetarZoom(){

    if(!zoomBehavior) return;

    svg.transition()
        .duration(350)
        .call(zoomBehavior.transform, d3.zoomIdentity);

}

// ======================================
// PINOS: raio constante em pixels de tela
// ======================================

function ajustarPinos(){

    svg.selectAll("circle.city-dot")
        .attr("r", function(){
            const base = this.classList.contains("show")
                ? R_PIN_ON
                : R_PIN;
            return base / zoomAtual;
        })
        .attr("stroke-width", function(){
            const base = this.classList.contains("show") ? 1 : .8;
            return base / zoomAtual;
        });

}

// ======================================
// ESTADO -> MAPA
// ======================================

function aplicarEstado(){

    MUNICIPIOS.forEach(m=>{

        const nome = norm(m.nome);
        const acertou = acertados.has(nome);

        svg.select(`.mun[data-nome="${nome}"]`)
            .classed("acerto", acertou)
            .classed("erro", desistido && !acertou);

        svg.select(`circle[data-nome="${nome}"]`)
            .classed("show", acertou || desistido);

    });

    ajustarPinos();

}

// ======================================
// TOOLTIP
// ======================================

let tooltipTimer;

function revelarNome(event, municipio, sumirSozinho){

    const nome = norm(municipio.nome);

    if(!acertados.has(nome) && !desistido){
        hideTooltip();
        return;
    }

    showTooltip(event, municipio.nome);

    clearTimeout(tooltipTimer);

    if(sumirSozinho){
        tooltipTimer = setTimeout(hideTooltip, 2000);
    }

}

function showTooltip(event,text){

    const t = document.getElementById("tooltip");

    t.textContent = text;
    t.style.opacity = 1;

    // #tooltip é position:fixed -> coordenadas de viewport.
    // Preso às bordas pra não vazar da tela no celular.
    const larg = t.offsetWidth;
    const alt = t.offsetHeight;

    const x = Math.min(
        Math.max(8, event.clientX + 12),
        window.innerWidth - larg - 8
    );

    const y = Math.min(
        Math.max(8, event.clientY - alt - 10),
        window.innerHeight - alt - 8
    );

    t.style.left = x + "px";
    t.style.top = y + "px";

}

function hideTooltip(){

    clearTimeout(tooltipTimer);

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

        svg.select(`.mun[data-nome="${texto}"]`)
            .classed("acerto", true);

        svg.select(`circle[data-nome="${texto}"]`)
            .classed("show", true);

        ajustarPinos();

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

    aplicarEstado();

});

// ======================================
// RESET
// ======================================

document
.getElementById("btn-reset")
.addEventListener("click", ()=>{

    location.reload();

});

// ======================================
// RESIZE (sem perder o progresso)
// ======================================

let resizeTimer;

window.addEventListener("resize", ()=>{

    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(render, 150);

});

updateUI();
init();
