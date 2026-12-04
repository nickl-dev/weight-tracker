import { useState, useEffect } from "react";
import { format, parseISO } from "date-fns";
import { Trash2, TrendingDown, TrendingUp, Target, Plus } from "lucide-react";
import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
  addEntry,
  fetchEntries,
  clearError,
  removeEntry
} from "@/features/weight.slice";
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
import PageSkeleton from "@/components/dashboard-skeleton";
import { Spinner } from "@/components/ui/spinner";
import EmptyState from "@/components/empty-state";

const chartConfig = {
  weight: { label: "Weight", color: "var(--chart-1)" }
} satisfies ChartConfig;

export default function Dashboard() {
  const { entries, loading, error, posting, removing } = useAppSelector(
    (s) => s.weight
  );
  const dispatch = useAppDispatch();
  const { unit } = useAppSelector((s) => s.settings);
  const show = (kg: number) => toDisplay(kg, unit);
  const today = format(new Date(), "yyyy-MM-dd");
  const [date, setDate] = useState(today);
  const [weight, setWeight] = useState("");
  const [idToRemove, setIdToRemove] = useState("");
  const isEmpty = !loading && !entries.length;

  useEffect(() => {
    dispatch(fetchEntries());
  }, [dispatch]);

  const first = entries[0]?.weight_kg;
  const latest = Number(entries[entries.length - 1]?.weight_kg);
  const change =
    first !== undefined && latest !== undefined ? latest - first : 0;
  const ChangeIcon = change <= 0 ? TrendingDown : TrendingUp;

  const chartData = entries.map((e) => ({
    date: format(parseISO(e.date), "MMM d"),
    weight: show(Number(e.weight_kg)).toFixed(1)
  }));

  const handleSubmit = async (e: React.SubmitEvent) => {
    dispatch(clearError());
    e.preventDefault();
    const w = parseFloat(weight);
    if (!w || w <= 0) return;
    await dispatch(addEntry({ date, weight_kg: toKg(w, unit) }));
    setWeight("");
    setDate(today);
  };

  const handleRemove = (id: string) => {
    setIdToRemove(id);
    dispatch(removeEntry(id));
  };

  if (loading) return <PageSkeleton />;
  if (isEmpty && error)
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

      {isEmpty ? (
        <EmptyState>
          <p className="text-xs text-muted-foreground">
            Use the form below to add your first entry.
          </p>
        </EmptyState>
      ) : (
        <>
          {" "}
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
        </>
      )}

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
              <Button
                type="submit"
                className="w-full"
                disabled={posting || !weight}
              >
                {posting ? (
                  <Spinner />
                ) : (
                  <>
                    <Plus size={16} /> {"Add entry"}
                  </>
                )}
              </Button>
              {error && <p className="text-sm text-destructive">{error}</p>}
            </form>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>History</CardTitle>
          </CardHeader>
          <CardContent>
            {isEmpty ? (
              <p className="py-8 md:py-14 text-center text-sm text-muted-foreground">
                Nothing logged yet.
              </p>
            ) : (
              <ul className="max-h-72 divide-y divide-border overflow-y-auto">
                {[...entries].reverse().map((e) => (
                  <li
                    key={e.id}
                    className="flex items-center justify-between py-2"
                  >
                    <div>
                      <p className="font-medium">
                        {show(Number(e.weight_kg)).toFixed(1)} {unit}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {format(parseISO(e.date), "MMM d, yyyy")}
                      </p>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      aria-label="Delete entry"
                      onClick={() => handleRemove(e.id)}
                      disabled={removing && idToRemove === e.id}
                    >
                      <Trash2 size={16} className="text-muted-foreground" />
                    </Button>
                  </li>
                ))}
              </ul>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
