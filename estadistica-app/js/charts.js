/**
 * Charts.js
 * Configuración de gráficos con Chart.js
 */

const Charts = {
    instances: {},

    // Colores del tema actualizados a Pastel
    colors: {
        primary: 'rgba(169, 204, 227, 0.7)', // Azul Pastel
        primaryBorder: '#7FB3D5',
        secondary: 'rgba(195, 177, 225, 0.7)', // Purple
        secondaryBorder: '#C3B1E1',
        gray: 'rgba(189, 195, 199, 0.7)',
        dark: '#1a2537'
    },

    init: () => {
        // Configuración global por defecto
        Chart.defaults.font.family = "'Roboto', sans-serif";
        Chart.defaults.color = '#333';
        Chart.defaults.scale.grid.color = '#eee';

        // Inicializar contenedores vacíos
        Charts.createHistogram([], []);
        Charts.createPolygon([], []);
        Charts.createOgive([], []);
        Charts.createPareto([], []);
    },

    update: (tableData) => {
        const labels = tableData.map(d => d.xi);
        const freqAbs = tableData.map(d => d.fi);
        const freqAcum = tableData.map(d => d.Fi);
        const freqRel = tableData.map(d => d.fr);
        
        // Pareto logic: Sort by frequency desc
        const sortedForPareto = [...tableData].sort((a, b) => b.fi - a.fi);
        const paretoLabels = sortedForPareto.map(d => d.xi);
        const paretoData = sortedForPareto.map(d => d.fi);
        
        // Calcular porcentaje acumulado para Pareto
        let currentSum = 0;
        const total = paretoData.reduce((a, b) => a + b, 0);
        const paretoPct = paretoData.map(val => {
            currentSum += val;
            return (currentSum / total) * 100;
        });

        // Actualizar gráficos
        Charts.updateChart('histogram', labels, freqAbs);
        Charts.updateChart('polygon', labels, freqAbs);
        Charts.updateChart('ogive', labels, freqAcum);
        Charts.updatePareto(paretoLabels, paretoData, paretoPct);
    },

    createHistogram: (labels, data) => {
        const ctx = document.getElementById('histogramChart').getContext('2d');
        Charts.instances.histogram = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: labels,
                datasets: [{
                    label: 'Frecuencia Absoluta',
                    data: data,
                    backgroundColor: Charts.colors.primary,
                    borderColor: Charts.colors.primaryBorder,
                    borderWidth: 1,
                    barPercentage: 1, // Pegados para histograma
                    categoryPercentage: 1
                }]
            },
            options: {
                responsive: true,
                plugins: { legend: { display: false } },
                scales: { y: { beginAtZero: true } }
            }
        });
    },

    createPolygon: (labels, data) => {
        const ctx = document.getElementById('polygonChart').getContext('2d');
        Charts.instances.polygon = new Chart(ctx, {
            type: 'line',
            data: {
                labels: labels,
                datasets: [{
                    label: 'Polígono de Frecuencias',
                    data: data,
                    borderColor: Charts.colors.primaryBorder,
                    backgroundColor: Charts.colors.primary, // Fill area
                    fill: true,
                    tension: 0
                }]
            },
            options: {
                responsive: true,
                plugins: { legend: { display: false } },
                scales: { y: { beginAtZero: true } }
            }
        });
    },

    createOgive: (labels, data) => {
        const ctx = document.getElementById('ogiveChart').getContext('2d');
        Charts.instances.ogive = new Chart(ctx, {
            type: 'line',
            data: {
                labels: labels,
                datasets: [{
                    label: 'Frecuencia Acumulada',
                    data: data,
                    borderColor: Charts.colors.secondaryBorder,
                    backgroundColor: 'transparent',
                    borderWidth: 2,
                    tension: 0.2,
                    pointStyle: 'circle',
                    pointRadius: 5
                }]
            },
            options: {
                responsive: true,
                plugins: { legend: { display: false } },
                scales: { y: { beginAtZero: true } }
            }
        });
    },

    createPareto: (labels, data, paretoPct) => {
        const ctx = document.getElementById('paretoChart').getContext('2d');
        Charts.instances.pareto = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: labels,
                datasets: [
                    {
                        type: 'line',
                        label: '% Acumulado',
                        data: paretoPct,
                        borderColor: 'red',
                        borderWidth: 2,
                        yAxisID: 'y1',
                        tension: 0.1
                    },
                    {
                        type: 'bar',
                        label: 'Frecuencia',
                        data: data,
                        backgroundColor: Charts.colors.gray,
                        yAxisID: 'y'
                    }
                ]
            },
            options: {
                responsive: true,
                scales: {
                    y: {
                        beginAtZero: true,
                        position: 'left',
                    },
                    y1: {
                        beginAtZero: true,
                        position: 'right',
                        max: 100,
                        grid: {
                            drawOnChartArea: false 
                        }
                    }
                }
            }
        });
    },

    updateChart: (key, labels, data) => {
        if (Charts.instances[key]) {
            Charts.instances[key].data.labels = labels;
            Charts.instances[key].data.datasets[0].data = data;
            Charts.instances[key].update();
        }
    },

    updatePareto: (labels, barData, lineData) => {
        if (Charts.instances.pareto) {
            Charts.instances.pareto.data.labels = labels;
            Charts.instances.pareto.data.datasets[1].data = barData; // Bar
            Charts.instances.pareto.data.datasets[0].data = lineData; // Line
            Charts.instances.pareto.update();
        }
    }
};
