import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight, Zap, Code2, Brain, User, Search, GitBranch, MessageSquare, BookOpen, TrendingUp } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";

const Index = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    checkUser();

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_, session) => {
      setUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, []);

  const checkUser = async () => {
    const { data: { session } } = await supabase.auth.getSession();
    setUser(session?.user ?? null);
  };

  const sortingAlgorithms = [
    {
      id: "bubble-sort",
      title: "Bubble Sort",
      description: "Simple comparison-based sorting",
      complexity: "O(n²)",
      icon: Code2,
    },
    {
      id: "quick-sort",
      title: "Quick Sort",
      description: "Efficient divide-and-conquer sorting",
      complexity: "O(n log n)",
      icon: Zap,
    },
    {
      id: "merge-sort",
      title: "Merge Sort",
      description: "Stable divide-and-conquer algorithm",
      complexity: "O(n log n)",
      icon: Brain,
    },
  ];

  const features = [
    {
      title: "Algorithm Visualizations",
      description: "Interactive sorting and searching algorithm animations",
      icon: Zap,
      link: "/visualizer",
    },
    {
      title: "Practice Problems",
      description: "Solve coding challenges to master DSA concepts",
      icon: BookOpen,
      link: "/practice",
    },
    {
      title: "AI Tutor",
      description: "Get personalized help from AI-powered assistant",
      icon: MessageSquare,
      link: "/ai-tutor",
    },
    {
      title: "Progress Tracking",
      description: "Monitor your learning journey with detailed stats",
      icon: TrendingUp,
      link: "/dashboard",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-card">
      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 text-center">
        <div className="animate-fade-in">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Algorithm Visualizer Pro
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto">
            Master Data Structures & Algorithms through interactive visualizations, AI-powered tutoring, and hands-on practice
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            {user ? (
              <>
                <Button
                  size="lg"
                  onClick={() => navigate("/dashboard")}
                  className="group bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg hover:shadow-primary/50 transition-all"
                >
                  <User className="mr-2 h-5 w-5" />
                  Dashboard
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  onClick={() => navigate("/visualizer")}
                  className="group"
                >
                  Start Learning
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </>
            ) : (
              <>
                <Button
                  size="lg"
                  onClick={() => navigate("/auth")}
                  className="group bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg hover:shadow-primary/50 transition-all"
                >
                  Get Started Free
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  onClick={() => navigate("/visualizer")}
                  className="group"
                >
                  Try Demo
                </Button>
              </>
            )}
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="container mx-auto px-4 py-12">
        <h2 className="text-3xl font-bold text-center mb-12">
          <span className="text-accent">Industry-Level</span> Learning Platform
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto mb-16">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card
                key={index}
                className="group hover:border-primary/50 transition-all cursor-pointer hover:shadow-lg hover:shadow-primary/20 animate-slide-up bg-card/50 backdrop-blur"
                style={{ animationDelay: `${index * 100}ms` }}
                onClick={() => navigate(feature.link)}
              >
                <CardHeader>
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="text-lg group-hover:text-primary transition-colors">
                    {feature.title}
                  </CardTitle>
                  <CardDescription>{feature.description}</CardDescription>
                </CardHeader>
              </Card>
            );
          })}
        </div>
      </section>

      {/* Algorithm Categories */}
      <section className="container mx-auto px-4 py-12">
        <h2 className="text-3xl font-bold text-center mb-4">
          Comprehensive <span className="text-accent">Algorithm Library</span>
        </h2>
        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          Explore visualizations across multiple categories including sorting, searching, graph algorithms, and more
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto mb-12">
          <Card
            className="group hover:border-primary/50 transition-all cursor-pointer bg-card/50 backdrop-blur"
            onClick={() => navigate("/visualizer?algo=bubble-sort")}
          >
            <CardHeader>
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <Code2 className="h-6 w-6 text-primary" />
              </div>
              <CardTitle>Sorting Algorithms</CardTitle>
              <CardDescription>Bubble, Quick, Merge Sort and more</CardDescription>
            </CardHeader>
          </Card>

          <Card
            className="group hover:border-primary/50 transition-all cursor-pointer bg-card/50 backdrop-blur"
            onClick={() => navigate("/search-visualizer")}
          >
            <CardHeader>
              <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center mb-4">
                <Search className="h-6 w-6 text-accent" />
              </div>
              <CardTitle>Searching Algorithms</CardTitle>
              <CardDescription>Linear, Binary, Jump Search</CardDescription>
            </CardHeader>
          </Card>

          <Card className="group hover:border-primary/50 transition-all cursor-pointer bg-card/50 backdrop-blur opacity-60">
            <CardHeader>
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <GitBranch className="h-6 w-6 text-primary" />
              </div>
              <CardTitle>Graph Algorithms</CardTitle>
              <CardDescription>Coming soon: BFS, DFS, Dijkstra</CardDescription>
            </CardHeader>
          </Card>
        </div>
      </section>

      {/* Sorting Algorithms Grid */}
      <section className="container mx-auto px-4 py-12">
        <h2 className="text-3xl font-bold text-center mb-12">
          Popular <span className="text-accent">Sorting Algorithms</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {sortingAlgorithms.map((algo, index) => {
            const Icon = algo.icon;
            return (
              <Card
                key={algo.id}
                className="group hover:border-primary/50 transition-all cursor-pointer hover:shadow-lg hover:shadow-primary/20 animate-slide-up bg-card/50 backdrop-blur"
                style={{ animationDelay: `${index * 100}ms` }}
                onClick={() => navigate(`/visualizer?algo=${algo.id}`)}
              >
                <CardHeader>
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="text-xl group-hover:text-primary transition-colors">
                    {algo.title}
                  </CardTitle>
                  <CardDescription>{algo.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Time Complexity</span>
                    <code className="px-3 py-1 bg-secondary rounded-md text-accent font-mono text-sm">
                      {algo.complexity}
                    </code>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>
    </div>
  );
};

export default Index;
