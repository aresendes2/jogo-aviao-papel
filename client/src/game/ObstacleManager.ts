// Design reminder: Os canos são colunas celestes esboçadas a lápis, com lacunas justas e repetição discreta — nunca metal industrial ou geometria fria.

import { Color3 } from "@babylonjs/core/Maths/math.color";
import { MeshBuilder } from "@babylonjs/core/Meshes/meshBuilder";
import { TransformNode } from "@babylonjs/core/Meshes/transformNode";
import { StandardMaterial } from "@babylonjs/core/Materials/standardMaterial";
import type { Mesh } from "@babylonjs/core/Meshes/mesh";
import type { Scene } from "@babylonjs/core/scene";
import { PIPE_WIDTH } from "./types";

type PipeVisual = {
  body: Mesh;
  rim: Mesh;
  innerRim: Mesh;
  sketchA: Mesh;
  sketchB: Mesh;
  hatchA: Mesh;
  hatchB: Mesh;
  hatchC: Mesh;
};

class ObstaclePair {
  readonly root: TransformNode;
  gapCenter = 0;
  gapSize = 3.15;
  scored = false;
  private readonly top: PipeVisual;
  private readonly bottom: PipeVisual;

  constructor(
    scene: Scene,
    private readonly worldHeight: number,
    x: number,
  ) {
    this.root = new TransformNode("sketched-pipe-pair", scene);
    this.root.position.x = x;
    this.root.position.z = 0.7;
    this.top = this.createPipeVisual(scene, "top");
    this.bottom = this.createPipeVisual(scene, "bottom");
    this.setGap(0, 3.15);
  }

  private createPipeVisual(scene: Scene, name: string): PipeVisual {
    const blue = new StandardMaterial(`${name}-pipe-blue`, scene);
    blue.disableLighting = true;
    blue.emissiveColor = new Color3(0.45, 0.71, 0.77);
    blue.alpha = 0.74;

    const rimBlue = new StandardMaterial(`${name}-pipe-rim`, scene);
    rimBlue.disableLighting = true;
    rimBlue.emissiveColor = new Color3(0.33, 0.56, 0.65);
    rimBlue.alpha = 0.82;

    const graphite = new StandardMaterial(`${name}-pipe-pencil`, scene);
    graphite.disableLighting = true;
    graphite.emissiveColor = new Color3(0.24, 0.34, 0.41);
    graphite.alpha = 0.72;

    const body = MeshBuilder.CreatePlane(`${name}-pipe-body`, { width: 1, height: 1 }, scene);
    const rim = MeshBuilder.CreatePlane(`${name}-pipe-rim`, { width: 1, height: 1 }, scene);
    const innerRim = MeshBuilder.CreatePlane(`${name}-pipe-inner-rim`, { width: 1, height: 1 }, scene);
    const sketchA = MeshBuilder.CreatePlane(`${name}-pipe-pencil-left`, { width: 1, height: 1 }, scene);
    const sketchB = MeshBuilder.CreatePlane(`${name}-pipe-pencil-right`, { width: 1, height: 1 }, scene);
    const hatchA = MeshBuilder.CreatePlane(`${name}-pipe-hatch-a`, { width: 1, height: 1 }, scene);
    const hatchB = MeshBuilder.CreatePlane(`${name}-pipe-hatch-b`, { width: 1, height: 1 }, scene);
    const hatchC = MeshBuilder.CreatePlane(`${name}-pipe-hatch-c`, { width: 1, height: 1 }, scene);

    for (const mesh of [body, rim, innerRim, sketchA, sketchB, hatchA, hatchB, hatchC]) {
      mesh.parent = this.root;
    }
    body.material = blue;
    rim.material = rimBlue;
    innerRim.material = graphite;
    sketchA.material = graphite;
    sketchB.material = graphite;
    hatchA.material = graphite;
    hatchB.material = graphite;
    hatchC.material = graphite;

    return { body, rim, innerRim, sketchA, sketchB, hatchA, hatchB, hatchC };
  }

  private setPiece(piece: PipeVisual, centerY: number, height: number, rimY: number) {
    piece.body.position.y = centerY;
    piece.body.scaling.x = PIPE_WIDTH;
    piece.body.scaling.y = Math.max(height, 0.1);

    piece.rim.position.y = rimY;
    piece.rim.scaling.x = PIPE_WIDTH + 0.3;
    piece.rim.scaling.y = 0.32;

    piece.innerRim.position.y = rimY;
    piece.innerRim.position.z = -0.02;
    piece.innerRim.scaling.x = PIPE_WIDTH - 0.34;
    piece.innerRim.scaling.y = 0.095;

    piece.sketchA.position.y = centerY;
    piece.sketchA.position.x = -PIPE_WIDTH * 0.32;
    piece.sketchA.position.z = -0.018;
    piece.sketchA.scaling.x = 0.022;
    piece.sketchA.scaling.y = Math.max(height * 0.96, 0.1);

    piece.sketchB.position.y = centerY + 0.14;
    piece.sketchB.position.x = PIPE_WIDTH * 0.28;
    piece.sketchB.position.z = -0.018;
    piece.sketchB.scaling.x = 0.014;
    piece.sketchB.scaling.y = Math.max(height * 0.9, 0.1);

    const hatchOffset = Math.min(Math.max(height * 0.2, 0.28), 0.78);
    [piece.hatchA, piece.hatchB, piece.hatchC].forEach((hatch, index) => {
      hatch.position.y = centerY + (index - 1) * hatchOffset;
      hatch.position.x = index === 1 ? 0.07 : -0.05;
      hatch.position.z = -0.024;
      hatch.scaling.x = PIPE_WIDTH * (index === 1 ? 0.64 : 0.48);
      hatch.scaling.y = 0.014;
      hatch.rotation.z = index === 1 ? -0.018 : 0.026;
    });
  }

  setGap(center: number, size: number) {
    this.gapCenter = center;
    this.gapSize = size;
    const gapTop = center + size / 2;
    const gapBottom = center - size / 2;
    const ceiling = this.worldHeight / 2 + 1;
    const floor = -this.worldHeight / 2 - 1;
    const topHeight = ceiling - gapTop;
    const bottomHeight = gapBottom - floor;

    this.setPiece(this.top, gapTop + topHeight / 2, topHeight, gapTop + 0.06);
    this.setPiece(this.bottom, gapBottom - bottomHeight / 2, bottomHeight, gapBottom - 0.06);
  }

  get x() {
    return this.root.position.x;
  }

  set x(value: number) {
    this.root.position.x = value;
  }

  dispose() {
    this.root.dispose(false, true);
  }
}

export class ObstacleManager {
  private readonly pairs: ObstaclePair[];
  private patternIndex = 0;
  private readonly gapPattern = [-0.65, 0.5, -0.2, 0.85, -0.84, 0.24, 0.68, -0.4];

  constructor(
    scene: Scene,
    private readonly worldHeight: number,
  ) {
    this.pairs = [5.4, 10.4, 15.4].map(
      (x) => new ObstaclePair(scene, worldHeight, x),
    );
    this.reset();
  }

  reset() {
    this.patternIndex = 0;
    this.pairs.forEach((pair, index) => {
      pair.x = 5.4 + index * 5.15;
      pair.scored = false;
      pair.setGap(this.nextGapCenter(), this.gapSizeFor(index));
    });
  }

  private nextGapCenter() {
    const value = this.gapPattern[this.patternIndex % this.gapPattern.length];
    this.patternIndex += 1;
    return value * Math.min(this.worldHeight / 9, 1.45);
  }

  private gapSizeFor(index: number) {
    return 3.35 - Math.min(index, 3) * 0.05;
  }

  update(deltaSeconds: number, playerX: number, onScore: () => void) {
    const speed = 2.82;
    const leftLimit = -10;
    const farthest = Math.max(...this.pairs.map((pair) => pair.x));

    for (const pair of this.pairs) {
      pair.x -= speed * deltaSeconds;
      if (!pair.scored && pair.x + PIPE_WIDTH / 2 < playerX) {
        pair.scored = true;
        onScore();
      }
      if (pair.x < leftLimit) {
        pair.x = farthest + 5.15;
        pair.scored = false;
        pair.setGap(this.nextGapCenter(), 3.05);
      }
    }
  }

  collides(playerX: number, playerY: number, radius: number) {
    return this.pairs.some((pair) => {
      const horizontalHit = Math.abs(playerX - pair.x) < PIPE_WIDTH / 2 + radius * 0.72;
      if (!horizontalHit) return false;
      const topGap = pair.gapCenter + pair.gapSize / 2;
      const bottomGap = pair.gapCenter - pair.gapSize / 2;
      return playerY + radius > topGap || playerY - radius < bottomGap;
    });
  }

  nextTargetAfter(playerX: number) {
    const next = this.pairs
      .filter((pair) => pair.x > playerX - 0.3)
      .sort((a, b) => a.x - b.x)[0];
    return next?.gapCenter ?? 0;
  }

  dispose() {
    this.pairs.forEach((pair) => pair.dispose());
  }
}
