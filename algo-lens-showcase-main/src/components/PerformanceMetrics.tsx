import { Card, CardContent } from "@/components/ui/card";
import { BarChart3, GitCompare, RefreshCw, Timer } from "lucide-react";

interface PerformanceMetricsProps {
  comparisons: number;
  swaps: number;
  timeMs: number;
  arraySize: number;
}

export const PerformanceMetrics = ({
  comparisons,
  swaps,
  timeMs,
  arraySize,
}: PerformanceMetricsProps) => {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      <Card className="bg-card/50 backdrop-blur border-primary/20">
        <CardContent className="p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
              <GitCompare className="h-5 w-5 text-primary" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Comparisons</p>
              <p className="text-2xl font-bold">{comparisons}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-card/50 backdrop-blur border-primary/20">
        <CardContent className="p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
              <RefreshCw className="h-5 w-5 text-accent" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Swaps</p>
              <p className="text-2xl font-bold">{swaps}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-card/50 backdrop-blur border-primary/20">
        <CardContent className="p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
              <Timer className="h-5 w-5 text-primary" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Time (ms)</p>
              <p className="text-2xl font-bold">{timeMs}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-card/50 backdrop-blur border-primary/20">
        <CardContent className="p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
              <BarChart3 className="h-5 w-5 text-accent" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Array Size</p>
              <p className="text-2xl font-bold">{arraySize}</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
