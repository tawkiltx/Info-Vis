// Dimensions du graphique
var width = window.innerWidth * 0.7;
var height = window.innerHeight * 0.8;

// Création de l'élément SVG avec un fond
var svg = d3.select("svg")
    .attr("width", width)
    .attr("height", height)
    .style("background-color", "#2a2a2a");

// Créer un élément div pour l'info-bulle
var tooltip = d3.select("body").append("div")
    .style("position", "absolute")
    .style("background-color", "white")
    .style("border", "1px solid #ccc")
    .style("padding", "5px")
    .style("border-radius", "5px")
    .style("visibility", "hidden")
    .style("font-size", "14px")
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
       { source: "PRY", target: "BRA", value: 10},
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


// Création de la table de hachage pour les nœuds
var nodesById = {};
data.nodes.forEach(function(node) {
    nodesById[node.id] = node;
});

// Remplacer les identifiants `source` et `target` par les objets nœuds
data.links.forEach(function(link) {
    link.source = nodesById[link.source];
    link.target = nodesById[link.target];
});

// Enregistrer les positions initiales des nœuds
data.nodes.forEach(d => {
    d.initialX = Math.random() * width;
    d.initialY = Math.random() * height;
    d.x = d.initialX;
    d.y = d.initialY;
});

// Initialisation de la simulation de force
var force = d3.layout.force()
    .nodes(data.nodes)
    .links(data.links)
    .size([width, height])
    .linkDistance(120)
    .charge(-400)
    .on("tick", tick)
    .start();

    

// Création des liens
var link = svg.selectAll(".link")
    .data(data.links)
    .enter().append("line")
    .attr("class", "link")
    .style("stroke", "#999")
    .style("stroke-opacity", 0.6)
    .style("stroke-width", d => Math.sqrt(d.value))
    .on("mouseover", function(d) {
        tooltip.style("visibility", "visible")
            .html(
                "<strong>Source :</strong> " + d.source.id +
                "<br><strong>Cible :</strong> " + d.target.id +
                "<br><strong>Valeur :</strong> " + d.value
            );
    })
    .on("mousemove", function() {
        tooltip.style("top", (d3.event.pageY - 10) + "px")
            .style("left", (d3.event.pageX + 10) + "px");
    })
    .on("mouseout", function() {
        tooltip.style("visibility", "hidden");
    });

// Création des nœuds
var node = svg.selectAll(".node")
    .data(data.nodes)
    .enter().append("g")
    .attr("class", "node")
    .call(force.drag);

// Ajout des cercles et des étiquettes pour les nœuds
node.append("circle")
    .attr("r", 15)
    .style("fill", d => color(d.group))
    .attr("stroke", "#f0f0f0")
    .attr("stroke-width", 2);

node.append("text")
    .attr("dy", ".35em")
    .text(d => d.id)
    .style("fill", "#fff")
    .style("font-size", "12px")
    .style("font-weight", "bold")
    .attr("text-anchor", "middle");

// Démarrer la simulation
force.start();


function collide(alpha) {
    var padding = 2; // Distance minimale entre les nœuds
    var radius = 15; // Rayon des nœuds

    data.nodes.forEach(function(d) {
        data.nodes.forEach(function(other) {
            if (d !== other) { // Ne pas comparer un nœud avec lui-même
                var dx = d.x - other.x;
                var dy = d.y - other.y;
                var distance = Math.sqrt(dx * dx + dy * dy); // Calculer la distance entre deux nœuds
                var minDistance = radius * 2 + padding; // Distance minimale entre deux nœuds

                if (distance < minDistance) {
                    // Si les nœuds se chevauchent, ajuster leurs positions
                    var angle = Math.atan2(dy, dx);
                    var move = (minDistance - distance) / 2;

                    d.x += Math.cos(angle) * move * alpha;
                    d.y += Math.sin(angle) * move * alpha;
                    other.x -= Math.cos(angle) * move * alpha;
                    other.y -= Math.sin(angle) * move * alpha;
                }
            }
        });
    });
}



// Fonction de mise à jour des positions
function tick() {
    link.attr("x1", d => d.source.x)
        .attr("y1", d => d.source.y)
        .attr("x2", d => d.target.x)
        .attr("y2", d => d.target.y);

    node.attr("transform", d => `translate(${d.x},${d.y})`);
    collide(0.5);
}

// Fonction de rappel vers les positions initiales
function restorePosition() {
    data.nodes.forEach(d => {
        d.x += (d.initialX - d.x) * 0.1;
        d.y += (d.initialY - d.y) * 0.1;
    });
}

// Définir le comportement de drag-and-drop avec retour à la position initiale
var drag = force.drag()
    .on("dragstart", function(d) {
        d3.event.sourceEvent.stopPropagation();
        d.fixed = true;
    })
    .on("dragend", function(d) {
        d.fixed = false;
        force.on("tick", function() {
            tick();
            restorePosition();
        });
    });

// Appliquer le drag-and-drop aux nœuds
node.call(drag);

// Fonction de couleur pour les nœuds
function color(group) {
    var colorMap = {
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

// Ajout de l'effet fisheye
var fisheye = d3.fisheye.circular()
    .radius(100)
    .distortion(2);

svg.on("mousemove", function() {
    fisheye.focus(d3.mouse(this));

    node.each(d => { d.fisheye = fisheye(d); })
        .attr("transform", d => `translate(${d.fisheye.x},${d.fisheye.y})`)
        .select("circle")
        .attr("r", d => d.fisheye.z * 15);

    link.attr("x1", d => d.source.fisheye.x)
        .attr("y1", d => d.source.fisheye.y)
        .attr("x2", d => d.target.fisheye.x)
        .attr("y2", d => d.target.fisheye.y);
});