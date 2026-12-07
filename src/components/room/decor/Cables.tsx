import { CatmullRomCurve3, Vector3 } from "three";

interface CableDefinition {
  id: string;
  curve: CatmullRomCurve3;
}

const CABLES: CableDefinition[] = [
  {
    id: "display",
    curve: new CatmullRomCurve3([
      new Vector3(0.75, 3.15, -3.34),
      new Vector3(1.25, 2.75, -3.5),
      new Vector3(1.45, 2.25, -3.45),
      new Vector3(1.85, 2.65, -3.55)
    ])
  },
  {
    id: "usb",
    curve: new CatmullRomCurve3([
      new Vector3(0.35, 3.05, -3.34),
      new Vector3(0.95, 2.45, -3.6),
      new Vector3(1.5, 2.2, -3.5),
      new Vector3(1.85, 2.45, -3.55)
    ])
  },
  {
    id: "power",
    curve: new CatmullRomCurve3([
      new Vector3(-0.3, 3, -3.34),
      new Vector3(0.5, 2.25, -3.65),
      new Vector3(1.35, 2.18, -3.6),
      new Vector3(1.85, 2.3, -3.55)
    ])
  }
];

export function Cables() {
  return (
    <group>
      {CABLES.map((cable) => {
        return (
          <mesh castShadow key={cable.id} receiveShadow>
            <tubeGeometry args={[cable.curve, 40, 0.018, 8, false]} />
            <meshStandardMaterial color="#17181d" roughness={0.8} />
          </mesh>
        );
      })}
    </group>
  );
}
