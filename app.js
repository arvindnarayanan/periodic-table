// State management
let currentFilter = 'all';
let searchQuery = '';
let selectedElement = null;

// DOM elements
const periodicTable = document.getElementById('periodicTable');
const lanthanidesGrid = document.getElementById('lanthanidesGrid');
const actinidesGrid = document.getElementById('actinidesGrid');
const searchInput = document.getElementById('searchInput');
const filterButtons = document.querySelectorAll('.filter-btn');
const elementDetail = document.getElementById('elementDetail');
const closeDetail = document.getElementById('closeDetail');

// Element positioning in the periodic table
const mainTablePositions = {
    1: { row: 1, col: 1 }, 2: { row: 1, col: 18 },
    3: { row: 2, col: 1 }, 4: { row: 2, col: 2 }, 5: { row: 2, col: 13 }, 6: { row: 2, col: 14 }, 7: { row: 2, col: 15 }, 8: { row: 2, col: 16 }, 9: { row: 2, col: 17 }, 10: { row: 2, col: 18 },
    11: { row: 3, col: 1 }, 12: { row: 3, col: 2 }, 13: { row: 3, col: 13 }, 14: { row: 3, col: 14 }, 15: { row: 3, col: 15 }, 16: { row: 3, col: 16 }, 17: { row: 3, col: 17 }, 18: { row: 3, col: 18 },
    19: { row: 4, col: 1 }, 20: { row: 4, col: 2 }, 21: { row: 4, col: 3 }, 22: { row: 4, col: 4 }, 23: { row: 4, col: 5 }, 24: { row: 4, col: 6 }, 25: { row: 4, col: 7 }, 26: { row: 4, col: 8 }, 27: { row: 4, col: 9 }, 28: { row: 4, col: 10 }, 29: { row: 4, col: 11 }, 30: { row: 4, col: 12 }, 31: { row: 4, col: 13 }, 32: { row: 4, col: 14 }, 33: { row: 4, col: 15 }, 34: { row: 4, col: 16 }, 35: { row: 4, col: 17 }, 36: { row: 4, col: 18 },
    37: { row: 5, col: 1 }, 38: { row: 5, col: 2 }, 39: { row: 5, col: 3 }, 40: { row: 5, col: 4 }, 41: { row: 5, col: 5 }, 42: { row: 5, col: 6 }, 43: { row: 5, col: 7 }, 44: { row: 5, col: 8 }, 45: { row: 5, col: 9 }, 46: { row: 5, col: 10 }, 47: { row: 5, col: 11 }, 48: { row: 5, col: 12 }, 49: { row: 5, col: 13 }, 50: { row: 5, col: 14 }, 51: { row: 5, col: 15 }, 52: { row: 5, col: 16 }, 53: { row: 5, col: 17 }, 54: { row: 5, col: 18 },
    55: { row: 6, col: 1 }, 56: { row: 6, col: 2 }, 72: { row: 6, col: 4 }, 73: { row: 6, col: 5 }, 74: { row: 6, col: 6 }, 75: { row: 6, col: 7 }, 76: { row: 6, col: 8 }, 77: { row: 6, col: 9 }, 78: { row: 6, col: 10 }, 79: { row: 6, col: 11 }, 80: { row: 6, col: 12 }, 81: { row: 6, col: 13 }, 82: { row: 6, col: 14 }, 83: { row: 6, col: 15 }, 84: { row: 6, col: 16 }, 85: { row: 6, col: 17 }, 86: { row: 6, col: 18 },
    87: { row: 7, col: 1 }, 88: { row: 7, col: 2 }, 104: { row: 7, col: 4 }, 105: { row: 7, col: 5 }, 106: { row: 7, col: 6 }, 107: { row: 7, col: 7 }, 108: { row: 7, col: 8 }, 109: { row: 7, col: 9 }, 110: { row: 7, col: 10 }, 111: { row: 7, col: 11 }, 112: { row: 7, col: 12 }, 113: { row: 7, col: 13 }, 114: { row: 7, col: 14 }, 115: { row: 7, col: 15 }, 116: { row: 7, col: 16 }, 117: { row: 7, col: 17 }, 118: { row: 7, col: 18 }
};

// Create element tile
function createElementTile(element, isMainTable = true) {
    const tile = document.createElement('div');
    tile.className = `element ${element.category}`;
    tile.dataset.number = element.number;
    tile.dataset.category = element.category;

    tile.innerHTML = `
    <span class="atomic-number">${element.number}</span>
    <div class="symbol">${element.symbol}</div>
    <div class="element-name">${element.name}</div>
    <div class="atomic-mass">${element.atomicMass}</div>
  `;

    tile.addEventListener('click', () => showElementDetail(element));

    if (isMainTable && mainTablePositions[element.number]) {
        const pos = mainTablePositions[element.number];
        tile.style.gridColumn = pos.col;
        tile.style.gridRow = pos.row;
    }

    return tile;
}

// Render periodic table
function renderPeriodicTable() {
    periodicTable.innerHTML = '';
    lanthanidesGrid.innerHTML = '';
    actinidesGrid.innerHTML = '';

    // Separate elements into categories
    const mainElements = elements.filter(el => el.number <= 56 || (el.number >= 72 && el.number <= 88) || el.number >= 104);
    const lanthanides = elements.filter(el => el.number >= 57 && el.number <= 71);
    const actinides = elements.filter(el => el.number >= 89 && el.number <= 103);

    // Render main table
    mainElements.forEach(element => {
        if (shouldShowElement(element)) {
            periodicTable.appendChild(createElementTile(element, true));
        }
    });

    // Render lanthanides
    lanthanides.forEach(element => {
        if (shouldShowElement(element)) {
            lanthanidesGrid.appendChild(createElementTile(element, false));
        }
    });

    // Render actinides
    actinides.forEach(element => {
        if (shouldShowElement(element)) {
            actinidesGrid.appendChild(createElementTile(element, false));
        }
    });

    // Add placeholders
    const placeholder1 = document.createElement('div');
    placeholder1.className = 'element';
    placeholder1.style.gridColumn = '3';
    placeholder1.style.gridRow = '6';
    placeholder1.innerHTML = '<div class="symbol">57-71</div>';
    placeholder1.style.cursor = 'default';
    placeholder1.style.opacity = '0.5';
    periodicTable.appendChild(placeholder1);

    const placeholder2 = document.createElement('div');
    placeholder2.className = 'element';
    placeholder2.style.gridColumn = '3';
    placeholder2.style.gridRow = '7';
    placeholder2.innerHTML = '<div class="symbol">89-103</div>';
    placeholder2.style.cursor = 'default';
    placeholder2.style.opacity = '0.5';
    periodicTable.appendChild(placeholder2);
}

// Check if element should be shown based on filters
function shouldShowElement(element) {
    const matchesFilter = currentFilter === 'all' || element.category === currentFilter;
    const matchesSearch = !searchQuery ||
        element.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        element.symbol.toLowerCase().includes(searchQuery.toLowerCase()) ||
        element.number.toString() === searchQuery;

    return matchesFilter && matchesSearch;
}

// Get electron distribution for shells (simplified)
function getElectronShells(atomicNumber) {
    const shells = [];
    let remaining = atomicNumber;
    const capacities = [2, 8, 8, 18, 18, 32, 32];

    for (let capacity of capacities) {
        if (remaining === 0) break;
        const electronsInShell = Math.min(remaining, capacity);
        shells.push(electronsInShell);
        remaining -= electronsInShell;
    }

    return shells;
}

// Create electron shell animation
function createElectronAnimation(atomicNumber) {
    const container = document.getElementById('electronAnimation');
    container.innerHTML = '<div class="nucleus"></div>';

    const shells = getElectronShells(atomicNumber);

    shells.forEach((electronCount, shellIndex) => {
        if (electronCount === 0) return;

        const shellSize = 60 + (shellIndex * 40);
        const shell = document.createElement('div');
        shell.className = 'electron-shell';
        shell.style.width = `${shellSize}px`;
        shell.style.height = `${shellSize}px`;
        shell.style.animationDuration = `${3 + shellIndex}s`;

        // Add electrons to this shell
        for (let i = 0; i < electronCount; i++) {
            const electron = document.createElement('div');
            electron.className = 'electron';
            const angle = (360 / electronCount) * i;

            // Position electron on shell circumference using trigonometry
            const radius = shellSize / 2;
            const angleRad = (angle * Math.PI) / 180;
            const x = radius + radius * Math.cos(angleRad) - 4; // -4 for electron width/2
            const y = radius + radius * Math.sin(angleRad) - 4; // -4 for electron height/2

            electron.style.left = `${x}px`;
            electron.style.top = `${y}px`;

            shell.appendChild(electron);
        }

        container.appendChild(shell);
    });
}

// Load Wikipedia image
function loadWikipediaImage(elementName) {
    const imgElement = document.getElementById('wikiImage');
    const loadingElement = document.querySelector('.image-loading');

    // Wikipedia Commons image URL pattern
    const imageUrl = `https://upload.wikimedia.org/wikipedia/commons/thumb/archive/a/a0/Element_${elementName}.jpg/300px-Element_${elementName}.jpg`;

    // Try to load the image
    const testImg = new Image();
    testImg.onload = function () {
        imgElement.src = imageUrl;
        imgElement.style.display = 'block';
        loadingElement.style.display = 'none';
    };
    testImg.onerror = function () {
        // Fallback: show a placeholder message
        loadingElement.textContent = 'Image not available';
    };
    testImg.src = imageUrl;
}

// Show element detail modal
function showElementDetail(element) {
    selectedElement = element;

    document.getElementById('detailSymbol').textContent = element.symbol;
    document.getElementById('detailName').textContent = element.name;
    document.getElementById('detailCategory').textContent = element.category.replace('-', ' ');
    document.getElementById('detailNumber').textContent = element.number;
    document.getElementById('detailMass').textContent = element.atomicMass;
    document.getElementById('detailGroup').textContent = element.group || 'N/A';
    document.getElementById('detailPeriod').textContent = element.period;
    document.getElementById('detailState').textContent = element.state.charAt(0).toUpperCase() + element.state.slice(1);
    document.getElementById('detailDiscovered').textContent = element.discovered;
    document.getElementById('detailElectronegativity').textContent = element.electronegativity || 'N/A';
    document.getElementById('detailElectronConfig').textContent = element.electronConfig;
    document.getElementById('detailDescription').textContent = element.description;

    // Create electron animation
    createElectronAnimation(element.number);

    // Load Wikipedia image
    loadWikipediaImage(element.name);

    elementDetail.classList.add('active');
    document.body.style.overflow = 'hidden';
}

// Close element detail modal
function closeElementDetail() {
    elementDetail.classList.remove('active');
    document.body.style.overflow = 'auto';
    selectedElement = null;
}

// Event listeners
searchInput.addEventListener('input', (e) => {
    searchQuery = e.target.value;
    renderPeriodicTable();
});

filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        filterButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentFilter = btn.dataset.category;
        renderPeriodicTable();
    });
});

closeDetail.addEventListener('click', closeElementDetail);

elementDetail.addEventListener('click', (e) => {
    if (e.target === elementDetail) {
        closeElementDetail();
    }
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && elementDetail.classList.contains('active')) {
        closeElementDetail();
    }
});

// Initialize
renderPeriodicTable();
