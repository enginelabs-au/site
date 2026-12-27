"use client";

import { useSearchParams } from "next/navigation";
import ControlCentre from "@/app/_components/ControlCentre";
import {
  CONTROL_CENTRE_NEXUS_CLASS,
  CONTROL_CENTRE_PRESETS,
} from "@/app/_lib/control-centre-widget";

export default function ControlCentreWidget({ seeds }: { seeds: Record<string, string> }) {
  const query = useSearchParams();
  const engine = seeds["engine:" + query.get("engine")];
  const vertical = seeds["vertical:" + query.get("vertical")];
  const prefilledBrief = engine ?? vertical ?? "";
  return (
    <ControlCentre
      key={prefilledBrief}
      variant="nexus"
      introAnimation="mount"
      surface="control-centre-page"
      presetPrompts={[...CONTROL_CENTRE_PRESETS]}
      prefilledBrief={prefilledBrief}
      showHeaderLinks={false}
      className={CONTROL_CENTRE_NEXUS_CLASS}
    />
  );
}
