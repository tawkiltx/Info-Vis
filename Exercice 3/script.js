// Dimensions du graphique
const width = window.innerWidth * 0.9// Utiliser 90% de la largeur de l'écran
const height = window.innerHeight * 0.9; // Utiliser 90% de la hauteur de l'écran



// Créer un élément div pour l'info-bulle
const tooltip = d3.select("body").append("div")
    .style("position", "absolute")
    .style("background-color", "white")
    .style("border", "1px solid #ccc")
    .style("padding", "5px")
    .style("border-radius", "5px")
    .style("visibility", "hidden")
    .style("font-size", "16px") // Taille de police augmentée pour meilleure visibilité
    .style("color", "#333");

// Données du graphe (nœuds et liens)
const data = {
    nodes: [
        { id: "ARG", group: 1 }, { id: "AUT", group: 2 }, { id: "BEL", group: 3 }, { id: "BGR", group: 4 },
        { id: "BRA", group: 5 }, { id: "CHE", group: 6 }, { id: "CHL", group: 7 }, { id: "CMR", group: 8 },
        { id: "COL", group: 9 }, { id: "DEU", group: 10 }, { id: "DNK", group: 11 }, { id: "ESP", group: 12 },
        { id: "FRA", group: 13 }, { id: "GBR", group: 14 }, { id: "GRE", group: 15 }, { id: "HRV", group: 16 },
        { id: "IRN", group: 17 }, { id: "ITA", group: 18 }, { id: "JAM", group: 19 }, { id: "JPN", group: 20 },
        { id: "KOR", group: 21 }, { id: "MAR", group: 22 }, { id: "MEX", group: 23 }, { id: "NGA", group: 24 },
        { id: "NLD", group: 25 }, { id: "NOR", group: 26 }, { id: "PRT", group: 27 }, { id: "PRY", group: 28 },
        { id: "ROM", group: 29 }, { id: "SCO", group: 30 }, { id: "TUN", group: 31 }, { id: "TUR", group: 32 },
        { id: "USA", group: 33 }, { id: "YUG", group: 34 }, { id: "ZAF", group: 35 }
    ],
    links: [
        { source: "ARG", target: "ESP", value: 4 },
        { source: "ARG", target: "ITA", value: 9 },
        { source: "AUT", target: "DEU", value: 7 },
        { source: "AUT", target: "ESP", value: 1 },
        { source: "AUT", target: "FRA", value: 1 },
        { source: "AUT", target: "GBR", value: 1 },
        { source: "AUT", target: "ITA", value: 1 },
        { source: "BEL", target: "DEU", value: 2 },
        { source: "BEL", target: "FRA", value: 2 },
        { source: "BEL", target: "ITA", value: 2 },
        { source: "BEL", target: "NLD", value: 2 },
        { source: "BGR", target: "DEU", value: 4 },
        { source: "BGR", target: "ESP", value: 1 },
        { source: "BGR", target: "PRT", value: 1 },
        { source: "BGR", target: "TUR", value: 4 },
        { source: "BRA", target: "ESP", value: 4 },
        { source: "BRA", target: "FRA", value: 1 },
        { source: "BRA", target: "ITA", value: 5 },
        { source: "BRA", target: "JPN", value: 1 },
        { source: "BRA", target: "PRT", value: 1 },
        { source: "CHL", target: "ARG", value: 1 },
        { source: "CHL", target: "ITA", value: 1 },
        { source: "CHL", target: "USA", value: 1 },
        { source: "CMR", target: "AUT", value: 1 },
        { source: "CMR", target: "DEU", value: 1 },
        { source: "CMR", target: "ESP", value: 2 },
        { source: "CMR", target: "FRA", value: 7 },
        { source: "CMR", target: "GRE", value: 1 },
        { source: "CMR", target: "ITA", value: 2 },
        { source: "CMR", target: "JPN", value: 2 },
        { source: "CMR", target: "PRT", value: 2 },
        { source: "CMR", target: "TUR", value: 2 },
        { source: "COL", target: "ARG", value: 3 },
        { source: "COL", target: "BRA", value: 2 },
        { source: "COL", target: "ESP", value: 1 },
        { source: "COL", target: "ITA", value: 1 },
        { source: "COL", target: "USA", value: 2 },
        { source: "DEU", target: "ESP", value: 1 },
        { source: "DEU", target: "FRA", value: 1 },
        { source: "DEU", target: "ITA", value: 2 },
        { source: "DNK", target: "DEU", value: 3 },
        { source: "DNK", target: "ESP", value: 1 },
        { source: "DNK", target: "GBR", value: 6 },
        { source: "DNK", target: "ITA", value: 1 },
        { source: "DNK", target: "NLD", value: 1 },
        { source: "DNK", target: "SCO", value: 3 },
        { source: "DNK", target: "TUR", value: 1 },
        { source: "HRV", target: "AUT", value: 1 },
        { source: "HRV", target: "DEU", value: 2 },
        { source: "HRV", target: "ESP", value: 4 },
        { source: "HRV", target: "GBR", value: 2 },
        { source: "HRV", target: "ITA", value: 4 },
        { source: "HRV", target: "TUR", value: 1 },
        { source: "IRN", target: "DEU", value: 3 },
        { source: "ITA", target: "ESP", value: 2 },
        { source: "ITA", target: "FRA", value: 1 },
        { source: "ITA", target: "GBR", value: 2 },
        { source: "JAM", target: "GBR", value: 7 },
        { source: "KOR", target: "FRA", value: 1 },
        { source: "KOR", target: "JPN", value: 4 },
        { source: "MAR", target: "DEU", value: 3 },
        { source: "MAR", target: "ESP", value: 4 },
        { source: "MAR", target: "FRA", value: 1 },
        { source: "MAR", target: "ITA", value: 1 },
        { source: "MAR", target: "PRT", value: 3 },
        { source: "MAR", target: "TUN", value: 1 },
        { source: "NGA", target: "BEL", value: 2 },
        { source: "NGA", target: "CHE", value: 1 },
        { source: "NGA", target: "DEU", value: 1 },
        { source: "NGA", target: "ESP", value: 4 },
        { source: "NGA", target: "FRA", value: 3 },
        { source: "NGA", target: "ITA", value: 2 },
        { source: "NGA", target: "NLD", value: 3 },
        { source: "NGA", target: "TUR", value: 3 },
        { source: "NGA", target: "USA", value: 1 },
        { source: "NGA", target: "ZAF", value: 1 },
        { source: "NLD", target: "DEU", value: 1 },
        { source: "NLD", target: "ESP", value: 5 },
        { source: "NLD", target: "GBR", value: 4 },
        { source: "NLD", target: "ITA", value: 2 },
        { source: "NOR", target: "DEU", value: 3 },
        { source: "NOR", target: "ESP", value: 1 },
        { source: "NOR", target: "GBR", value: 12 },
        { source: "NOR", target: "GRE", value: 2 },
        { source: "NOR", target: "ITA", value: 1 },
        { source: "NOR", target: "SCO", value: 3 },
        { source: "PRY", target: "BRA", value: 10 },
        { source: "PRY", target: "ESP", value: 2 },
        { source: "PRY", target: "MEX", value: 1 },
        { source: "ROM", target: "BEL", value: 1 },
        { source: "ROM", target: "DEU", value: 2 },
        { source: "ROM", target: "ESP", value: 6 },
        { source: "ROM", target: "GBR", value: 2 },
        { source: "ROM", target: "GRE", value: 2 },
        { source: "ROM", target: "NLD", value: 1 },
        { source: "ROM", target: "TUR", value: 4 },
        { source: "SCO", target: "FRA", value: 1 },
        { source: "SCO", target: "GBR", value: 7 },
        { source: "TUN", target: "DEU", value: 2 },
        { source: "TUN", target: "FRA", value: 3 },
        { source: "USA", target: "DEU", value: 2 },
        { source: "USA", target: "GBR", value: 2 },
        { source: "USA", target: "NLD", value: 1 },
        { source: "YUG", target: "DEU", value: 1 },
        { source: "YUG", target: "ESP", value: 9 },
        { source: "YUG", target: "FRA", value: 1 },
        { source: "YUG", target: "GBR", value: 1 },
        { source: "YUG", target: "ITA", value: 7 },
        { source: "YUG", target: "JPN", value: 2 },
        { source: "ZAF", target: "AUT", value: 1 },
        { source: "ZAF", target: "CHE", value: 1 },
        { source: "ZAF", target: "DEU", value: 2 },
        { source: "ZAF", target: "ESP", value: 2 },
        { source: "ZAF", target: "FRA", value: 1 },
        { source: "ZAF", target: "GBR", value: 4 },
        { source: "ZAF", target: "ITA", value: 1 },
        { source: "ZAF", target: "NLD", value: 2 },
        { source: "ZAF", target: "TUR", value: 3 }
      ]
      
      
};


// Création de l'élément SVG
const svg = d3.select("svg")   // Conteneur svg
    .attr("width", width)
    .attr("height", height)
    .style("background-color", "#d3d3d3")
    .call(d3.zoom()            // Zoom
        .scaleExtent([0.5, 5]) // Limites de zoom
        .on("zoom", (event) => svg.attr("transform", event.transform)))
    .append("g"); 
   
// Ajouter un élément defs pour les dégradés et les particules
const defs = svg.append("defs");

// Fonction de couleur pour les nœuds
function color(group) {
    const colorMap = {
        1: "#1f77b4", 2: "#ff7f0e", 3: "#2ca02c", 4: "#d62728", 5: "#9467bd",
        6: "#8c564b", 7: "#e377c2", 8: "#7f7f7f", 9: "#bcbd22", 10: "#17becf",
        11: "#9edae5", 12: "#f7b6d2", 13: "#c5b0d5", 14: "#dbdb8d", 15: "#c49c94",
        16: "#ffbb78", 17: "#aec7e8", 18: "#ff9896", 19: "#98df8a", 20: "#c7c7c7",
        21: "#1f77b4", 22: "#ff7f0e", 23: "#2ca02c", 24: "#d62728", 25: "#9467bd",
        26: "#8c564b", 27: "#e377c2", 28: "#7f7f7f", 29: "#bcbd22", 30: "#17becf",
        31: "#9edae5", 32: "#f7b6d2", 33: "#c5b0d5", 34: "#dbdb8d", 35: "#c49c94"
    };
    return colorMap[group] || "#000000";
}

// Fonction pour obtenir le groupe d'un nœud
function getNodeGroup(nodeId) {
    return data.nodes.find(n => n.id === nodeId).group;
}

// Création des dégradés pour chaque lien avec animation
data.links.forEach(function(d, i) {
    const gradientId = `gradient${i}`;
    const sourceColor = color(getNodeGroup(d.source));
    const targetColor = color(getNodeGroup(d.target));

    const linearGradient = defs.append("linearGradient")
        .attr("id", gradientId)
        .attr("gradientUnits", "userSpaceOnUse");

    // Ajouter une animation sur le dégradé
    linearGradient.append("stop")
        .attr("offset", "0%")
        .attr("stop-color", sourceColor)
      .append("animate")
        .attr("attributeName", "offset")
        .attr("values", "0%;100%")
        .attr("dur", "2s")
        .attr("repeatCount", "indefinite");

    linearGradient.append("stop")
        .attr("offset", "100%")
        .attr("stop-color", targetColor)
      .append("animate")
        .attr("attributeName", "offset")
        .attr("values", "100%;200%")
        .attr("dur", "2s")
        .attr("repeatCount", "indefinite");

    d.gradientId = gradientId;
});

// Initialisation de la simulation de force
const simulation = d3.forceSimulation(data.nodes)
    .force("link", d3.forceLink(data.links).id(d => d.id).distance(120))
    .force("charge", d3.forceManyBody().strength(-400))
    .force("center", d3.forceCenter(width / 2, height / 2));

// Création des liens avec les dégradés animés
const link = svg.append("g")
    .attr("class", "links")
    .selectAll("path")
    .data(data.links)
    .join("path")
    .attr("stroke-width", d => Math.sqrt(d.value))
    .attr("stroke", d => color(getNodeGroup(d.source.id)))
    .attr("fill", "none")
    // Bulle Info
    .on("mouseover", function(event, d) {         // Affichage de la bulle
        tooltip.style("visibility", "visible")
               .text(`Valeur de l'arête: ${d.value}`);
    })
    .on("mousemove", function(event) {           // Pour suivre la position de la souris
        tooltip.style("top", (event.pageY - 10) + "px")
               .style("left", (event.pageX + 10) + "px");
    })
    .on("mouseout", function() {                 // Cacher la bulle d'info
        tooltip.style("visibility", "hidden");
    });

// Création des nœuds
const node = svg.append("g")
    .selectAll(".node")
    .data(data.nodes)
    .join("g")
    .attr("class", "node")
    .call(drag(simulation));

// Ajout des cercles pour les nœuds
node.append("circle")
    .attr("r", 10)
    .attr("fill", d => color(d.group))
    .attr("stroke", "#fff")
    .attr("stroke-width", 2);

// Ajout des étiquettes pour les nœuds
node.append("text")
    .text(d => d.id)
    .attr("x", 12)
    .attr("y", 4)
    .style("fill", "#333")
    .style("font-size", "14px")
    .attr("text-anchor", "start");

// Fonction de mise à jour de la position des éléments
simulation.on("tick", () => {
    // Mettre à jour les positions des liens
    link.attr("d", d => {
        const dx = d.target.x - d.source.x;
        const dy = d.target.y - d.source.y;
        return `M${d.source.x},${d.source.y}L${d.target.x},${d.target.y}`;
    });

    // Mettre à jour les positions des nœuds
    node.attr("transform", d => `translate(${d.x}, ${d.y})`);

    // Mettre à jour les particules
    particle.attr("transform", function(d) {
        const currentTime = (Date.now() - startTime) % duration;
        const t = currentTime / duration;

        const x = d.source.x + (d.target.x - d.source.x) * t;
        const y = d.source.y + (d.target.y - d.source.y) * t;

        return `translate(${x}, ${y})`;
    });
});

const startTime = Date.now();
const duration = 1000; // Durée de l'animation en millisecondes

const particle = svg.append("g")
    .selectAll("circle")
    .data(data.links)
    .join("circle")
    .attr("r", 3)
    .attr("fill", d => color(getNodeGroup(d.source.id)))
    .attr("transform", d => `translate(${d.source.x}, ${d.source.y})`);


    
particle.attr("transform", function(d) {
        const totalLength = Math.hypot(d.target.x - d.source.x, d.target.y - d.source.y);
        const currentTime = (Date.now() - startTime) % duration;
        const t = currentTime / duration;
    
        const x = d.source.x + (d.target.x - d.source.x) * t;
        const y = d.source.y + (d.target.y - d.source.y) * t;
    
        return `translate(${x}, ${y})`;
    });
    

// Fonction de drag-and-drop pour les nœuds
function drag(simulation) {
    function dragstarted(event, d) {
        if (!event.active) simulation.alphaTarget(0.3).restart();
        d.fx = d.x;
        d.fy = d.y;
    }
    function dragged(event, d) {
        d.fx = event.x;
        d.fy = event.y;
    }
    function dragended(event, d) {
        if (!event.active) simulation.alphaTarget(0);
        d.fx = null;
        d.fy = null;
    }
    return d3.drag()
        .on("start", dragstarted)
        .on("drag", dragged)
        .on("end", dragended);
}