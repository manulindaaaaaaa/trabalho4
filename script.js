const personagens = [
    {
      nome: "L Lawliet",
      imagem: "ele.png",
      QI: "Cerca de 120-130",
      bolso: "Doces"
    },
    {
      nome: "Light Yagami (Kira)",
      imagem: "kira.png",
      QI: "179",
      bolso: "Death Note"
    },
    {
      nome: "Misa Amani",
      imagem: "misa.png",
      QI: "109",
      bolso: "Gloss Labial"
    }
  ];
  
  let atual = 0;
  
  function trocarPersonagem() {
    atual = (atual + 1) % personagens.length;
    const personagem = personagens[atual];
  
    document.getElementById("personagem").src = personagem.imagem;
    document.getElementById("nome").textContent = personagem.nome;
    document.getElementById("QI").textContent = personagem.QI;
    document.getElementById("bolso").textContent = personagem.bolso;
  }
  
  function mostrarInfo() {
    const info = document.getElementById("info");
    info.classList.toggle("hidden");
  }
  