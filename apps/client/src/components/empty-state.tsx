import { Scale } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export default function EmptyState({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <Card className="border-dashed">
      <CardContent className="flex flex-col items-center gap-3 py-12 text-center">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
          <Scale size={24} />
        </div>
        <div className="space-y-1">
          <h2 className="text-lg font-semibold">No entries yet</h2>
          <p className="max-w-xs text-sm text-muted-foreground">
            Log your first weigh-in to start tracking your progress.
          </p>
        </div>
        {children}
      </CardContent>
    </Card>
  );
}
