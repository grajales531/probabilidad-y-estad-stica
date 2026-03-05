/**
 * Main.js
 * Controlador principal de la UI
 */

document.addEventListener('DOMContentLoaded', () => {
    // Inicializar Gráficos
    Charts.init();

    // --- Navegación Móvil ---
    const menuToggle = document.getElementById('menu-toggle');
    const navLinks = document.getElementById('nav-links');

    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });

    // Cerrar menú al hacer clic en un enlace
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
        });
    });

    // --- Referencias UI: Estadística ---
    const dataInput = document.getElementById('dataInput');
    const calculateBtn = document.getElementById('calculateBtn');
    const randomBtn = document.getElementById('randomBtn');
    const clearBtn = document.getElementById('clearBtn');
    
    const tableBody = document.querySelector('#frequencyTable tbody');

    // --- Event Listeners: Estadística ---

    calculateBtn.addEventListener('click', () => {
        const rawData = dataInput.value;
        const data = Engine.parseData(rawData);

        if (data.length === 0) {
            alert("Por favor ingrese datos válidos (números separados por comas).");
            return;
        }

        updateStats(data);
        updateTable(data);
        
        // Actualizar gráficos usando la tabla de frecuencias generada
        const freqTable = Engine.frequencyTable(data);
        Charts.update(freqTable);
    });

    randomBtn.addEventListener('click', () => {
        const randomData = Engine.generateRandomData(20, 1, 50);
        dataInput.value = randomData.join(', ');
        // Trigger calculation automatico
        calculateBtn.click();
    });

    clearBtn.addEventListener('click', () => {
        dataInput.value = '';
        document.getElementById('meanValue').textContent = '-';
        document.getElementById('medianValue').textContent = '-';
        document.getElementById('modeValue').textContent = '-';
        document.getElementById('rangeValue').textContent = '-';
        document.getElementById('varianceValue').textContent = '-';
        document.getElementById('stdDevValue').textContent = '-';
        tableBody.innerHTML = '';
        Charts.init(); // Reset charts
    });

    // --- Funciones de Actualización ---

    function updateStats(data) {
        document.getElementById('meanValue').textContent = Engine.mean(data).toFixed(2);
        document.getElementById('medianValue').textContent = Engine.median(data).toFixed(2);
        document.getElementById('modeValue').textContent = Engine.mode(data).join(', ');
        document.getElementById('rangeValue').textContent = Engine.range(data).toFixed(2);
        
        const variance = Engine.variance(data);
        document.getElementById('varianceValue').textContent = variance.toFixed(2);
        document.getElementById('stdDevValue').textContent = Engine.stdDev(variance).toFixed(2);
    }

    function updateTable(data) {
        const tableData = Engine.frequencyTable(data);
        tableBody.innerHTML = '';

        tableData.forEach(row => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td>${row.xi}</td>
                <td>${row.fi}</td>
                <td>${row.Fi}</td>
                <td>${row.fr.toFixed(4)}</td>
                <td>${row.Fr.toFixed(4)}</td>
            `;
            tableBody.appendChild(tr);
        });
    }

    // --- Referencias UI: Conjuntos ---
    const setAInput = document.getElementById('setA');
    const setBInput = document.getElementById('setB');
    const calcSetsBtn = document.getElementById('calcSetsBtn');

    calcSetsBtn.addEventListener('click', () => {
        const A = Engine.parseSet(setAInput.value);
        const B = Engine.parseSet(setBInput.value);

        const union = Engine.setUnion(A, B);
        const intersection = Engine.setIntersection(A, B);
        const diff = Engine.setDifference(A, B); // A - B

        document.getElementById('unionRes').textContent = `{ ${union.join(', ')} }`;
        document.getElementById('intersectionRes').textContent = `{ ${intersection.join(', ')} }`;
        document.getElementById('diffRes').textContent = `{ ${diff.join(', ')} }`;
    });

    // --- Referencias UI: Combinatoria ---
    const combN = document.getElementById('combN');
    const combR = document.getElementById('combR');
    const calcCombBtn = document.getElementById('calcCombBtn');

    calcCombBtn.addEventListener('click', () => {
        const n = parseInt(combN.value);
        const r = parseInt(combR.value);

        if (isNaN(n) || isNaN(r)) {
            alert("Ingrese valores numéricos válidos para n y r.");
            return;
        }

        const perm = Engine.permutation(n, r);
        const comb = Engine.combination(n, r);

        document.getElementById('permRes').textContent = perm.toLocaleString();
        document.getElementById('combRes').textContent = comb.toLocaleString();
    });

    // --- Referencias UI: Probabilidad ---
    const probFav = document.getElementById('probFav');
    const probTotal = document.getElementById('probTotal');
    const calcProbBtn = document.getElementById('calcProbBtn');

    calcProbBtn.addEventListener('click', () => {
        const fav = parseFloat(probFav.value);
        const total = parseFloat(probTotal.value);

        if (isNaN(fav) || isNaN(total) || total === 0) {
            alert("Ingrese valores válidos (Total no puede ser 0).");
            return;
        }
        
        if (fav > total) {
            alert("Los casos favorables no pueden ser mayores al total.");
            return;
        }

        const prob = fav / total;
        document.getElementById('probRes').textContent = prob.toFixed(4);
        document.getElementById('probPercentRes').textContent = (prob * 100).toFixed(2) + '%';
    });

    // --- Diagrama de Árbol (Canvas) ---
    const treeCanvas = document.createElement('canvas');
    const treeContainer = document.getElementById('treeCanvas');
    treeContainer.appendChild(treeCanvas);
    const ctx = treeCanvas.getContext('2d');
    const generateTreeBtn = document.getElementById('generateTreeBtn');

    // Ajustar tamaño del canvas
    treeCanvas.width = treeContainer.clientWidth;
    treeCanvas.height = 300;

    window.addEventListener('resize', () => {
        treeCanvas.width = treeContainer.clientWidth;
    });

    generateTreeBtn.addEventListener('click', () => {
        drawRandomTree();
    });

    function drawRandomTree() {
        ctx.clearRect(0, 0, treeCanvas.width, treeCanvas.height);
        
        const startX = 50;
        const startY = treeCanvas.height / 2;
        
        // Root
        drawNode(startX, startY, "Inicio");
        
        // Nivel 1 (2 a 3 ramas)
        const branches1 = Math.floor(Math.random() * 2) + 2; 
        const spacing1 = 100;
        const startY1 = startY - ((branches1 - 1) * spacing1) / 2;

        for (let i = 0; i < branches1; i++) {
            const x1 = startX + 150;
            const y1 = startY1 + i * spacing1;
            
            drawConnection(startX, startY, x1, y1);
            drawNode(x1, y1, `A${i+1}`);

            // Nivel 2 (1 a 2 ramas por nodo)
            const branches2 = Math.floor(Math.random() * 2) + 1;
            const spacing2 = 50;
            const startY2 = y1 - ((branches2 - 1) * spacing2) / 2;

            for (let j = 0; j < branches2; j++) {
                const x2 = x1 + 150;
                const y2 = startY2 + j * spacing2;
                
                drawConnection(x1, y1, x2, y2);
                drawNode(x2, y2, `B${j+1}`);
            }
        }
    }

    function drawNode(x, y, label) {
        ctx.beginPath();
        ctx.arc(x, y, 20, 0, 2 * Math.PI);
        ctx.fillStyle = "#fff";
        ctx.fill();
        ctx.strokeStyle = "#7FB3D5"; // Azul Pastel Medio
        ctx.lineWidth = 2;
        ctx.stroke();

        ctx.fillStyle = "#333";
        ctx.font = "12px Roboto";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(label, x, y);
    }

    function drawConnection(x1, y1, x2, y2) {
        ctx.beginPath();
        ctx.moveTo(x1 + 20, y1); // Right edge of source node
        ctx.lineTo(x2 - 20, y2); // Left edge of target node
        ctx.strokeStyle = "#bdc3c7";
        ctx.lineWidth = 1;
        ctx.stroke();
    }
});
