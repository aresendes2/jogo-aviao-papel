// Design reminder: A cena é um caderno vivo, em câmara ortográfica lateral, onde a legibilidade do voo tem prioridade sobre qualquer efeito técnico.

import { Camera } from "@babylonjs/core/Cameras/camera";
import { FreeCamera } from "@babylonjs/core/Cameras/freeCamera";
import { Engine } from "@babylonjs/core/Engines/engine";
import { Color4 } from "@babylonjs/core/Maths/math.color";
import { Vector3 } from "@babylonjs/core/Maths/math.vector";
import { Scene } from "@babylonjs/core/scene";
import { GameWorld } from "./GameWorld";
import type { GameUIBridge } from "./types";
import { WORLD_WIDTH } from "./types";

export type GameHandle = {
  scene: Scene;
  dispose: () => void;
};

export async function createGameScene(
  engine: Engine,
  canvas: HTMLCanvasElement,
  ui: GameUIBridge,
): Promise<GameHandle> {
  const scene = new Scene(engine);
  scene.clearColor = new Color4(0.29, 0.37, 0.45, 1);

  const camera = new FreeCamera("notebook-camera", new Vector3(0, 0, -20), scene);
  camera.setTarget(Vector3.Zero());
  camera.mode = Camera.ORTHOGRAPHIC_CAMERA;

  const world = new GameWorld(scene, canvas, ui);
  const adjustCamera = () => {
    const width = Math.max(engine.getRenderWidth(), 1);
    const height = Math.max(engine.getRenderHeight(), 1);
    const aspect = width / height;
    const visibleHeight = Math.max(world.height, WORLD_WIDTH / Math.max(aspect, 0.45));
    camera.orthoLeft = -WORLD_WIDTH / 2;
    camera.orthoRight = WORLD_WIDTH / 2;
    camera.orthoTop = visibleHeight / 2;
    camera.orthoBottom = -visibleHeight / 2;
  };
  adjustCamera();

  const resizeObserver = engine.onResizeObservable.add(adjustCamera);
  const updateObserver = scene.onBeforeRenderObservable.add(() => {
    world.update(scene.getEngine().getDeltaTime() / 1000);
  });

  return {
    scene,
    dispose: () => {
      engine.onResizeObservable.remove(resizeObserver);
      scene.onBeforeRenderObservable.remove(updateObserver);
      world.dispose();
      scene.dispose();
    },
  };
}
