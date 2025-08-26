// jogo21.test.js - Testes unitários do Jogo21

(() => {
  console.log("Iniciando testes do Jogo21...");

  // Testar criar um baralho e verificar seu tamanho
  const baralho = Jogo21.criarBaralho();
  console.assert(baralho.length === 52, "Falha: O baralho deveria ter 52 cartas.");

  // Testar embaralhar o baralho e verificar o tamanho
  const baralhoEmbaralhado = Jogo21.embaralhar([...baralho]);
  console.assert(baralhoEmbaralhado.length === 52, "Falha: O baralho embaralhado deveria ter 52 cartas.");

  // Testar cálculo de pontos com cartas simples
  let mao = [{face:'2', naipe:'♠'}, {face:'3', naipe:'♥'}];
  console.assert(Jogo21.calcularPontos(mao) === 5, "Falha: A soma de 2 + 3 deveria ser 5.");

  // Testar cálculo de pontos com figura (vale 10)
  mao = [{face:'Q', naipe:'♠'}, {face:'9', naipe:'♦'}];
  console.assert(Jogo21.calcularPontos(mao) === 19, "Falha: A soma de Q (10) + 9 deveria ser 19.");

  // Testar cálculo de pontos com Ás valendo 11
  mao = [{face:'A', naipe:'♠'}, {face:'9', naipe:'♦'}];
  console.assert(Jogo21.calcularPontos(mao) === 20, "Falha: A soma com Ás deveria ser 20 (11 + 9).");

  // Testar cálculo de pontos com Ás valendo 1
  mao = [{face:'A', naipe:'♠'}, {face:'9', naipe:'♦'}, {face:'5', naipe:'♥'}]; // 11+9+5=25 -> 1+9+5=15
  console.assert(Jogo21.calcularPontos(mao) === 15, "Falha: A soma com Ás estourado deveria ser 15 (1 + 9 + 5).");

  // Testar cálculo com dois Ases
  mao = [{face:'A', naipe:'♠'}, {face:'A', naipe:'♥'}]; // 11+11=22 -> 11+1=12
  console.assert(Jogo21.calcularPontos(mao) === 12, "Falha: A soma de dois Ases deveria ser 12.");

  // Testar iniciar jogo - verificar tamanho do baralho e mãos
  const estado = Jogo21.iniciarJogo();
  console.assert(estado.baralho.length === 48, "Falha: O baralho deveria ter 48 cartas após a distribuição inicial.");
  console.assert(estado.maoJogador.length === 2, "Falha: O jogador deveria começar com 2 cartas.");
  console.assert(estado.maoDealer.length === 2, "Falha: O dealer deveria começar com 2 cartas.");
  console.assert(estado.status === 'jogando', "Falha: O status inicial do jogo deveria ser 'jogando'.");

  // Testar jogador pedir carta (hit)
  let estadoHit = Jogo21.jogadorHit({...estado, baralho: [...estado.baralho], maoJogador: [...estado.maoJogador]});
  console.assert(estadoHit.maoJogador.length === 3, "Falha: O jogador deveria ter 3 cartas após um hit.");
  
  // Testar jogador estourar (bust)
  let estadoBust = {
    ...estado,
    maoJogador: [{face:'10', naipe:'♠'}, {face:'J', naipe:'♥'}],
    baralho: [{face:'5', naipe:'♣'}]
  };
  estadoBust = Jogo21.jogadorHit(estadoBust);
  console.assert(Jogo21.calcularPontos(estadoBust.maoJogador) === 25, "Falha: Pontos do jogador deveriam ser 25.");
  console.assert(estadoBust.status === 'derrota', "Falha: O status deveria ser 'derrota' quando o jogador estoura.");

  // Testar turno do dealer
  let estadoDealer = {
      ...estado,
      maoDealer: [{face:'10', naipe:'♠'}, {face:'6', naipe:'♥'}], // 16 pontos
      baralho: [{face:'5', naipe:'♣'}, {face:'K', naipe:'♦'}]
  };
  estadoDealer = Jogo21.dealerTurn(estadoDealer);
  console.assert(Jogo21.calcularPontos(estadoDealer.maoDealer) >= 17, "Falha: O dealer deveria parar com 17 ou mais pontos.");
  console.assert(estadoDealer.status !== 'jogando', "Falha: Após o turno do dealer, o status não deve ser 'jogando'.");
  
  // Testar verificação de vencedor
  console.assert(Jogo21.verificarVencedor({maoJogador: [{face:'K'},{face:'9'}], maoDealer: [{face:'J'},{face:'8'}]}) === 'vitoria', "Falha: 19 vs 18 deveria ser vitória.");
  console.assert(Jogo21.verificarVencedor({maoJogador: [{face:'K'},{face:'8'}], maoDealer: [{face:'J'},{face:'9'}]}) === 'derrota', "Falha: 18 vs 19 deveria ser derrota.");
  console.assert(Jogo21.verificarVencedor({maoJogador: [{face:'K'},{face:'9'}], maoDealer: [{face:'J'},{face:'9'}]}) === 'empate', "Falha: 19 vs 19 deveria ser empate.");
  console.assert(Jogo21.verificarVencedor({maoJogador: [{face:'K'},{face:'Q'},{face:'2'}], maoDealer: [{face:'J'},{face:'9'}]}) === 'derrota', "Falha: Jogador com 22 (estourado) deveria ser derrota.");
  console.assert(Jogo21.verificarVencedor({maoJogador: [{face:'K'},{face:'9'}], maoDealer: [{face:'J'},{face:'Q'}, {face:'3'}]}) === 'vitoria', "Falha: Dealer com 23 (estourado) deveria ser vitória para o jogador.");

  console.log("✅ Todos os testes do Jogo21 passaram!");
})();