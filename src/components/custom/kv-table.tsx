import {
  Table,
  TableBody,
  TableCell,
  TableRow,
} from "@/components/custom/table";
import { useCopyToClipboard } from "@/hooks/use-copy-to-clipboard";
import { Check, Copy } from "lucide-react";

interface KVTableProps {
  data: Record<string, string | number | boolean>;
}
export function KVTable({ data }: KVTableProps) {
  return (
    <div className="w-full space-y-0.5">
      {Object.entries(data).map(([key, value]) => {
        return <RowAction key={key} label={key} value={value} />;
      })}
    </div>
  );
}

function RowAction({
  label,
  value,
}: {
  label: string;
  value: string | number | boolean;
}) {
  const { copy, isCopied } = useCopyToClipboard();

  return (
    <div
      className="group grid grid-cols-[140px_1fr] gap-4 py-2 text-left text-sm transition-colors hover:bg-muted/30 px-2 rounded-sm cursor-pointer"
      onClick={(e) => {
        e.stopPropagation();
        copy(value.toString());
      }}
    >
      <div className="text-muted-foreground font-medium truncate py-0.5">
        {label}
      </div>
      <div className="relative font-mono break-all py-0.5 pr-6 tabular-nums">
        {value}
        <div className="invisible absolute right-0 top-1/2 -translate-y-1/2 rounded-sm border border-border bg-background p-1 backdrop-blur-sm group-hover:visible shadow-sm">
          {!isCopied ? (
            <Copy className="h-3 w-3" />
          ) : (
            <Check className="h-3 w-3" />
          )}
        </div>
      </div>
    </div>
  );
}
