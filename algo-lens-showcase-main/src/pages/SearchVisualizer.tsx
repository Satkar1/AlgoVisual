import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Play, RotateCcw, Home, Shuffle, Search } from "lucide-react";
import { linearSearch, binarySearch, jumpSearch } from "@/utils/searchingAlgorithms";
import { toast } from "sonner";

const SearchVisualizer = () => {
  const navigate = useNavigate();
  const [array, setArray] = useState<number[]>([]);
  const [target, setTarget] = useState(42);
  const [comparing, setComparing] = useState<number[]>([]);
  const [found, setFound] = useState<number | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState([50]);
  const [algorithm, setAlgorithm] = useState("binary-search");
  const [arraySize, setArraySize] = useState(20);

  useEffect(() => {
    generateArray();
  }, [arraySize]);

  const generateArray = () => {
    // Generate sorted array for searching algorithms
    const newArray = Array.from({ length: arraySize }, (_, i) => i * 5 + Math.floor(Math.random() * 5));
    newArray.sort((a, b) => a - b);
    setArray(newArray);
    setComparing([]);
    setFound(null);
    setIsPlaying(false);
    
    // Set target to a random value in the array
    const randomIndex = Math.floor(Math.random() * newArray.length);
    setTarget(newArray[randomIndex]);
  };

  const sleep = (ms: number): Promise<void> => new Promise((resolve) => setTimeout(resolve, ms));

  const handleSearch = async () => {
    if (isPlaying) return;
    setIsPlaying(true);
    setComparing([]);
    setFound(null);

    const animations = {
      setComparing,
      setFound,
      setArray,
    };

    const speedMs = 1000 - speed[0] * 10;

    try {
      let result = -1;
      switch (algorithm) {
        case "linear-search":
          result = await linearSearch([...array], target, animations, speedMs, sleep);
          break;
        case "binary-search":
          result = await binarySearch([...array], target, animations, speedMs, sleep);
          break;
        case "jump-search":
          result = await jumpSearch([...array], target, animations, speedMs, sleep);
          break;
      }
      
      if (result !== -1) {
        toast.success(`Found ${target} at index ${result}!`);
      } else {
        toast.error(`${target} not found in the array`);
      }
    } catch (error) {
      console.error(error);
    }

    setIsPlaying(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-card p-4 md:p-8">
      <div className="container mx-auto max-w-7xl space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <Button variant="ghost" onClick={() => navigate("/")} className="gap-2">
            <Home className="h-4 w-4" />
            Home
          </Button>
          <h1 className="text-2xl md:text-4xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent flex items-center gap-3">
            <Search className="h-8 w-8 text-primary" />
            Search Algorithms
          </h1>
          <div className="w-20" />
        </div>

        {/* Controls */}
        <Card className="p-4 md:p-6 bg-card/50 backdrop-blur border-primary/20">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4 md:gap-6">
            <div className="space-y-2">
              <Label>Algorithm</Label>
              <Select value={algorithm} onValueChange={setAlgorithm}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="linear-search">Linear Search</SelectItem>
                  <SelectItem value="binary-search">Binary Search</SelectItem>
                  <SelectItem value="jump-search">Jump Search</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Array Size: {arraySize}</Label>
              <Slider
                value={[arraySize]}
                onValueChange={(val) => setArraySize(val[0])}
                min={10}
                max={50}
                step={5}
                disabled={isPlaying}
              />
            </div>

            <div className="space-y-2">
              <Label>Target Value</Label>
              <Input
                type="number"
                value={target}
                onChange={(e) => setTarget(Number(e.target.value))}
                disabled={isPlaying}
              />
            </div>

            <div className="space-y-2">
              <Label>Speed: {speed[0]}%</Label>
              <Slider value={speed} onValueChange={setSpeed} min={1} max={100} step={1} />
            </div>

            <div className="flex gap-2">
              <Button
                onClick={handleSearch}
                disabled={isPlaying}
                className="flex-1 bg-primary hover:bg-primary/90"
              >
                <Play className="h-4 w-4 mr-2" />
                Search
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
            {array.map((value, index) => {
              let barColor = "hsl(var(--primary))";
              
              if (found === index) {
                barColor = "hsl(142 71% 45%)"; // green for found
              } else if (comparing.includes(index)) {
                barColor = "hsl(38 92% 50%)"; // orange for comparing
              }

              return (
                <div key={index} className="flex flex-col items-center gap-1 flex-1">
                  <div className="text-xs font-mono">{value}</div>
                  <div
                    className="w-full transition-all duration-200 rounded-t flex items-center justify-center"
                    style={{
                      height: `${(value / Math.max(...array)) * 100}%`,
                      backgroundColor: barColor,
                      boxShadow:
                        comparing.includes(index) || found === index
                          ? "0 0 20px currentColor"
                          : "none",
                    }}
                  />
                </div>
              );
            })}
          </div>
        </Card>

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
              <div className="w-4 h-4 rounded" style={{ backgroundColor: "hsl(142 71% 45%)" }} />
              <span>Found</span>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default SearchVisualizer;
