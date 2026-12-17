export type FleetTab =
  | "overview"
  | "cargo"
  | "trips"
  | "maintenance"
  | "alerts";

export type Priority = "Critical" | "High" | "Normal" | "Low";

export type Vector3Tuple = [number, number, number];

export interface CargoPackage {
  id: string;
  contents: string;
  client: string;
  destination: string;
  loadingOrder: number;
  riskScore: number;
  weight: number;
  volume: number;
  fragile: boolean;
  priority: Priority;
  position: Vector3Tuple;
  dimensions: Vector3Tuple;
}
