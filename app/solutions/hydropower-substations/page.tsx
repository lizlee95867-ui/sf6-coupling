import type { Metadata } from "next";
import { buildByNeedMetadata, ByNeedSolutionPage } from "../by-need-page-helper";

export const metadata: Metadata = buildByNeedMetadata("hydropower-substations");

export default function HydropowerSubstationsPage() {
  return <ByNeedSolutionPage slug="hydropower-substations" />;
}
