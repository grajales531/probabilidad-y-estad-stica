/**
 * Engine.js
 * Lógica matemática para Estadística y Probabilidad
 */

const Engine = {
    // --- Utilidades ---
    parseData: (inputString) => {
        if (!inputString.trim()) return [];
        // Divide por comas, espacios o saltos de línea
        return inputString.split(/[\s,]+/)
            .filter(val => val !== "" && !isNaN(val))
            .map(Number);
    },

    parseSet: (inputString) => {
        if (!inputString.trim()) return [];
        return [...new Set(inputString.split(/[\s,]+/)
            .filter(val => val !== "")
            .map(s => s.trim()))];
    },

    generateRandomData: (count = 20, min = 1, max = 50) => {
        const data = [];
        for (let i = 0; i < count; i++) {
            data.push(Math.floor(Math.random() * (max - min + 1)) + min);
        }
        return data;
    },

    // --- Estadística Descriptiva ---
    mean: (data) => {
        if (data.length === 0) return 0;
        const sum = data.reduce((a, b) => a + b, 0);
        return sum / data.length;
    },

    median: (data) => {
        if (data.length === 0) return 0;
        const sorted = [...data].sort((a, b) => a - b);
        const mid = Math.floor(sorted.length / 2);
        return sorted.length % 2 !== 0 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;
    },

    mode: (data) => {
        if (data.length === 0) return [0];
        const frequency = {};
        let maxFreq = 0;
        
        data.forEach(val => {
            frequency[val] = (frequency[val] || 0) + 1;
            if (frequency[val] > maxFreq) maxFreq = frequency[val];
        });

        if (maxFreq === 1 && data.length > 1) return ["No hay moda"]; // Todos únicos

        const modes = Object.keys(frequency)
            .filter(key => frequency[key] === maxFreq)
            .map(Number)
            .sort((a, b) => a - b);
            
        return modes;
    },

    range: (data) => {
        if (data.length === 0) return 0;
        const min = Math.min(...data);
        const max = Math.max(...data);
        return max - min;
    },

    variance: (data) => {
        if (data.length <= 1) return 0;
        const m = Engine.mean(data);
        const sumSqDiff = data.reduce((a, b) => a + Math.pow(b - m, 2), 0);
        return sumSqDiff / (data.length - 1); // Varianza Muestral (n-1)
    },

    stdDev: (varianceVal) => {
        return Math.sqrt(varianceVal);
    },

    // --- Tabla de Frecuencias ---
    frequencyTable: (data) => {
        if (data.length === 0) return [];
        const sorted = [...data].sort((a, b) => a - b);
        const uniqueValues = [...new Set(sorted)];
        
        let Fi = 0;
        let Fr = 0;
        const n = data.length;

        return uniqueValues.map(val => {
            const fi = data.filter(x => x === val).length;
            const fr = fi / n;
            Fi += fi;
            Fr += fr;
            
            return {
                xi: val,
                fi: fi,
                Fi: Fi,
                fr: fr,
                Fr: Fr
            };
        });
    },

    // --- Conjuntos ---
    setUnion: (A, B) => {
        return [...new Set([...A, ...B])].sort();
    },

    setIntersection: (A, B) => {
        return A.filter(x => B.includes(x)).sort();
    },

    setDifference: (A, B) => {
        return A.filter(x => !B.includes(x)).sort();
    },

    // --- Combinatoria ---
    factorial: (n) => {
        if (n < 0) return NaN;
        if (n === 0 || n === 1) return 1;
        let result = 1;
        for (let i = 2; i <= n; i++) result *= i;
        return result;
    },

    permutation: (n, r) => {
        if (n < 0 || r < 0 || r > n) return 0;
        return Engine.factorial(n) / Engine.factorial(n - r);
    },

    combination: (n, r) => {
        if (n < 0 || r < 0 || r > n) return 0;
        return Engine.factorial(n) / (Engine.factorial(r) * Engine.factorial(n - r));
    }
};
