# Estrutura do Jogo

> React enquadra a experiência; Babylon desenha o mundo; as classes TypeScript guardam as regras de jogo.

## Módulos

| Módulo | Responsabilidade | Dependências principais |
| --- | --- | --- |
| `GameCanvas.tsx` | Cria e descarta o motor Babylon, contém o canvas e ajusta o ecrã. | `scene.ts` |
| `scene.ts` | Monta a cena, a câmara ortográfica, a interface e o ciclo de jogo. | `GameWorld`, Babylon |
| `GameWorld.ts` | É dono do estado da partida, física, obstáculo, pontuação, reinício e demo. | `Player`, `ObstacleManager` |
| `Player.ts` | Mantém posição, velocidade, ângulo e colisão do avião. | Nós Babylon do avião |
| `ObstacleManager.ts` | Cria, atualiza, recicla e avalia os pares de canos. | Nós Babylon dos canos |
| `types.ts` | Declara fases de partida, limites e tipos partilhados. | — |

## Estado explícito

`ready` mostra o convite para tocar; `playing` atualiza a física e pontuação; `gameover` interrompe o mundo e apresenta o reinício. Não há regra de jogo escondida nos nós visuais.

## Coordenadas

O mundo usa uma largura lógica de 16 unidades e ajusta a altura à razão do canvas. O plano de fundo, as linhas de pauta e os elementos desenhados são colocados em camadas Z, com o avião e os canos no primeiro plano.

## Interface

A interface usa `AdvancedDynamicTexture` do Babylon: pontuação no topo central, indicador de melhor resultado no canto direito, instruções iniciais e painel de fim no centro. A lógica de clique/touch permanece na cena e não no React.

## Sugestões de recursos

| Recurso | Aplicação | Tratamento |
| --- | --- | --- |
| Fundo de caderno | Plano completo no fundo | Textura 16:9 em modo de preenchimento, sem movimento. |
| Avião transparente | Plano do jogador | 1.65 × 1.1 unidades, rotação pelo impulso. |
| Nuvens rabiscadas | Planos decorativos | Três cópias em camada distante com deslocamento lento. |
| Logótipo | Marca no canto e favicon | Usado no HTML e como emblema visual inicial. |

## Limpeza

`GameWorld.dispose()` remove os ouvintes de input, limpa nós e observáveis; `GameCanvas` para o ciclo e descarta o motor no unmount.
