// Design reminder: O avião deve parecer uma dobra de papel leve — contorno de grafite, vinco coral e resposta física imediata ao toque.

import { Color3 } from "@babylonjs/core/Maths/math.color";
import { Vector3 } from "@babylonjs/core/Maths/math.vector";
import { StandardMaterial } from "@babylonjs/core/Materials/standardMaterial";
import { MeshBuilder } from "@babylonjs/core/Meshes/meshBuilder";
import { TransformNode } from "@babylonjs/core/Meshes/transformNode";
import type { Scene } from "@babylonjs/core/scene";

const clamp = (value: number, min: number, max: number) =>
  Math.min(Math.max(value, min), max);

export class Player {
  readonly root: TransformNode;
  readonly hitRadius = 0.34;
  velocityY = 0;
  y = 0;

  constructor(private readonly scene: Scene) {
    this.root = new TransformNode("paper-plane-root", scene);
    this.root.position.x = -4.45;
    this.root.position.z = 0.25;

    const paperMaterial = new StandardMaterial("paper-plane-material", scene);
    paperMaterial.disableLighting = true;
    paperMaterial.emissiveColor = new Color3(0.995, 0.985, 0.93);
    paperMaterial.backFaceCulling = false;

    const wingMaterial = new StandardMaterial("paper-plane-wing-material", scene);
    wingMaterial.disableLighting = true;
    wingMaterial.emissiveColor = new Color3(0.87, 0.91, 0.9);
    wingMaterial.backFaceCulling = false;

    const mainFold = MeshBuilder.CreateDisc(
      "paper-plane-main-fold",
      { radius: 0.71, tessellation: 3 },
      scene,
    );
    mainFold.parent = this.root;
    mainFold.rotation.z = -Math.PI / 2;
    mainFold.scaling.x = 1.22;
    mainFold.scaling.y = 0.84;
    mainFold.material = paperMaterial;

    const lowerWing = MeshBuilder.CreateDisc(
      "paper-plane-lower-wing",
      { radius: 0.5, tessellation: 3 },
      scene,
    );
    lowerWing.parent = this.root;
    lowerWing.position.x = -0.23;
    lowerWing.position.y = -0.12;
    lowerWing.position.z = -0.012;
    lowerWing.rotation.z = -Math.PI / 2 + 0.42;
    lowerWing.scaling.x = 1.04;
    lowerWing.scaling.y = 0.72;
    lowerWing.material = wingMaterial;

    const graphite = new Color3(0.25, 0.35, 0.43);
    const fold = MeshBuilder.CreateLines(
      "plane-fold-sketch",
      {
        points: [
          new Vector3(-0.58, 0.28, -0.01),
          new Vector3(0.53, 0, -0.01),
          new Vector3(-0.58, -0.28, -0.01),
          new Vector3(-0.2, 0, -0.01),
        ],
      },
      scene,
    );
    fold.parent = this.root;
    fold.color = graphite;

    const tailMark = MeshBuilder.CreateLines(
      "plane-pencil-trail",
      {
        points: [
          new Vector3(-1.13, -0.08, 0.02),
          new Vector3(-0.83, -0.01, 0.02),
          new Vector3(-1.02, 0.1, 0.02),
          new Vector3(-0.73, 0.11, 0.02),
        ],
      },
      scene,
    );
    tailMark.parent = this.root;
    tailMark.color = new Color3(0.47, 0.61, 0.68);

    const flightMarks = [
      [new Vector3(-1.43, -0.26, 0.02), new Vector3(-1.12, -0.17, 0.02), new Vector3(-0.92, -0.23, 0.02)],
      [new Vector3(-1.56, 0.02, 0.02), new Vector3(-1.2, 0.12, 0.02), new Vector3(-1.01, 0.08, 0.02)],
      [new Vector3(-1.34, 0.29, 0.02), new Vector3(-1.09, 0.34, 0.02), new Vector3(-0.94, 0.28, 0.02)],
    ];
    flightMarks.forEach((points, index) => {
      const mark = MeshBuilder.CreateLines(`plane-flight-pencil-${index}`, { points }, scene);
      mark.parent = this.root;
      mark.color = index === 1 ? new Color3(0.28, 0.4, 0.47) : new Color3(0.52, 0.67, 0.73);
      mark.visibility = index === 1 ? 0.85 : 0.58;
    });
  }

  reset() {
    this.y = 0;
    this.velocityY = 0;
    this.root.position.y = 0;
    this.root.rotation.z = 0;
  }

  flap() {
    this.velocityY = 5.18;
  }

  update(deltaSeconds: number) {
    this.velocityY = Math.max(this.velocityY - 14.2 * deltaSeconds, -8.6);
    this.y += this.velocityY * deltaSeconds;
    this.root.position.y = this.y;
    this.root.rotation.z = clamp(this.velocityY * 0.092, -0.82, 0.56);
  }

  setIdleBobbing(timeSeconds: number) {
    this.y = Math.sin(timeSeconds * 2.15) * 0.18;
    this.root.position.y = this.y;
    this.root.rotation.z = Math.sin(timeSeconds * 2.15) * 0.07;
  }

  dispose() {
    this.root.dispose(false, true);
  }
}
