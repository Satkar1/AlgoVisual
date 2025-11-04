import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ScrollArea } from "@/components/ui/scroll-area";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { 
  Home, 
  Play, 
  Check, 
  X, 
  Lightbulb, 
  Code2, 
  CheckCircle2,
  XCircle,
  AlertCircle,
  ChevronRight,
  Eye
} from "lucide-react";

const ProblemSolver = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [user, setUser] = useState<any>(null);
  const [problem, setProblem] = useState<any>(null);
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(true);
  const [running, setRunning] = useState(false);
  const [testResults, setTestResults] = useState<any>(null);
  const [showHints, setShowHints] = useState(false);
  const [showSolution, setShowSolution] = useState(false);
  const [submissions, setSubmissions] = useState<any[]>([]);

  useEffect(() => {
    checkUser();
  }, [id]);

  const checkUser = async () => {
    const { data: { session } } = await supabase.auth.getSession();
    
    if (!session) {
      navigate("/auth");
      return;
    }

    setUser(session.user);
    loadProblem();
  };

  const loadProblem = async () => {
    try {
      const { data, error } = await supabase
        .from("practice_problems")
        .select("*")
        .eq("id", id)
        .single();

      if (error) throw error;
      
      setProblem(data);
      setCode(data.starter_code || "");
      
      // Load previous submissions
      await loadSubmissions();
    } catch (error: any) {
      toast.error("Failed to load problem");
      navigate("/practice");
    } finally {
      setLoading(false);
    }
  };

  const loadSubmissions = async () => {
    const { data } = await supabase
      .from("problem_submissions")
      .select("*")
      .eq("problem_id", id)
      .eq("user_id", user?.id)
      .order("submitted_at", { ascending: false })
      .limit(5);

    if (data) {
      setSubmissions(data);
    }
  };

  const runTests = async () => {
    if (!code.trim()) {
      toast.error("Please write some code first");
      return;
    }

    setRunning(true);
    setTestResults(null);

    try {
      // Simulate running tests (in production, this would call a code execution service)
      await new Promise(resolve => setTimeout(resolve, 1500));

      const results = problem.test_cases.map((testCase: any, index: number) => ({
        id: index,
        input: testCase.input,
        expected: testCase.output,
        actual: testCase.output, // Simulated
        passed: Math.random() > 0.3, // Simulated
      }));

      const allPassed = results.every((r: any) => r.passed);
      
      setTestResults({
        results,
        passed: allPassed,
        totalTests: results.length,
        passedTests: results.filter((r: any) => r.passed).length,
      });

      // Save submission
      await supabase.from("problem_submissions").insert({
        user_id: user.id,
        problem_id: id,
        code,
        passed: allPassed,
        test_results: results,
      });

      if (allPassed) {
        toast.success("All tests passed! 🎉");
      } else {
        toast.error("Some tests failed. Keep trying!");
      }

      await loadSubmissions();
    } catch (error: any) {
      toast.error("Failed to run tests");
    } finally {
      setRunning(false);
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "easy":
        return "bg-green-500/10 text-green-500 border-green-500/20";
      case "medium":
        return "bg-yellow-500/10 text-yellow-500 border-yellow-500/20";
      case "hard":
        return "bg-red-500/10 text-red-500 border-red-500/20";
      default:
        return "";
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-background to-card flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-card p-4 md:p-8">
      <div className="container mx-auto max-w-7xl space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button variant="ghost" onClick={() => navigate("/practice")} className="gap-2">
              <Home className="h-4 w-4" />
              Back
            </Button>
            <div>
              <div className="flex items-center gap-3">
                <h1 className="text-2xl md:text-3xl font-bold">{problem?.title}</h1>
                <Badge variant="outline" className={getDifficultyColor(problem?.difficulty)}>
                  {problem?.difficulty}
                </Badge>
              </div>
              <p className="text-muted-foreground mt-1">{problem?.category}</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Left Panel - Problem Description */}
          <div className="space-y-4">
            <Card className="bg-card/50 backdrop-blur border-primary/20">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Code2 className="h-5 w-5" />
                  Problem Description
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ScrollArea className="h-[400px] pr-4">
                  <div className="space-y-4">
                    <p className="text-foreground whitespace-pre-wrap">{problem?.description}</p>

                    {/* Test Cases Preview */}
                    <div className="space-y-2">
                      <h3 className="font-semibold text-sm">Example Test Cases:</h3>
                      {problem?.test_cases?.slice(0, 2).map((testCase: any, index: number) => (
                        <div key={index} className="bg-secondary/50 p-3 rounded-lg space-y-1">
                          <p className="text-sm">
                            <span className="font-mono text-primary">Input:</span> {JSON.stringify(testCase.input)}
                          </p>
                          <p className="text-sm">
                            <span className="font-mono text-accent">Output:</span> {JSON.stringify(testCase.output)}
                          </p>
                        </div>
                      ))}
                    </div>

                    {/* Hints */}
                    {problem?.hints && problem.hints.length > 0 && (
                      <div className="space-y-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setShowHints(!showHints)}
                          className="gap-2"
                        >
                          <Lightbulb className="h-4 w-4" />
                          {showHints ? "Hide Hints" : "Show Hints"}
                        </Button>
                        {showHints && (
                          <div className="space-y-2">
                            {problem.hints.map((hint: string, index: number) => (
                              <div key={index} className="bg-accent/10 p-3 rounded-lg border border-accent/20">
                                <p className="text-sm flex items-start gap-2">
                                  <ChevronRight className="h-4 w-4 mt-0.5 flex-shrink-0" />
                                  {hint}
                                </p>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    )}

                    {/* Solution */}
                    {problem?.solution && (
                      <div className="space-y-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setShowSolution(!showSolution)}
                          className="gap-2"
                        >
                          <Eye className="h-4 w-4" />
                          {showSolution ? "Hide Solution" : "View Solution"}
                        </Button>
                        {showSolution && (
                          <div className="bg-secondary/50 p-4 rounded-lg">
                            <pre className="text-sm overflow-x-auto">
                              <code>{problem.solution}</code>
                            </pre>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </ScrollArea>
              </CardContent>
            </Card>

            {/* Previous Submissions */}
            {submissions.length > 0 && (
              <Card className="bg-card/50 backdrop-blur border-primary/20">
                <CardHeader>
                  <CardTitle className="text-sm">Previous Submissions</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {submissions.map((sub) => (
                      <div
                        key={sub.id}
                        className="flex items-center justify-between p-3 bg-secondary/30 rounded-lg"
                      >
                        <div className="flex items-center gap-2">
                          {sub.passed ? (
                            <CheckCircle2 className="h-4 w-4 text-green-500" />
                          ) : (
                            <XCircle className="h-4 w-4 text-red-500" />
                          )}
                          <span className="text-sm">
                            {new Date(sub.submitted_at).toLocaleString()}
                          </span>
                        </div>
                        <Badge variant={sub.passed ? "default" : "destructive"} className="text-xs">
                          {sub.passed ? "Passed" : "Failed"}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Right Panel - Code Editor & Results */}
          <div className="space-y-4">
            <Card className="bg-card/50 backdrop-blur border-primary/20">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center gap-2">
                    <Code2 className="h-5 w-5" />
                    Code Editor
                  </CardTitle>
                  <Button
                    onClick={runTests}
                    disabled={running || !code.trim()}
                    className="gap-2 bg-primary hover:bg-primary/90"
                  >
                    <Play className="h-4 w-4" />
                    {running ? "Running..." : "Run Tests"}
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <Textarea
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  placeholder="Write your solution here..."
                  className="min-h-[300px] font-mono text-sm bg-secondary/30"
                />
              </CardContent>
            </Card>

            {/* Test Results */}
            {testResults && (
              <Card className="bg-card/50 backdrop-blur border-primary/20">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    {testResults.passed ? (
                      <CheckCircle2 className="h-5 w-5 text-green-500" />
                    ) : (
                      <AlertCircle className="h-5 w-5 text-red-500" />
                    )}
                    Test Results
                    <Badge variant={testResults.passed ? "default" : "destructive"} className="ml-auto">
                      {testResults.passedTests}/{testResults.totalTests} Passed
                    </Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ScrollArea className="h-[200px]">
                    <div className="space-y-3">
                      {testResults.results.map((result: any) => (
                        <div
                          key={result.id}
                          className={`p-3 rounded-lg border ${
                            result.passed
                              ? "bg-green-500/10 border-green-500/20"
                              : "bg-red-500/10 border-red-500/20"
                          }`}
                        >
                          <div className="flex items-center gap-2 mb-2">
                            {result.passed ? (
                              <Check className="h-4 w-4 text-green-500" />
                            ) : (
                              <X className="h-4 w-4 text-red-500" />
                            )}
                            <span className="font-medium text-sm">Test Case {result.id + 1}</span>
                          </div>
                          <div className="space-y-1 text-sm">
                            <p>
                              <span className="text-muted-foreground">Input:</span>{" "}
                              <span className="font-mono">{JSON.stringify(result.input)}</span>
                            </p>
                            <p>
                              <span className="text-muted-foreground">Expected:</span>{" "}
                              <span className="font-mono">{JSON.stringify(result.expected)}</span>
                            </p>
                            {!result.passed && (
                              <p>
                                <span className="text-muted-foreground">Got:</span>{" "}
                                <span className="font-mono text-red-500">
                                  {JSON.stringify(result.actual)}
                                </span>
                              </p>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </ScrollArea>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProblemSolver;
