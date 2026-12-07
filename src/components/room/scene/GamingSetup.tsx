import { Keyboard } from "../computer/Keyboard";
import { Monitor } from "../computer/Monitor";
import { Mouse } from "../computer/Mouse";
import { Mousepad } from "../computer/Mousepad";
import { PcTower } from "../computer/PcTower";
import { Cables } from "../decor/Cables";
import { HeadphoneStand } from "../decor/HeadphoneStand";
import { Mug } from "../decor/Mug";
import { Plant } from "../decor/Plant";
import { Chair } from "../furniture/Chair";
import { Desk } from "../furniture/Desk";
import { DESK_SURFACE_Y } from "../shared/scene.constant";
import { useSetupStore } from "../shared/setup.store";
import { Selectable } from "./Selectable";

export function GamingSetup() {
  const showChair = useSetupStore((state) => {
    return state.showChair;
  });
  const showPlant = useSetupStore((state) => {
    return state.showPlant;
  });
  const showHeadphones = useSetupStore((state) => {
    return state.showHeadphones;
  });
  const showCables = useSetupStore((state) => {
    return state.showCables;
  });

  return (
    <group>
      <Selectable object="desk">
        <Desk position={[0, 0, -2.8]} />
      </Selectable>
      <Selectable object="monitor">
        <Monitor position={[-0.55, DESK_SURFACE_Y, -3.25]} />
      </Selectable>
      <Selectable object="pc">
        <PcTower position={[2.25, DESK_SURFACE_Y, -2.9]} />
      </Selectable>
      <Selectable object="keyboard">
        <Keyboard position={[-0.55, DESK_SURFACE_Y, -2.15]} />
      </Selectable>
      <Selectable object="mousepad">
        <Mousepad position={[1.05, DESK_SURFACE_Y, -2.1]} />
      </Selectable>
      <Selectable object="mouse">
        <Mouse position={[1.05, DESK_SURFACE_Y + 0.05, -2.08]} />
      </Selectable>
      <Selectable object="mug">
        <Mug position={[1.55, DESK_SURFACE_Y, -2.72]} />
      </Selectable>
      {showChair && (
        <Selectable object="chair">
          <Chair position={[-0.55, 0, 0.15]} />
        </Selectable>
      )}
      {showHeadphones && (
        <Selectable object="headphones">
          <HeadphoneStand position={[-2.55, DESK_SURFACE_Y, -2.9]} />
        </Selectable>
      )}
      {showPlant && (
        <Selectable object="plant">
          <Plant position={[-4.1, 0, -4.1]} />
        </Selectable>
      )}
      {showCables && (
        <Selectable object="cables">
          <Cables />
        </Selectable>
      )}
    </group>
  );
}
