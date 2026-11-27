async function loadData() {
    const RESPONSE = await fetch("https://api.tvmaze.com/shows");

    if (!RESPONSE.ok) {
        console.log(RESPONSE.status);
        return false;
    }

    return RESPONSE.json();
}

let dados = await loadData();
let body = document.querySelector("body");

if (dados) {
    let html = "<h1>Lista de Séries</h1>";

    dados.forEach((serie) => {
        html += `
            <div>
                <h2>${serie.name}</h2>
                <img src="${serie.image?.medium}">
                <ul>
                    <li>${serie.summary}</li>
                    <li> Encerrou em: ${serie.ended}</li>
                    <li>País: ${serie.network?.country?.name}</li>
                </ul>
            </div>
            <hr>
        `;
    });

    body.innerHTML = html;
}


