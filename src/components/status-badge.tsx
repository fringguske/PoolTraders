import { Badge } from "@/components/ui/badge";
import type { DealStatus } from "@/lib/data";

export function StatusBadge({ status }: { status: DealStatus | string }) {
  if (status === "Almost Complete" || status === "MOQ reached") {
    return <Badge variant="success">{status}</Badge>;
  }

  if (status === "In Review" || status === "Inspection") {
    return <Badge variant="warning">{status}</Badge>;
  }

  if (status === "Open" || status === "Collecting" || status === "In transit") {
    return <Badge variant="blue">{status}</Badge>;
  }

  return <Badge variant="default">{status}</Badge>;
}
