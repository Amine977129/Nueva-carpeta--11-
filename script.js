function createCard(filosofo) {
    const card = document.createElement("div");
    card.classList.add("card");

    const img = document.createElement("img");
    img.src = filosofo.imagen;
    img.alt = filosofo.titulo;

    const titulo = document.createElement("h3");
    titulo.textContent = filosofo.titulo;

    const descripcion = document.createElement("p");
    descripcion.textContent = filosofo.descripcion;

    card.appendChild(img);
    card.appendChild(titulo);
    card.appendChild(descripcion);

    document.body.appendChild(card);
}

// Ejemplo de uso
let filosofo = {
    titulo: "Platón",
    descripcion: "Filósofo griego",
    imagen: "https://www.elsaltodiario.com/uploads/fotos/r2000/b4f00f31/Platon.jpg?v=63704837136%202000w"
};

createCard(filosofo);
