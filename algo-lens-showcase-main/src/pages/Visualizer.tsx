import { useState, useEffect } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Play, Pause, RotateCcw, Home, Shuffle, User } from "lucide-react";
import { bubbleSort, quickSort, mergeSort } from "@/utils/sortingAlgorithms";
import { ArrayBar } from "@/components/ArrayBar";
import { CodeViewer } from "@/components/CodeViewer";
import { PerformanceMetrics } from "@/components/PerformanceMetrics";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

const Visualizer = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [array, setArray] = useState<number[]>([]);
  const [comparing, setComparing] = useState<number[]>([]);
  const [swapping, setSwapping] = useState<number[]>([]);
  const [sorted, setSorted] = useState<number[]>([]);
  const [pivot, setPivot] = useState<number | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState([50]);
  const [algorithm, setAlgorithm] = useState(searchParams.get("algo") || "bubble-sort");
  const [arraySize, setArraySize] = useState(30);
  const [user, setUser] = useState<any>(null);
  const [metrics, setMetrics] = useState({ comparisons: 0, swaps: 0, timeMs: 0 });

  useEffect(() => {
    generateArray();
    checkUser();
  }, [arraySize]);

  const checkUser = async () => {
    const { data: { session } } = await supabase.auth.getSession();
    setUser(session?.user ?? null);
  };

  const generateArray = () => {
    const newArray = Array.from({ length: arraySize }, () => Math.floor(Math.random() * 100) + 10);
    setArray(newArray);
    setComparing([]);
    setSwapping([]);
    setSorted([]);
    setPivot(null);
    setIsPlaying(false);
  };

  const sleep = (ms: number): Promise<void> => new Promise((resolve) => setTimeout(resolve, ms));

  const handleSort = async () => {
    if (isPlaying) return;
    setIsPlaying(true);
    setComparing([]);
    setSwapping([]);
    setSorted([]);
    setPivot(null);

    const animations = {
      setComparing,
      setSwapping,
      setSorted,
      setPivot,
      setArray,
    };

    const speedMs = 1000 - speed[0] * 10;

    try {
      switch (algorithm) {
        case "bubble-sort":
          await bubbleSort([...array], animations, speedMs, sleep);
          break;
        case "quick-sort":
          await quickSort([...array], animations, speedMs, sleep);
          break;
        case "merge-sort":
          await mergeSort([...array], animations, speedMs, sleep);
          break;
      }
      toast.success("Sorting complete!");
    } catch (error) {
      console.error(error);
    }

    setIsPlaying(false);
  };

  const getAlgorithmInfo = () => {
    const info = {
      "bubble-sort": {
        name: "Bubble Sort",
        description: "Repeatedly steps through the list, compares adjacent elements and swaps them if they're in the wrong order.",
        timeComplexity: "O(n²)",
        spaceComplexity: "O(1)",
      },
      "quick-sort": {
        name: "Quick Sort",
        description: "Selects a pivot element and partitions the array around it, recursively sorting sub-arrays.",
        timeComplexity: "O(n log n)",
        spaceComplexity: "O(log n)",
      },
      "merge-sort": {
        name: "Merge Sort",
        description: "Divides the array into halves, recursively sorts them, and merges the sorted halves.",
        timeComplexity: "O(n log n)",
        spaceComplexity: "O(n)",
      },
    };
    return info[algorithm as keyof typeof info];
  };

  const algoInfo = getAlgorithmInfo();

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-card p-4 md:p-8">
      <div className="container mx-auto max-w-7xl space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <Button variant="ghost" onClick={() => navigate("/")} className="gap-2">
            <Home className="h-4 w-4" />
            Home
          </Button>
          <h1 className="text-2xl md:text-4xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            {algoInfo.name}
          </h1>
          <div className="flex gap-2">
            {user ? (
              <Button variant="outline" onClick={() => navigate("/dashboard")} className="gap-2">
                <User className="h-4 w-4" />
                Dashboard
              </Button>
            ) : (
              <Button onClick={() => navigate("/auth")}>Sign In</Button>
            )}
          </div>
        </div>

        {/* Performance Metrics */}
        <PerformanceMetrics
          comparisons={metrics.comparisons}
          swaps={metrics.swaps}
          timeMs={metrics.timeMs}
          arraySize={arraySize}
        />

        {/* Algorithm Info */}
        <Card className="p-4 md:p-6 bg-card/50 backdrop-blur border-primary/20">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="md:col-span-2">
              <p className="text-sm md:text-base text-muted-foreground">{algoInfo.description}</p>
            </div>
            <div className="flex gap-4 md:justify-end">
              <div>
                <div className="text-xs text-muted-foreground">Time</div>
                <code className="text-sm md:text-base text-accent font-mono">{algoInfo.timeComplexity}</code>
              </div>
              <div>
                <div className="text-xs text-muted-foreground">Space</div>
                <code className="text-sm md:text-base text-accent font-mono">{algoInfo.spaceComplexity}</code>
              </div>
            </div>
          </div>
        </Card>

        {/* Controls */}
        <Card className="p-4 md:p-6 bg-card/50 backdrop-blur border-primary/20">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 md:gap-6">
            <div className="space-y-2">
              <label className="text-sm font-medium">Algorithm</label>
              <Select value={algorithm} onValueChange={setAlgorithm}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="bubble-sort">Bubble Sort</SelectItem>
                  <SelectItem value="quick-sort">Quick Sort</SelectItem>
                  <SelectItem value="merge-sort">Merge Sort</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Array Size: {arraySize}</label>
              <Slider
                value={[arraySize]}
                onValueChange={(val) => setArraySize(val[0])}
                min={10}
                max={100}
                step={5}
                disabled={isPlaying}
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Speed: {speed[0]}%</label>
              <Slider
                value={speed}
                onValueChange={setSpeed}
                min={1}
                max={100}
                step={1}
              />
            </div>

            <div className="flex gap-2">
              <Button
                onClick={handleSort}
                disabled={isPlaying}
                className="flex-1 bg-primary hover:bg-primary/90"
              >
                {isPlaying ? (
                  <>
                    <Pause className="h-4 w-4 mr-2" />
                    Running
                  </>
                ) : (
                  <>
                    <Play className="h-4 w-4 mr-2" />
                    Sort
                  </>
                )}
              </Button>
              <Button
                onClick={generateArray}
                disabled={isPlaying}
                variant="outline"
                size="icon"
              >
                <Shuffle className="h-4 w-4" />
              </Button>
              <Button
                onClick={generateArray}
                disabled={isPlaying}
                variant="outline"
                size="icon"
              >
                <RotateCcw className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </Card>

        {/* Visualization */}
        <Card className="p-4 md:p-8 bg-card/50 backdrop-blur border-primary/20 min-h-[400px]">
          <div className="flex items-end justify-center gap-1 h-[350px]">
            {array.map((value, index) => (
              <ArrayBar
                key={index}
                value={value}
                index={index}
                isComparing={comparing.includes(index)}
                isSwapping={swapping.includes(index)}
                isSorted={sorted.includes(index)}
                isPivot={pivot === index}
                maxValue={Math.max(...array)}
              />
            ))}
          </div>
        </Card>

        {/* Code Implementation */}
        <CodeViewer algorithm={algorithm} />

        {/* Legend */}
        <Card className="p-4 bg-card/50 backdrop-blur border-primary/20">
          <div className="flex flex-wrap gap-4 md:gap-6 justify-center text-sm">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-primary rounded" />
              <span>Default</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded" style={{ backgroundColor: "hsl(38 92% 50%)" }} />
              <span>Comparing</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded" style={{ backgroundColor: "hsl(280 100% 70%)" }} />
              <span>Swapping</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded" style={{ backgroundColor: "hsl(142 71% 45%)" }} />
              <span>Sorted</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded" style={{ backgroundColor: "hsl(346 77% 50%)" }} />
              <span>Pivot</span>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Visualizer;
