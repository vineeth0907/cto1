"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { Shield, Zap, Lock, AlertTriangle } from "lucide-react";

type Mode = "scan" | "hack";

type ScanStep = {
  text: string;
  progress: number;
};

const scanSteps: ScanStep[] = [
  { text: "Analyzing endpoints…", progress: 15 },
  { text: "Checking authentication…", progress: 25 },
  { text: "Scanning configurations…", progress: 35 },
  { text: "Detecting exposed services…", progress: 45 },
];

const hackSteps: ScanStep[] = [
  { text: "Mapping public entry points…", progress: 15 },
  { text: "Enumerating exposed APIs…", progress: 25 },
  { text: "Simulating account abuse…", progress: 35 },
  { text: "Testing business logic misuse…", progress: 45 },
];

export default function Home() {
  const [mode, setMode] = useState<Mode>("scan");
  const [url, setUrl] = useState("");
  const [scanning, setScanning] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [progress, setProgress] = useState(0);
  const [scanComplete, setScanComplete] = useState(false);
  const [showReport, setShowReport] = useState(false);

  const steps = mode === "scan" ? scanSteps : hackSteps;

  useEffect(() => {
    if (scanning && currentStep < steps.length) {
      const timer = setTimeout(() => {
        setProgress(steps[currentStep].progress);
        
        if (currentStep < steps.length - 1) {
          setTimeout(() => {
            setCurrentStep(currentStep + 1);
          }, 800);
        } else {
          setTimeout(() => {
            setScanComplete(true);
            setScanning(false);
            setShowReport(true);
          }, 1000);
        }
      }, 1000);

      return () => clearTimeout(timer);
    }
  }, [scanning, currentStep, steps]);

  const handleStartScan = () => {
    if (url) {
      setScanning(true);
      setCurrentStep(0);
      setProgress(0);
      setScanComplete(false);
      setShowReport(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-16 max-w-5xl">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold tracking-tight mb-4 bg-gradient-to-br from-zinc-200 via-zinc-100 to-zinc-400 bg-clip-text text-transparent">
            See what&apos;s broken — and what attackers can do with it.
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-12">
            Scan your website for security issues or simulate a real attacker to understand how your app could be abused.
          </p>

          <div className="flex gap-4 justify-center">
            <Button size="lg" onClick={() => setMode("scan")}>
              <Shield className="mr-2 h-5 w-5" />
              Scan My Site
            </Button>
            <Button size="lg" variant="outline" onClick={() => setMode("hack")}>
              <Zap className="mr-2 h-5 w-5" />
              Hack My Site (Advanced)
            </Button>
          </div>
        </div>

        {/* Mode Selection Cards */}
        <div className="grid md:grid-cols-2 gap-4 mb-12">
          <Card
            className={`cursor-pointer transition-all border-2 ${
              mode === "scan" 
                ? "border-primary bg-card/50" 
                : "border-border hover:border-primary/50"
            }`}
            onClick={() => setMode("scan")}
          >
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5" />
                Scan My Site
              </CardTitle>
              <CardDescription>
                Find exposed APIs, missing authentication, secrets, and misconfigurations.
              </CardDescription>
            </CardHeader>
          </Card>

          <Card
            className={`cursor-pointer transition-all border-2 ${
              mode === "hack" 
                ? "border-primary bg-card/50" 
                : "border-border hover:border-primary/50"
            }`}
            onClick={() => setMode("hack")}
          >
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Zap className="h-5 w-5" />
                Hack My Site
              </CardTitle>
              <CardDescription>
                Simulate how a real attacker could abuse your site using public access.
              </CardDescription>
            </CardHeader>
          </Card>
        </div>

        {/* Input Section */}
        <Card className="mb-12">
          <CardContent className="pt-6">
            <div className="flex gap-4 mb-4">
              <Input
                type="url"
                placeholder="https://example.com"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                className="flex-1 h-12 text-lg"
              />
              <Button 
                size="lg" 
                onClick={handleStartScan}
                disabled={!url || scanning}
                className="px-8"
              >
                {mode === "scan" ? "Start Scan" : "Simulate Attack"}
              </Button>
            </div>
            <p className="text-sm text-muted-foreground text-center">
              Free scan • No credit card • Only test websites you own or have permission to test
            </p>
          </CardContent>
        </Card>

        {/* Scanning Animation */}
        {scanning && (
          <Card className="mb-12 border-primary/50">
            <CardContent className="pt-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium">{steps[currentStep].text}</span>
                  <span className="text-sm text-muted-foreground">{progress}%</span>
                </div>
                <Progress value={progress} className="h-2" />
              </div>
            </CardContent>
          </Card>
        )}

        {/* Scan Complete Message */}
        {scanComplete && (
          <Alert className="mb-12 border-yellow-500/50 bg-yellow-500/10">
            <AlertTriangle className="h-4 w-4 text-yellow-500" />
            <AlertDescription className="text-yellow-500">
              Scan paused — free limit reached
            </AlertDescription>
          </Alert>
        )}

        {/* Free Report View (Partial) */}
        {showReport && (
          <div className="space-y-8">
            <Card className="border-destructive/50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertTriangle className="h-6 w-6 text-destructive" />
                  ⚠️ Partial Security Report
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {mode === "scan" ? (
                  <>
                    <div>
                      <p className="text-lg font-semibold mb-4">
                        7 potential issues detected
                      </p>
                      <Card className="bg-muted/30">
                        <CardContent className="pt-6">
                          <div className="flex items-start gap-3">
                            <Badge variant="destructive">High</Badge>
                            <div>
                              <p className="font-medium mb-2">Public API endpoint found without authentication</p>
                              <p className="text-sm text-muted-foreground">
                                An API endpoint at /api/users is publicly accessible without requiring authentication.
                              </p>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </div>

                    <Separator />

                    <div className="space-y-3">
                      <p className="text-sm font-medium flex items-center gap-2">
                        <Lock className="h-4 w-4" />
                        Additional findings locked
                      </p>
                      {[1, 2, 3, 4, 5, 6].map((i) => (
                        <div key={i} className="relative">
                          <div className="filter blur-sm pointer-events-none select-none">
                            <Card className="bg-muted/30">
                              <CardContent className="pt-4 pb-4">
                                <div className="flex items-start gap-3">
                                  <Badge variant="outline">
                                    {i % 3 === 0 ? "Medium" : i % 2 === 0 ? "High" : "Low"}
                                  </Badge>
                                  <div>
                                    <p className="font-medium mb-1">Security issue detected</p>
                                    <p className="text-sm text-muted-foreground">
                                      Additional details about this vulnerability...
                                    </p>
                                  </div>
                                </div>
                              </CardContent>
                            </Card>
                          </div>
                          <div className="absolute inset-0 flex items-center justify-center">
                            <Lock className="h-6 w-6 text-muted-foreground" />
                          </div>
                        </div>
                      ))}
                    </div>
                  </>
                ) : (
                  <>
                    <div>
                      <p className="text-lg font-semibold mb-4">
                        4 attacker paths identified
                      </p>
                      <Card className="bg-muted/30">
                        <CardContent className="pt-6">
                          <div className="flex items-start gap-3">
                            <Badge variant="destructive">Critical</Badge>
                            <div className="space-y-3">
                              <p className="font-medium">
                                An attacker could access sensitive data without logging in
                              </p>
                              <div className="text-sm text-muted-foreground space-y-2">
                                <p>
                                  <strong>What they can do:</strong> Anyone on the internet could view user data, including emails and personal information.
                                </p>
                                <p>
                                  <strong>How they would do it:</strong> By directly accessing the unprotected API endpoint using a simple web request.
                                </p>
                                <p>
                                  <strong>Business impact:</strong> This could lead to data leaks, privacy violations, and loss of customer trust.
                                </p>
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </div>

                    <Separator />

                    <div className="space-y-3">
                      <p className="text-sm font-medium flex items-center gap-2">
                        <Lock className="h-4 w-4" />
                        Additional attack paths locked
                      </p>
                      {[1, 2, 3].map((i) => (
                        <div key={i} className="relative">
                          <div className="filter blur-sm pointer-events-none select-none">
                            <Card className="bg-muted/30">
                              <CardContent className="pt-4 pb-4">
                                <div className="flex items-start gap-3">
                                  <Badge variant="outline">
                                    {i % 2 === 0 ? "High" : "Critical"}
                                  </Badge>
                                  <div className="space-y-2">
                                    <p className="font-medium">Attacker path detected</p>
                                    <p className="text-sm text-muted-foreground">
                                      Details about what an attacker could do and how to prevent it...
                                    </p>
                                  </div>
                                </div>
                              </CardContent>
                            </Card>
                          </div>
                          <div className="absolute inset-0 flex items-center justify-center">
                            <Lock className="h-6 w-6 text-muted-foreground" />
                          </div>
                        </div>
                      ))}
                    </div>
                  </>
                )}

                <div className="pt-4">
                  <Button size="lg" className="w-full">
                    Upgrade to reveal full report and fixes
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Full Report Preview (Locked) */}
            <Card className="border-muted">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Lock className="h-5 w-5" />
                  Full Report Preview
                </CardTitle>
                <CardDescription>
                  Unlock the complete analysis with detailed fixes
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="relative">
                  <div className="filter blur-md pointer-events-none select-none space-y-4">
                    {mode === "scan" ? (
                      <>
                        <div>
                          <h4 className="font-semibold mb-2">Exact Endpoints</h4>
                          <div className="space-y-2">
                            <Skeleton className="h-4 w-full" />
                            <Skeleton className="h-4 w-3/4" />
                          </div>
                        </div>
                        <div>
                          <h4 className="font-semibold mb-2">File Locations</h4>
                          <div className="space-y-2">
                            <Skeleton className="h-4 w-full" />
                            <Skeleton className="h-4 w-2/3" />
                          </div>
                        </div>
                        <div>
                          <h4 className="font-semibold mb-2">Fix Instructions</h4>
                          <div className="space-y-2">
                            <Skeleton className="h-4 w-full" />
                            <Skeleton className="h-4 w-full" />
                            <Skeleton className="h-4 w-5/6" />
                          </div>
                        </div>
                        <div>
                          <h4 className="font-semibold mb-2">Severity Levels</h4>
                          <div className="flex gap-2">
                            <Skeleton className="h-6 w-20" />
                            <Skeleton className="h-6 w-20" />
                            <Skeleton className="h-6 w-20" />
                          </div>
                        </div>
                      </>
                    ) : (
                      <>
                        <div>
                          <h4 className="font-semibold mb-2">Full Attacker Paths</h4>
                          <div className="space-y-2">
                            <Skeleton className="h-4 w-full" />
                            <Skeleton className="h-4 w-full" />
                            <Skeleton className="h-4 w-3/4" />
                          </div>
                        </div>
                        <div>
                          <h4 className="font-semibold mb-2">Step-by-Step Explanation</h4>
                          <div className="space-y-2">
                            <Skeleton className="h-4 w-full" />
                            <Skeleton className="h-4 w-5/6" />
                            <Skeleton className="h-4 w-4/5" />
                          </div>
                        </div>
                        <div>
                          <h4 className="font-semibold mb-2">Business Impact</h4>
                          <div className="space-y-2">
                            <Skeleton className="h-4 w-full" />
                            <Skeleton className="h-4 w-2/3" />
                          </div>
                        </div>
                        <div>
                          <h4 className="font-semibold mb-2">How to Prevent Abuse</h4>
                          <div className="space-y-2">
                            <Skeleton className="h-4 w-full" />
                            <Skeleton className="h-4 w-full" />
                            <Skeleton className="h-4 w-3/4" />
                          </div>
                        </div>
                      </>
                    )}
                  </div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center space-y-3">
                      <Lock className="h-12 w-12 mx-auto text-muted-foreground" />
                      <p className="text-lg font-semibold">Unlock Full Details</p>
                      <Button>Upgrade Now</Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Ethical & Legal Safety Disclaimer */}
            <Alert>
              <Shield className="h-4 w-4" />
              <AlertDescription>
                This is an ethical simulation. Only test websites you own or have permission to test.
              </AlertDescription>
            </Alert>
          </div>
        )}
      </div>
    </div>
  );
}
