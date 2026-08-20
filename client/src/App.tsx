// Design reminder: Sem navegação convencional — o jogo ocupa a folha inteira e a interface deve desaparecer em favor do voo.

import ErrorBoundary from "./components/ErrorBoundary";
import GameCanvas from "./components/GameCanvas";

function App() {
  return (
    <ErrorBoundary>
      <GameCanvas />
    </ErrorBoundary>
  );
}

export default App;
