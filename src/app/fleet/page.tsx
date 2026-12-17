import type { Metadata } from "next";
import { FleetDashboard } from "@/components/fleet/dashboard/FleetDashboard";

export const metadata: Metadata = {
  title: "TX-9913-HX — Fleet Logistics",
  description: "Truck cargo, route, trip, and maintenance dashboard."
};

export default function FleetPage() {
  return <FleetDashboard />;
}
