# Direção de Design — Paper Plane Notebook Flight

## Três abordagens exploradas

### 1. Margem de Voo
**Muito breve:** Um caderno escolar aberto, em papel marfim quadriculado, torna-se o espaço de voo. A atmosfera é leve, tátil e lúdica, como uma ideia que ganhou vida na margem de uma aula.

**Probabilidade:** 0.07

### 2. Estúdio de Carvão
**Muito breve:** Um caderno de desenho monocromático e expressivo usa traços de grafite densos, marcas de borracha e sombras de carvão. O voo assume um tom mais artístico e contemplativo.

**Probabilidade:** 0.03

### 3. Correio de Bolso
**Muito breve:** Colagens de correspondência aérea, selos e papel vegetal compõem uma aventura de viagem imaginária. É uma direção editorial e nostálgica, mais rica em materiais do que em rabiscos.

**Probabilidade:** 0.09

## Abordagem escolhida: Margem de Voo

### Movimento de design
**Ilustração editorial de caderno escolar**, com influência de diários de viagem desenhados à mão e apontamentos de engenharia infantil. O jogo deve parecer uma folha que ganhou profundidade e movimento, sem parecer uma interface tecnológica.

### Princípios centrais
1. **Imperfeição intencional:** linhas com pequenas oscilações, contornos duplicados e detalhes desenhados de forma humana.
2. **Materialidade do papel:** papel marfim, linhas azul-claro de pauta e uma margem vertical coral são parte estrutural do cenário.
3. **Clareza lúdica:** cada objeto conserva uma silhueta instantaneamente legível, mesmo quando tem textura de lápis.
4. **Ritmo de página:** os obstáculos e nuvens atravessam a folha horizontalmente como desenhos feitos nas margens.

### Filosofia de cor
O fundo será um **marfim quente** que comunica papel real e oferece contraste confortável. O grafite azul-acinzentado organiza os traços principais; o coral da margem entra apenas em sinais de jogo importantes, como a contagem de pontos e o botão de recomeçar. Pequenas áreas em azul celeste e amarelo de cera conferem leveza sem tornar o mundo demasiado saturado.

### Paradigma de layout
O jogo ocupa uma folha horizontal com ligeira rotação e sombra de papel suspenso sobre uma mesa azul-ardósia. A experiência não será uma página web convencional: a folha é o palco, o placar está pousado na margem superior e o painel inicial parece um bilhete colado com fita de papel. No telemóvel, a folha preenche o ecrã e deixa de ter moldura externa.

### Elementos de assinatura
1. **Margem coral tracejada**, sempre visível no limite esquerdo da folha.
2. **Traço de voo em lápis azul**, que acompanha discretamente o avião de papel durante a partida.
3. **Nuvens de rabisco em duas linhas**, com transparência subtil e deriva lenta em camadas.

### Filosofia de interação
O toque é tratado como um pequeno impulso físico: a asa do avião ganha inclinação e o traço de voo dobra num arco curto. O jogo privilegia respostas imediatas, sem menus intrusivos. A tecla Espaço e o clique reproduzem exatamente o gesto de tocar, tornando a interação acessível em computador.

### Animação
O avião oscila com uma inclinação proporcional à velocidade vertical e deixa três marcas de lápis que desaparecem em cerca de 350 ms. Nuvens deslocam-se lentamente e os canos esboçados vibram de forma quase impercetível. Ao perder, a folha recebe uma pequena mancha de grafite e o avião desce com rotação, enquanto o painel de reinício entra como um post-it deslizado. Todas as animações não essenciais respeitam `prefers-reduced-motion`.

### Sistema tipográfico
Os títulos usam **Bangers** apenas em letras maiúsculas pequenas, para parecerem etiquetas desenhadas com caneta grossa. A informação de jogo e as instruções usam **DM Mono**, limpa e legível, evocando anotações técnicas. A pontuação é grande, com espaçamento reduzido e sombra de carimbo de grafite.

### Essência da marca
**Paper Plane Notebook Flight transforma um simples toque numa pequena fuga desenhada na margem de um caderno.** Personalidade: **inventiva, tátil e luminosa**.

### Voz da marca
As manchetes são curtas, imperativas e evocam o gesto de desenhar; os CTAs são concretos e nunca genéricos. Exemplos: “**Dobra a coragem. Solta o voo.**” e “**Um toque, mais um parágrafo no céu.**”

### Wordmark e logótipo
O símbolo é um **avião de papel visto de cima**, composto por três faces dobradas e uma linha de dobra coral; parece ter sido desenhado num único gesto com lápis, mas mantém geometria clara. O nome, quando exibido, surge como uma etiqueta de caderno e não como logótipo padrão.

### Cor de assinatura
**Coral de margem — `#E96555`**. É o tom da linha vertical do caderno, dos acentos de interação e da identidade do jogo.

## Style Decisions

- Em desktop, a folha de jogo aparece como papel físico pousado sobre uma mesa azul-ardósia; no telemóvel, a folha pode ocupar o ecrã de ponta a ponta.
- Os obstáculos assumem marcas de construção em grafite e lápis azul, com transparência, hachuras e linhas duplas, para parecerem desenhos de engenharia infantil em vez de canos digitais lisos.
- O coral `#E96555` permanece reservado para a margem, detalhes da pontuação/reinício e marcas de identidade, reforçando a sua função de assinatura.
