function getCharacterId() {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get('id');
}

async function loadCharacterDetail() {
    const characterId = getCharacterId();
    
    if (!characterId) {
        showError('No se especificó un ID de personaje');
        return;
    }

    const loading = document.getElementById('loading');
    const error = document.getElementById('error');
    const detailContainer = document.getElementById('character-detail');

    try {
        const response = await fetch(`https://dragonball-api.com/api/characters/${characterId}`);
        
        if (!response.ok) {
            throw new Error('Error al cargar el personaje');
        }

        const character = await response.json();
        
        loading.style.display = 'none';
        displayCharacterDetail(character);
        detailContainer.style.display = 'block';
        
    } catch (err) {
        showError('Error al cargar el personaje: ' + err.message);
        console.error('Error:', err);
    }
}

function displayCharacterDetail(character) {
    const container = document.getElementById('character-detail');
    
    const ki = character.ki || 'Desconocido';
    const maxKi = character.maxKi || 'Desconocido';
    const race = character.race || 'Desconocida';
    const gender = character.gender || 'Desconocido';
    const affiliation = character.affiliation || 'Ninguna';
    const description = character.description || 'Sin descripción disponible';

    let infoHTML = `
        <div class="character-detail">
            <div class="character-header">
                <h1 class="character-name">${character.name}</h1>
                <div class="character-race">${race}</div>
            </div>
            
            <div class="character-content">
                <div class="character-image-container">
                    <img src="${character.image}" alt="${character.name}" class="character-image"
                         onerror="this.src='https://via.placeholder.com/400x500?text=Sin+Imagen'">
                </div>
                
                <div class="character-info">
                    <div class="info-section">
                        <div class="info-title">Información Básica</div>
                        <div class="info-item">
                            <span class="info-label">Género:</span>
                            <span class="info-value">${gender}</span>
                        </div>
                        <div class="info-item">
                            <span class="info-label">Raza:</span>
                            <span class="info-value">${race}</span>
                        </div>
                        <div class="info-item">
                            <span class="info-label">Ki Base:</span>
                            <span class="info-value">${ki}</span>
                        </div>
                        <div class="info-item">
                            <span class="info-label">Ki Máximo:</span>
                            <span class="info-value">${maxKi}</span>
                        </div>
                        <div class="info-item">
                            <span class="info-label">Afiliación:</span>
                            <span class="info-value">${affiliation}</span>
                        </div>
                    </div>
                </div>
                
                <div class="description">
                    <div class="info-title">Descripción</div>
                    <p>${description}</p>
                </div>
    `;

    if (character.transformations && character.transformations.length > 0) {
        infoHTML += `
            <div class="transformations">
                <div class="info-title">Transformaciones de ${character.name}</div>
                <div class="transformations-grid">
        `;
        
        character.transformations.forEach(transformation => {
            const transKi = transformation.ki || 'Desconocido';
            infoHTML += `
                <div class="transformation-card">
                    <img src="${transformation.image}" alt="${transformation.name}" 
                         class="transformation-image"
                         onerror="this.src='https://via.placeholder.com/150x150?text=Sin+Imagen'">
                    <div class="transformation-name">${transformation.name}</div>
                    <div class="transformation-ki">Ki: ${transKi}</div>
                </div>
            `;
        });
        
        infoHTML += `
                </div>
            </div>
        `;
    }

    infoHTML += `
            </div>
        </div>
    `;

    container.innerHTML = infoHTML;
}

function showError(message) {
    document.getElementById('loading').style.display = 'none';
    const errorElement = document.getElementById('error');
    errorElement.textContent = message;
    errorElement.style.display = 'block';
}

loadCharacterDetail();
