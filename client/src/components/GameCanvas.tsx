// Design reminder: A moldura React deve parecer um bilhete preso à folha; o canvas é o jogo, e a interface é discreta, tátil e sempre legível.

import { useEffect, useRef, useState } from "react";
import { Engine } from "@babylonjs/core/Engines/engine";
import { createGameScene, type GameHandle } from "@/game/scene";
import type { GameSnapshot } from "@/game/types";

const initialSnapshot: GameSnapshot = { mode: "ready", score: 0, best: 0 };

export default function GameCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const startedRef = useRef(false);
  const [snapshot, setSnapshot] = useState<GameSnapshot>(initialSnapshot);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || startedRef.current) return;
    startedRef.current = true;

    const engine = new Engine(canvas, true, {
      preserveDrawingBuffer: true,
      stencil: true,
      adaptToDeviceRatio: true,
    });
    let handle: GameHandle | null = null;
    let cancelled = false;

    createGameScene(engine, canvas, (nextSnapshot) => {
      if (!cancelled) setSnapshot(nextSnapshot);
    }).then((sceneHandle) => {
      if (cancelled) {
        sceneHandle.dispose();
        return;
      }
      handle = sceneHandle;
      engine.runRenderLoop(() => sceneHandle.scene.render());
    });

    const onResize = () => engine.resize();
    window.addEventListener("resize", onResize);

    return () => {
      cancelled = true;
      window.removeEventListener("resize", onResize);
      handle?.dispose();
      engine.dispose();
      startedRef.current = false;
    };
  }, []);

  const modeCopy =
    snapshot.mode === "ready"
      ? { eyebrow: "Caderno de voo · página 01", title: "Dobra a coragem. Solta o voo.", hint: "Toca, clica ou pressiona Espaço" }
      : snapshot.mode === "gameover"
        ? { eyebrow: "O papel encontrou a margem", title: "Novo rascunho?", hint: "Toca para recomeçar" }
        : null;

  return (
    <main className="game-shell" aria-label="Paper Plane Notebook Flight">
      <canvas
        ref={canvasRef}
        className="game-canvas"
        style={{ touchAction: "none" }}
        aria-label="Jogo de voo com avião de papel"
      />

      <div className="game-ui" aria-live="polite">
        <header className="hud-header">
          <div className="brand-tab">
            <span className="brand-mark" aria-hidden="true"><i /><b /></span>
            <div>
              <p>paper plane</p>
              <span>notebook flight</span>
            </div>
          </div>
          <div className="best-note">
            <span>melhor</span>
            <strong>{String(snapshot.best).padStart(2, "0")}</strong>
          </div>
        </header>

        <section className="score-stack" aria-label={`Pontuação: ${snapshot.score}`}>
          <span>obstáculos</span>
          <strong>{String(snapshot.score).padStart(2, "0")}</strong>
          <i />
        </section>

        {modeCopy && (
          <section className={`paper-note ${snapshot.mode}`}>
            <span className="tape tape-left" />
            <span className="tape tape-right" />
            <p>{modeCopy.eyebrow}</p>
            <h1>{modeCopy.title}</h1>
            <div className="note-rule" />
            <small>{modeCopy.hint}</small>
          </section>
        )}

        <footer className="control-legend">
          <span className="legend-dot" />
          <span>um toque = um impulso</span>
        </footer>
      </div>
    </main>
  );
}
