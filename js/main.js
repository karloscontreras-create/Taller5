let currentPage = 1;
let totalPages = 1;

async function loadCharacters(page = 1) {
    const loading = document.getElementById('loading');
    const error = document.getElementById('error');
    const charactersContainer = document.getElementById('characters');
    const pagination = document.getElementById('pagination');

    loading.style.display = 'block';
    error.style.display = 'none';
    charactersContainer.innerHTML = '';
    pagination.style.display = 'none';

    try {
        const response = await fetch(`https://dragonball-api.com/api/characters?page=${page}&limit=12`);
        
        if (!response.ok) {
            throw new Error('Error al cargar los personajes');
        }

        const data = await response.json();
        
        loading.style.display = 'none';
        
        if (data.items && data.items.length > 0) {
            displayCharacters(data.items);
            setupPagination(data.meta);
        } else {
            error.textContent = 'No se encontraron personajes';
            error.style.display = 'block';
        }
    } catch (err) {
        loading.style.display = 'none';
        error.textContent = 'Error al cargar los personajes: ' + err.message;
        error.style.display = 'block';
        console.error('Error:', err);
    }
}

function displayCharacters(characters) {
    const container = document.getElementById('characters');
    
    characters.forEach(character => {
        const card = document.createElement('div');
        card.className = 'character-card';
        card.onclick = () => goToCharacterDetail(character.id);

        const name = character.name || 'Desconocido';
        const ki = character.ki || 'Desconocido';
        const maxKi = character.maxKi || 'Desconocido';
        const race = character.race || 'Desconocida';
        const gender = character.gender || 'Desconocido';
        const affiliation = character.affiliation || 'Ninguna';

        card.innerHTML = `
            <img src="${character.image}" alt="${name}" class="character-image" 
                 onerror="this.src='https://via.placeholder.com/200x280?text=Sin+Imagen'">
            <div class="character-info">
                <div class="character-name">${name}</div>
                <div class="character-detail-item">
                    <span class="label">Raza:</span>
                    <span class="value">${race}</span>
                </div>
                <div class="character-detail-item">
                    <span class="label">Género:</span>
                    <span class="value">${gender}</span>
                </div>
                <div class="character-detail-item">
                    <span class="label">Ki:</span>
                    <span class="value">${ki}</span>
                </div>
                <div class="character-detail-item">
                    <span class="label">Ki Máximo:</span>
                    <span class="value">${maxKi}</span>
                </div>
                <div class="character-detail-item">
                    <span class="label">Afiliación:</span>
                    <span class="value">${affiliation}</span>
                </div>
            </div>
        `;

        container.appendChild(card);
    });
}

function setupPagination(meta) {
    const pagination = document.getElementById('pagination');
    const pageInfo = document.getElementById('pageInfo');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');

    currentPage = meta.currentPage;
    totalPages = meta.totalPages;

    pageInfo.textContent = `Página ${currentPage} de ${totalPages}`;
    prevBtn.disabled = currentPage <= 1;
    nextBtn.disabled = currentPage >= totalPages;

    pagination.style.display = 'flex';
}

function changePage(direction) {
    const newPage = currentPage + direction;
    if (newPage >= 1 && newPage <= totalPages) {
        loadCharacters(newPage);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}

function goToCharacterDetail(characterId) {
    window.location.href = `personajes.html?id=${characterId}`;
}

loadCharacters(1);