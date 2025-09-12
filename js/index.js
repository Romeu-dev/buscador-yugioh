function buscarCarta() {
    const nome = document.getElementById('inCardName').value;
    const url = `https://db.ygoprodeck.com/api/v7/cardinfo.php?fname=${encodeURIComponent(nome)}`;

    fetch(url)
        .then(res => res.json())
        .then(data => {
            const resultado = document.getElementById('resultado');
            resultado.innerHTML = '';

            if (data.data) {
                data.data.forEach(carta => {
                    const cardDiv = document.createElement('div');
                    cardDiv.classList.add('carta');
                    cardDiv.innerHTML = `
                    <img src="${carta.card_images[0].image_url}" alt="${carta.name}">
                    <h3>${carta.name}</h3>
                    <p><strong>Tipo:</strong> ${carta.type}</p>
                    <p>${carta.desc}</p>`;
                    resultado.appendChild(cardDiv);
                });
            } else {
                resultado.innerHTML = `<p>Nenhuma carta encontrada.</p>`;
            };
        })
        .catch(error => {
            document.getElementById('resultado').innerHTML = `<p>Erro ao buscar carta: ${error.message}</p>`;
        });
};
function limpar() {
    resultado.innerHTML = "";
}
