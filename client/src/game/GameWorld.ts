// Design reminder: A folha é o palco — fundo marfim, margem coral, nuvens de grafite e canos claros devem apoiar o voo, sem competir com ele.

import { Color3 } from "@babylonjs/core/Maths/math.color";
import { Vector3 } from "@babylonjs/core/Maths/math.vector";
import { MeshBuilder } from "@babylonjs/core/Meshes/meshBuilder";
import { StandardMaterial } from "@babylonjs/core/Materials/standardMaterial";
import type { Scene } from "@babylonjs/core/scene";
import { ObstacleManager } from "./ObstacleManager";
import { Player } from "./Player";
import { type GameMode, type GameSnapshot, type GameUIBridge, WORLD_WIDTH } from "./types";

const PAPER = new Color3(0.995, 0.975, 0.89);
const GRAPHITE = new Color3(0.31, 0.4, 0.47);
const RULE_BLUE = new Color3(0.66, 0.78, 0.84);
const CORAL = new Color3(0.91, 0.32, 0.29);

export class GameWorld {
  private readonly worldHeight: number;
  private readonly notebookWidth: number;
  private readonly notebookHeight: number;
  private readonly player: Player;
  private readonly obstacles: ObstacleManager;
  private mode: GameMode = "ready";
  private score = 0;
  private best = 0;
  private elapsed = 0;
  private demoCooldown = 0;
  private readonly isDemo: boolean;
  private readonly pointerHandler: (event: PointerEvent) => void;
  private readonly keyHandler: (event: KeyboardEvent) => void;

  constructor(
    private readonly scene: Scene,
    private readonly canvas: HTMLCanvasElement,
    private readonly ui: GameUIBridge,
  ) {
    const aspect = Math.max(canvas.clientWidth / Math.max(canvas.clientHeight, 1), 0.45);
    this.worldHeight = Math.max(9, WORLD_WIDTH / aspect);
    const compactScreen = canvas.clientWidth <= 640;
    this.notebookWidth = compactScreen ? WORLD_WIDTH : 14.75;
    this.notebookHeight = compactScreen ? this.worldHeight : Math.max(8.05, this.worldHeight - 0.86);
    this.isDemo = new URLSearchParams(window.location.search).has("demo");
    this.best = this.getSavedBest();

    this.createNotebookLayers();
    this.player = new Player(scene);
    this.obstacles = new ObstacleManager(scene, this.notebookHeight);

    this.pointerHandler = (event) => {
      event.preventDefault();
      this.flap();
    };
    this.keyHandler = (event) => {
      if (event.code !== "Space" || event.repeat) return;
      event.preventDefault();
      this.flap();
    };
    canvas.addEventListener("pointerdown", this.pointerHandler, { passive: false });
    window.addEventListener("keydown", this.keyHandler);

    if (this.isDemo) {
      this.mode = "playing";
      this.player.flap();
    }
    this.emit();
  }

  get height() {
    return this.worldHeight;
  }

  private getSavedBest() {
    try {
      return Number.parseInt(window.localStorage.getItem("paper-plane-best") ?? "0", 10) || 0;
    } catch {
      return 0;
    }
  }

  private saveBest() {
    try {
      window.localStorage.setItem("paper-plane-best", String(this.best));
    } catch {
      // A partida continua normalmente se o navegador bloquear armazenamento local.
    }
  }

  private emit() {
    const snapshot: GameSnapshot = { mode: this.mode, score: this.score, best: this.best };
    this.ui(snapshot);
  }

  private createMaterial(name: string, color: Color3, alpha = 1) {
    const material = new StandardMaterial(name, this.scene);
    material.disableLighting = true;
    material.emissiveColor = color;
    material.alpha = alpha;
    return material;
  }

  private createNotebookLayers() {
    const desk = MeshBuilder.CreatePlane(
      "slate-blue-desk",
      { width: WORLD_WIDTH, height: this.worldHeight },
      this.scene,
    );
    desk.position.z = 3.92;
    desk.material = this.createMaterial("desk-material", new Color3(0.28, 0.38, 0.45));

    const paperShadow = MeshBuilder.CreatePlane(
      "notebook-sheet-shadow",
      { width: this.notebookWidth, height: this.notebookHeight },
      this.scene,
    );
    paperShadow.position.x = 0.13;
    paperShadow.position.y = -0.15;
    paperShadow.position.z = 3.74;
    paperShadow.material = this.createMaterial("paper-shadow-material", new Color3(0.1, 0.17, 0.21), 0.36);

    const base = MeshBuilder.CreatePlane(
      "ivory-notebook-base",
      { width: this.notebookWidth, height: this.notebookHeight },
      this.scene,
    );
    base.position.x = -0.03;
    base.position.y = 0.04;
    base.position.z = 3.6;
    base.rotation.z = -0.003;
    base.material = this.createMaterial("paper-stock", PAPER);

    const ruleMaterial = this.createMaterial("rule-line", RULE_BLUE, 0.38);
    for (let y = -this.notebookHeight / 2 + 0.35; y < this.notebookHeight / 2; y += 0.62) {
      const line = MeshBuilder.CreatePlane("notebook-rule", { width: this.notebookWidth, height: 0.019 }, this.scene);
      line.position.y = y;
      line.position.z = 3.28;
      line.rotation.z = -0.003;
      line.material = ruleMaterial;
    }

    const marginMaterial = this.createMaterial("coral-margin", CORAL, 0.76);
    for (let y = -this.notebookHeight / 2 + 0.25; y < this.notebookHeight / 2; y += 0.5) {
      const segment = MeshBuilder.CreatePlane("coral-margin-dash", { width: 0.038, height: 0.25 }, this.scene);
      segment.position.x = -this.notebookWidth / 2 + 0.68;
      segment.position.y = y;
      segment.position.z = 3.12;
      segment.rotation.z = -0.003;
      segment.material = marginMaterial;
    }

    const clouds = [
      { x: -1.6, y: 2.45, scale: 4.6 },
      { x: 4.5, y: -2.05, scale: 3.9 },
      { x: 6.2, y: 2.85, scale: 2.9 },
    ];
    clouds.forEach((cloud, index) => {
      const size = cloud.scale / 4.5;
      const cloudMesh = MeshBuilder.CreateLines(
        `doodle-cloud-layer-${index}`,
        {
          points: [
            new Vector3(cloud.x - 1.25 * size, cloud.y - 0.08 * size, 2.78),
            new Vector3(cloud.x - 0.95 * size, cloud.y + 0.22 * size, 2.78),
            new Vector3(cloud.x - 0.62 * size, cloud.y + 0.28 * size, 2.78),
            new Vector3(cloud.x - 0.31 * size, cloud.y + 0.55 * size, 2.78),
            new Vector3(cloud.x + 0.05 * size, cloud.y + 0.43 * size, 2.78),
            new Vector3(cloud.x + 0.28 * size, cloud.y + 0.67 * size, 2.78),
            new Vector3(cloud.x + 0.7 * size, cloud.y + 0.47 * size, 2.78),
            new Vector3(cloud.x + 1.03 * size, cloud.y + 0.18 * size, 2.78),
            new Vector3(cloud.x + 1.28 * size, cloud.y - 0.1 * size, 2.78),
            new Vector3(cloud.x + 1.05 * size, cloud.y - 0.32 * size, 2.78),
            new Vector3(cloud.x - 0.9 * size, cloud.y - 0.32 * size, 2.78),
            new Vector3(cloud.x - 1.25 * size, cloud.y - 0.08 * size, 2.78),
          ],
        },
        this.scene,
      );
      cloudMesh.color = RULE_BLUE;
      cloudMesh.visibility = 0.38;
      const cloudEcho = MeshBuilder.CreateLines(
        `doodle-cloud-echo-${index}`,
        {
          points: [
            new Vector3(cloud.x - 1.08 * size, cloud.y - 0.13 * size, 2.77),
            new Vector3(cloud.x - 0.72 * size, cloud.y + 0.1 * size, 2.77),
            new Vector3(cloud.x - 0.32 * size, cloud.y + 0.37 * size, 2.77),
            new Vector3(cloud.x + 0.24 * size, cloud.y + 0.46 * size, 2.77),
            new Vector3(cloud.x + 0.93 * size, cloud.y - 0.04 * size, 2.77),
          ],
        },
        this.scene,
      );
      cloudEcho.color = GRAPHITE;
      cloudEcho.visibility = 0.18;
    });

    const cornerMark = MeshBuilder.CreateLines(
      "notebook-corner-doodle",
      {
        points: [
          new Vector3(6.3, -this.worldHeight / 2 + 0.52, 2.75),
          new Vector3(6.65, -this.worldHeight / 2 + 0.78, 2.75),
          new Vector3(6.3, -this.worldHeight / 2 + 1.04, 2.75),
        ],
      },
      this.scene,
    );
    cornerMark.color = GRAPHITE;
  }

  flap() {
    if (this.mode === "gameover") {
      this.reset();
      this.mode = "playing";
      this.player.flap();
      this.emit();
      return;
    }
    if (this.mode === "ready") {
      this.mode = "playing";
      this.emit();
    }
    this.player.flap();
  }

  private reset() {
    this.elapsed = 0;
    this.demoCooldown = 0;
    this.score = 0;
    this.player.reset();
    this.obstacles.reset();
  }

  private gameOver() {
    if (this.mode !== "playing") return;
    this.mode = "gameover";
    this.best = Math.max(this.best, this.score);
    this.saveBest();
    this.emit();
  }

  update(deltaSeconds: number) {
    const safeDelta = Math.min(deltaSeconds, 0.04);
    this.elapsed += safeDelta;

    if (this.mode === "ready") {
      this.player.setIdleBobbing(this.elapsed);
      return;
    }
    if (this.mode !== "playing") return;

    if (this.isDemo) this.runDemoPilot(safeDelta);
    this.player.update(safeDelta);
    this.obstacles.update(safeDelta, this.player.root.position.x, () => {
      this.score += 1;
      this.emit();
    });

    const boundary = this.notebookHeight / 2 - 0.34;
    if (
      this.player.y > boundary ||
      this.player.y < -boundary ||
      this.obstacles.collides(this.player.root.position.x, this.player.y, this.player.hitRadius)
    ) {
      this.gameOver();
    }
  }

  private runDemoPilot(deltaSeconds: number) {
    this.demoCooldown -= deltaSeconds;
    const target = this.obstacles.nextTargetAfter(this.player.root.position.x);
    const shouldClimb =
      this.player.y < target - 0.22 ||
      (this.player.velocityY < -1.65 && this.player.y < target + 0.42);
    if (shouldClimb && this.demoCooldown <= 0) {
      this.player.flap();
      this.demoCooldown = 0.18;
    }
  }

  dispose() {
    this.canvas.removeEventListener("pointerdown", this.pointerHandler);
    window.removeEventListener("keydown", this.keyHandler);
    this.player.dispose();
    this.obstacles.dispose();
  }
}
