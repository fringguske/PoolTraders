import { Card } from "@/components/ui/card";

type StatisticCardProps = {
  label: string;
  value: string;
  detail?: string;
};

export function StatisticCard({ label, value, detail }: StatisticCardProps) {
  return (
    <Card className="p-4">
      <p className="text-xs font-medium uppercase tracking-normal text-slate-500">{label}</p>
      <p className="mt-2 text-2xl font-semibold tracking-normal text-text">{value}</p>
      {detail ? <p className="mt-1 text-sm text-slate-500">{detail}</p> : null}
    </Card>
  );
}
