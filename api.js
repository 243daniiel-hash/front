document.addEventListener("DOMContentLoaded", function() {
    const productContainer = document.getElementById("product-container");

    fetch('https://dattebayo-api.onrender.com/characters')
        .then(response => {
            if (!response.ok) {
                throw new Error("Error al conectar con la API");
            }
            return response.json();
        })
        .then(data => {
            const characters = data.characters;

            characters.forEach(character => {
                const card = document.createElement('div');
                card.classList.add('product-card');

                // Imagen o placeholder
                const imageUrl = (character.images && character.images.length > 0) 
                    ? character.images[0] 
                    : "https://via.placeholder.com/250x300?text=Sin+imagen";

                // Familia (como lista)
                const familyData = character.family 
                    ? Object.entries(character.family).map(([key, value]) => `<li><b>${key}:</b> ${value}</li>`).join("")
                    : "<li>No se registró familia</li>";

                // Estructura HTML
                card.innerHTML = `
                    <div class="product-image">
                        <img src="${imageUrl}" alt="${character.name}" 
                        onerror="this.src='https://via.placeholder.com/250x300?text=No+disponible'">
                    </div>
                    <h2 class="product-title">${character.name}</h2>
                    <ul class="product-family hidden">${familyData}</ul>
                `;

                // Evento: clic en la imagen → mostrar/ocultar familia
                const img = card.querySelector('img');
                const familyList = card.querySelector('.product-family');

                img.addEventListener('click', () => {
                    familyList.classList.toggle('hidden');
                });

                productContainer.appendChild(card);
            });
        })
        .catch(error => {
            console.error('Error:', error);
            productContainer.innerHTML = '⚠️ Error: No se pudieron cargar los personajes.';
        });
});