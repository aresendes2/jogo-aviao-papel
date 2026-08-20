# Game Plan: Paper Plane Notebook Flight

## Risk Tasks

### 1. Geração contínua de pares de obstáculos
- **Why isolated:** A dificuldade depende de criar lacunas transitáveis, espaçadas e variadas sem posições repetidas nem colisões injustas.
- **Approach:** Um gestor cria pares de canos com uma abertura vertical limitada por margens seguras; cada par avança a velocidade constante, é reciclado depois de sair do enquadramento e emite um ponto uma única vez quando ultrapassado pelo avião.
- **Verify:** Em pelo menos 30 segundos, os pares mantêm-se dentro da folha, as lacunas são sempre possíveis de atravessar, não há duplicação de pontuação e não surgem pausas quando um cano é reciclado.

### 2. Voo por toque com gravidade e colisão
- **Why isolated:** A sensação do jogo depende da transição imediata entre a queda e o impulso, e exige uma deteção de colisão estável mesmo com taxas de atualização diferentes.
- **Approach:** Usar posição e velocidade 2D determinísticas, com gravidade por segundo, impulso único por toque e caixas de colisão ligeiramente indulgentes. O ângulo do avião acompanha a velocidade vertical com limites visuais.
- **Verify:** Clique, toque e Espaço aplicam o mesmo impulso; o avião desce sem interação, sobe logo depois do toque, não atravessa canos e termina a partida ao tocar no limite superior ou inferior.

## Main Build

Construir uma única cena Babylon 2D em perspetiva ortográfica com uma folha de caderno como cenário. A partida começa através de toque, clique ou Espaço; o jogador controla somente a elevação do avião de papel. Pares de canos esboçados atravessam a folha da direita para a esquerda e cada par ultrapassado soma um ponto. A cena inclui instruções iniciais, marcador de pontuação, melhor resultado local e reinício. O modo `?demo` usa impulsos determinísticos para mostrar uma partida real em capturas.

- **Assets needed:** fundo de folha de caderno 16:9, avião de papel transparente, nuvens rabiscadas, ícone do avião e imagem de referência de composição.
- **Verify:**
  - O toque, clique e Espaço produzem resposta imediata e coerente.
  - Gravidade, inclinação e colisões permanecem estáveis durante a partida.
  - A pontuação aumenta apenas uma vez por par de obstáculos ultrapassado.
  - Os controlos, o placar e os estados de início/fim não se sobrepõem em ecrãs desktop ou móveis.
  - Não há texturas em falta nem materiais de substituição visíveis.
  - Não há erros no console durante uma partida e um reinício.
  - A composição mantém a referência: papel marfim, grafite azul, canos celestes, nuvens rabiscadas e acento coral.
  - A captura com `?demo` mostra uma partida efetiva, com avião, obstáculos, pontuação e movimento.
