// jogo21.js - Lógica do Jogo21

const Jogo21 = (() => {
  const valoresCartas = {
    2: 2,
    3: 3,
    4: 4,
    5: 5,
    6: 6,
    7: 7,
    8: 8,
    9: 9,
    10: 10,
    J: 10,
    Q: 10,
    K: 10,
    A: 11,
  };
  const naipes = ["♠", "♥", "♦", "♣"];
  const faces = [
    "A",
    "2",
    "3",
    "4",
    "5",
    "6",
    "7",
    "8",
    "9",
    "10",
    "J",
    "Q",
    "K",
  ];

  // Cria um baralho padrão de 52 cartas
  function criarBaralho() {
    const baralho = [];
    for (const naipe of naipes) {
      for (const face of faces) {
        baralho.push({ face, naipe });
      }
    }
    return baralho;
  }

  // Embaralha o baralho usando o algoritmo Fisher-Yates
  function embaralhar(baralho) {
    for (let i = baralho.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [baralho[i], baralho[j]] = [baralho[j], baralho[i]]; // Troca de elementos
    }
    return baralho;
  }

  // Calcula a pontuação da mão, considerando Ás como 1 ou 11
  function calcularPontos(mao) {
    let pontos = 0;
    let ases = 0;
    for (const carta of mao) {
      pontos += valoresCartas[carta.face];
      if (carta.face === "A") {
        ases++;
      }
    }
    // Ajusta o valor do Ás de 11 para 1 se a pontuação estourar 21
    while (pontos > 21 && ases > 0) {
      pontos -= 10;
      ases--;
    }
    return pontos;
  }

  // Inicializa o jogo com baralho embaralhado, mãos do jogador e dealer
  function iniciarJogo() {
    const baralho = embaralhar(criarBaralho());
    const maoJogador = [baralho.pop(), baralho.pop()];
    const maoDealer = [baralho.pop(), baralho.pop()];

    return {
      baralho,
      maoJogador,
      maoDealer,
      status: "jogando", // Status inicial
    };
  }

  // Jogador compra uma carta (hit)
  function jogadorHit(estado) {
    // Cria uma cópia do estado para não modificar o original diretamente
    const novoEstado = {
      ...estado,
      baralho: [...estado.baralho],
      maoJogador: [...estado.maoJogador],
    };

    novoEstado.maoJogador.push(novoEstado.baralho.pop());

    // Verifica se o jogador estourou
    if (calcularPontos(novoEstado.maoJogador) > 21) {
      novoEstado.status = "derrota";
    }

    return novoEstado;
  }

  // Dealer compra cartas até alcançar 17 pontos ou mais
  function dealerTurn(estado) {
    const novoEstado = {
      ...estado,
      baralho: [...estado.baralho],
      maoDealer: [...estado.maoDealer],
    };

    // Dealer compra cartas enquanto seus pontos forem menores que 17
    while (calcularPontos(novoEstado.maoDealer) < 17) {
      novoEstado.maoDealer.push(novoEstado.baralho.pop());
    }

    // Após o turno do dealer, verifica quem venceu
    novoEstado.status = verificarVencedor(novoEstado);
    return novoEstado;
  }

  // Verifica o status do jogo: vitória, derrota, empate, jogando
  function verificarVencedor(estado) {
    const pontosJogador = calcularPontos(estado.maoJogador);
    const pontosDealer = calcularPontos(estado.maoDealer);

    if (pontosJogador > 21) return "derrota";
    if (pontosDealer > 21) return "vitoria";
    if (pontosJogador > pontosDealer) return "vitoria";
    if (pontosDealer > pontosJogador) return "derrota";
    return "empate";
  }

  return {
    criarBaralho,
    embaralhar,
    calcularPontos,
    iniciarJogo,
    jogadorHit,
    dealerTurn,
    verificarVencedor, // Exposto para testes, mas usado internamente
  };
})();
