import { useState, useEffect } from "react";
import { format, parseISO } from "date-fns";
import { Trash2, TrendingDown, TrendingUp, Target, Plus } from "lucide-react";
import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { addEntry, removeEntry, fetchEntries } from "@/features/weight.slice";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle
} from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig
} from "@/components/ui/chart";
import { setUnit } from "@/features/settings.slice";
import { toDisplay, toKg, type Unit } from "@/lib/units";
import PageSkeleton from "@/components/page-skeleton";

const chartConfig = {
  weight: { label: "Weight", color: "var(--chart-1)" }
} satisfies ChartConfig;

export default function Dashboard() {
  const { entries, loading, error } = useAppSelector((s) => s.weight);
  const dispatch = useAppDispatch();
  const { unit } = useAppSelector((s) => s.settings);
  const show = (kg: number) => toDisplay(kg, unit);
  const today = format(new Date(), "yyyy-MM-dd");
  const [date, setDate] = useState(today);
  const [weight, setWeight] = useState("");

  useEffect(() => {
    dispatch(fetchEntries());
  }, [dispatch]);

  const first = entries[0]?.weight;
  const latest = Number(entries[entries.length - 1]?.weight);
  const change =
    first !== undefined && latest !== undefined ? latest - first : 0;
  const ChangeIcon = change <= 0 ? TrendingDown : TrendingUp;

  const chartData = entries.map((e) => ({
    date: format(parseISO(e.date), "MMM d"),
    weight: show(Number(e.weight)).toFixed(1)
  }));

  const handleSubmit = (e: React.SubmitEvent) => {
    e.preventDefault();
    const w = parseFloat(weight);
    if (!w || w <= 0) return;
    dispatch(addEntry(date, toKg(w, unit)));
    setWeight("");
  };

  if (loading) return <PageSkeleton />;
  if (!loading && error)
    return (
      <p className="text-sm text-destructive">Couldn't load your entries.</p>
    );

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Dashboard</h1>
          <p className="text-sm text-muted-foreground">
            Track your progress, one day at a time.
          </p>
        </div>
        <div className="flex rounded-md border border-border p-0.5">
          {(["kg", "lbs"] as Unit[]).map((u) => (
            <Button
              key={u}
              size="sm"
              variant={unit === u ? "default" : "ghost"}
              onClick={() => dispatch(setUnit(u))}
            >
              {u}
            </Button>
          ))}
        </div>
      </div>

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-3">
        <Card>
          <CardHeader className="flex-row items-center justify-between space-y-0 pb-2">
            <CardDescription>Current</CardDescription>
            <Target size={16} className="text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-semibold">
              {latest !== undefined ? show(latest).toFixed(1) : "--"}
              <span className="ml-1 text-base font-normal text-muted-foreground">
                {unit}
              </span>
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex-row items-center justify-between space-y-0 pb-2">
            <CardDescription>Total change</CardDescription>
            <ChangeIcon size={16} className="text-primary" />
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-semibold">
              {change > 0 ? "+" : ""}
              {show(Number(change)).toFixed(1)}
              <span className="ml-1 text-base font-normal text-muted-foreground">
                {unit}
              </span>
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Entries</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-semibold">{entries.length}</p>
          </CardContent>
        </Card>
      </div>

      {/* Chart */}
      <Card>
        <CardHeader>
          <CardTitle>Weight over time</CardTitle>
        </CardHeader>
        <CardContent>
          <ChartContainer config={chartConfig} className="h-64 w-full">
            <AreaChart
              data={chartData}
              margin={{ left: 0, right: 8 }}
              key={unit}
            >
              <defs>
                <linearGradient id="fill" x1="0" y1="0" x2="0" y2="1">
                  <stop
                    offset="5%"
                    stopColor="var(--color-weight)"
                    stopOpacity={0.3}
                  />
                  <stop
                    offset="95%"
                    stopColor="var(--color-weight)"
                    stopOpacity={0}
                  />
                </linearGradient>
              </defs>
              <CartesianGrid vertical={false} />
              <XAxis
                dataKey="date"
                tickLine={false}
                axisLine={false}
                tickMargin={8}
              />
              <YAxis
                domain={[
                  (min: number) => Math.floor(min - 1),
                  (max: number) => Math.ceil(max + 1)
                ]}
                tickLine={false}
                axisLine={false}
                width={36}
              />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Area
                dataKey="weight"
                type="monotone"
                stroke="var(--color-weight)"
                strokeWidth={2}
                fill="url(#fill)"
              />
            </AreaChart>
          </ChartContainer>
        </CardContent>
      </Card>

      {/* Add entry + history */}
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Log weight</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="date">Date</Label>
                <Input
                  id="date"
                  type="date"
                  value={date}
                  max={today}
                  onChange={(e) => setDate(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="weight">Weight ({unit})</Label>
                <Input
                  id="weight"
                  type="number"
                  step="0.1"
                  placeholder={unit === "kg" ? "80.0" : "176.0"}
                  value={weight}
                  onChange={(e) => setWeight(e.target.value)}
                />
              </div>
              <Button type="submit" className="w-full" disabled={!weight}>
                <Plus size={16} />
                Add entry
              </Button>
            </form>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>History</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="max-h-72 divide-y divide-border overflow-y-auto">
              {[...entries].reverse().map((e) => (
                <li
                  key={e.id}
                  className="flex items-center justify-between py-2"
                >
                  <div>
                    <p className="font-medium">
                      {show(Number(e.weight)).toFixed(1)} {unit}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {format(parseISO(e.date), "MMM d, yyyy")}
                    </p>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    aria-label="Delete entry"
                    onClick={() => dispatch(removeEntry(e.id))}
                  >
                    <Trash2 size={16} className="text-muted-foreground" />
                  </Button>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
