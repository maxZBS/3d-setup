"use client";

import { TruckCab } from "./TruckCab";
import { TruckTrailer } from "./TruckTrailer";

export function TruckModel() {
  return (
    <group>
      <TruckCab />
      <TruckTrailer />
    </group>
  );
}
