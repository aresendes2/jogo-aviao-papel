# Memória de Implementação

## Decisões confirmadas

- O jogo é uma experiência 2D de ecrã inteiro em Babylon, não uma página com elementos de jogo simulados.
- A direção criativa é **Margem de Voo**: papel marfim, linhas azuis de caderno, margem coral e grafite azul-acinzentado.
- A física será personalizada e determinística; não é necessário acrescentar um motor de física externo.
- A estrutura usa módulos TypeScript independentes de React em `client/src/game/`.
- O controlo cobre toque, clique e Espaço. `?demo` ativa uma sequência de impulsos para verificação visual.

## Pontos a vigiar

- As texturas geradas podem ainda estar a concluir no armazenamento; os URLs reservados já são estáveis e devem ser usados diretamente.
- O primeiro carregamento deve tolerar uma falha de imagem, conservando a representação procedimental do avião e do papel.
- O canvas precisa de camada visual própria porque não herda o tema React.
