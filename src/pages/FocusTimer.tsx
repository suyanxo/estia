import { useState, useEffect, useCallback } from "react";
import { createPortal } from "react-dom";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Play, Pause, Square, Music, Volume2, Settings, ChevronDown, ChevronUp, Maximize2, Image, Minimize2 } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
const backgrounds = [{
  id: "default",
  name: "Default",
}, {
  id: "forest",
  name: "Forest",
  gradient: "bg-emerald-100"
}, {
  id: "ocean",
  name: "Ocean",
  gradient: "bg-blue-100"
}, {
  id: "sunset",
  name: "Sunset",
  gradient: "bg-orange-100"
}, {
  id: "night",
  name: "Night Sky",
  gradient: "bg-indigo-100"
}, {
  id: "aurora",
  name: "Aurora",
  gradient: "bg-teal-100"
}];
const FocusTimer = () => {
  const [sessionName, setSessionName] = useState("");
  const [isRunning, setIsRunning] = useState(false);
  const [duration, setDuration] = useState(25);
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [selectedBackground, setSelectedBackground] = useState("default");
  const [activeSound, setActiveSound] = useState<string | null>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [sessionMode, setSessionMode] = useState<'focus' | 'short-break' | 'long-break'>('focus');
  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const totalSeconds = duration * 60;
  const progress = (totalSeconds - timeLeft) / totalSeconds * 100;
  const earnedXP = Math.floor((totalSeconds - timeLeft) / 60 * (Math.random() * (3 - 2) + 2));
  const currentBg = backgrounds.find(b => b.id === selectedBackground) || backgrounds[0];
  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (isRunning && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft(prev => prev - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      setIsRunning(false);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isRunning, timeLeft]);
  const handleDurationChange = (value: string) => {
    const newDuration = parseInt(value);
    setDuration(newDuration);
    if (!isRunning) {
      setTimeLeft(newDuration * 60);
    }
  };
  const handleStop = () => {
    setIsRunning(false);
    setTimeLeft(duration * 60);
  };
  const toggleSound = (sound: string) => {
    setActiveSound(activeSound === sound ? null : sound);
  };
  const switchSessionMode = (mode: 'focus' | 'short-break' | 'long-break') => {
    setSessionMode(mode);
    setIsRunning(false);
    const newDuration = mode === 'focus' ? 25 : mode === 'short-break' ? 5 : 10;
    setDuration(newDuration);
    setTimeLeft(newDuration * 60);
  };

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen();
      setIsFullscreen(true);
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, []);

  // Fullscreen mode - only timer, start and reset button (rendered via Portal outside Layout)
  if (isFullscreen) {
    return createPortal(
      <div className={`fixed inset-0 z-[9999] ${currentBg.gradient} transition-all duration-700 flex flex-col items-center justify-center`}>
        {/* Large Timer Circle */}
        <div className="relative mb-12">
          <svg className="transform -rotate-90 w-80 h-80 md:w-96 md:h-96">
            <circle cx="50%" cy="50%" r="45%" stroke="currentColor" strokeWidth="6" fill="none" className="text-muted/30" />
            <circle cx="50%" cy="50%" r="45%" stroke="url(#timerGradient)" strokeWidth="8" fill="none" strokeDasharray={`${progress * 2.83} 283`} strokeLinecap="round" className="transition-all duration-1000" />
            <defs>
              <linearGradient id="timerGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="hsl(243 75% 59%)" />
                <stop offset="100%" stopColor="hsl(250 85% 70%)" />
              </linearGradient>
            </defs>
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <div className="text-7xl md:text-9xl font-bold tabular-nums tracking-tight">
                {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
              </div>
            </div>
          </div>
        </div>

        {/* Timer Controls */}
        <div className="flex items-center justify-center gap-6">
          <Button size="lg" className="h-20 px-14 text-xl bg-[#e0ebff] text-black transition-all rounded-3xl shadow-md hover:bg-[#e0ebff]" onClick={() => setIsRunning(!isRunning)}>
            {isRunning ? <>
                <Pause className="mr-3 h-8 w-8" />
                Pause
              </> : <>
                <Play className="mr-3 h-8 w-8" />
                Start
              </>}
          </Button>
          <Button size="lg" variant="outline" className="h-20 px-10 text-xl border-primary/30 hover:bg-primary/10 rounded-3xl shadow-md" onClick={handleStop}>
            <Square className="mr-3 h-6 w-6" />
            Reset
          </Button>
        </div>

        {/* Exit Fullscreen Button */}
        <Button
          variant="ghost"
          size="sm"
          onClick={toggleFullscreen}
          className="absolute bottom-8 right-8 opacity-50 hover:opacity-100"
        >
          <Minimize2 className="h-5 w-5" />
        </Button>
      </div>,
      document.body
    );
  }
  return <div className={`min-h-screen ${currentBg.gradient} transition-all duration-700`}>
      <div className="max-w-4xl mx-auto flex flex-col items-center justify-center min-h-[calc(100vh-4rem)] pb-20 md:pb-8">
        
        {/* Background Selector - Top Right */}
        <div className="absolute top-20 right-4 md:right-8 z-10 flex items-center gap-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={toggleFullscreen}
            className="opacity-70 hover:opacity-100"
          >
            <Maximize2 className="h-4 w-4" />
          </Button>
          <Select value={selectedBackground} onValueChange={setSelectedBackground}>
            <SelectTrigger className="w-40 bg-card/80 backdrop-blur-sm border-primary/20">
              <Image className="h-4 w-4 mr-2" />
              <SelectValue placeholder="Background" />
            </SelectTrigger>
            <SelectContent className="bg-card border-primary/20">
              {backgrounds.map(bg => <SelectItem key={bg.id} value={bg.id}>
                  {bg.name}
                </SelectItem>)}
            </SelectContent>
          </Select>
        </div>

        {/* Main Timer - Primary Focus */}
        <div className="flex-1 flex flex-col items-center justify-center w-full max-w-lg">
          {/* Session Name Display */}
          {sessionName && <div className="mb-6 text-center">
              <p className="text-lg font-medium text-muted-foreground">{sessionName}</p>
            </div>}

        {/* Focus Mode Indicator */}
          <div className="mb-6 flex items-center justify-center gap-2">
            <Button
              size="default"
              variant={sessionMode === 'focus' ? 'default' : 'ghost'}
              className={`rounded-full px-6 h-10 w-28 ${sessionMode === 'focus' ? 'bg-black text-white hover:bg-black hover:text-white' : 'bg-transparent text-black border border-[#e0ebff] hover:bg-transparent hover:text-black'}`}
              onClick={() => switchSessionMode('focus')}
            >
              pomodoro
            </Button>
            <Button
              size="default"
              variant={sessionMode === 'short-break' ? 'default' : 'ghost'}
              className={`rounded-full px-6 h-10 w-28 ${sessionMode === 'short-break' ? 'bg-black text-white hover:bg-black hover:text-white' : 'bg-transparent text-black border border-[#e0ebff] hover:bg-transparent hover:text-black'}`}
              onClick={() => switchSessionMode('short-break')}
            >
              short break
            </Button>
            <Button
              size="default"
              variant={sessionMode === 'long-break' ? 'default' : 'ghost'}
              className={`rounded-full px-6 h-10 w-28 ${sessionMode === 'long-break' ? 'bg-black text-white hover:bg-black hover:text-white' : 'bg-transparent text-black border border-[#e0ebff] hover:bg-transparent hover:text-black'}`}
              onClick={() => switchSessionMode('long-break')}
            >
              long break
            </Button>
          </div>

        {/* Large Timer Circle */}
        <div className="relative mb-6">
            <svg className="transform -rotate-90 w-72 h-72 md:w-80 md:h-80">
              <circle cx="50%" cy="50%" r="45%" stroke="currentColor" strokeWidth="6" fill="none" className="text-muted/30" />
              <circle cx="50%" cy="50%" r="45%" stroke="url(#timerGradient)" strokeWidth="8" fill="none" strokeDasharray={`${progress * 2.83} 283`} strokeLinecap="round" className="transition-all duration-1000" />
              <defs>
                <linearGradient id="timerGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="hsl(243 75% 59%)" />
                  <stop offset="100%" stopColor="hsl(250 85% 70%)" />
                </linearGradient>
              </defs>
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <div className="text-6xl md:text-7xl font-bold tabular-nums tracking-tight">
                  {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
                </div>
                <div className="text-muted-foreground mt-2">
                  {sessionMode === 'focus' ? `${duration} min focus session` : sessionMode === 'short-break' ? '5 min short break' : '10 min long break'}
                </div>
              </div>
            </div>
          </div>

          {/* Timer Controls */}
          <div className="flex items-center justify-center gap-4 mb-6">
            <Button size="lg" className="h-16 px-10 text-lg bg-[#e0ebff] text-black transition-all rounded-3xl shadow-md hover:bg-[#e0ebff]" onClick={() => setIsRunning(!isRunning)}>
              {isRunning ? <>
                  <Pause className="mr-2 h-6 w-6" />
                  Pause
                </> : <>
                  <Play className="mr-2 h-6 w-6" />
                  Start
                </>}
            </Button>
            <Button size="lg" variant="outline" className="h-16 px-8 text-lg border-primary/30 hover:bg-primary/10 rounded-3xl shadow-md" onClick={handleStop}>
              <Square className="mr-2 h-5 w-5" />
              Reset
            </Button>
          </div>

          {/* XP Earned */}
          <div className="flex items-center gap-6 px-6 py-4 bg-card/60 backdrop-blur-sm border border-primary/20 rounded-3xl">
            <div className="text-center">
              <p className="text-sm text-muted-foreground">Session XP</p>
              <p className="text-2xl font-bold text-accent">+{earnedXP}</p>
            </div>
            <div className="w-px h-10 bg-border" />
            <div className="text-center">
              <p className="text-sm text-muted-foreground">Daily Goal</p>
              <p className="text-2xl font-bold text-success">85%</p>
            </div>
          </div>
        </div>

        {/* Collapsible Settings Panel */}
        <Collapsible open={settingsOpen} onOpenChange={setSettingsOpen} className="w-full max-w-2xl mt-6">
          <CollapsibleTrigger asChild>
            <Button variant="ghost" className="h-16 px-8 text-lg border-primary/30 hover:bg-primary/10">
              <Settings className="h-4 w-4" />
              Session Settings
              {settingsOpen ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
            </Button>
          </CollapsibleTrigger>
          <CollapsibleContent className="mt-4">
            <div className="grid gap-4 md:grid-cols-2">
              <Card className="p-5 bg-card/80 backdrop-blur-sm border-primary/20">
                <h3 className="font-semibold mb-4 flex items-center gap-2">
                  <Settings className="h-4 w-4" />
                  Session Setup
                </h3>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="session-name">Session Name</Label>
                    <Input id="session-name" placeholder="e.g., Calculus Chapter 5" value={sessionName} onChange={e => setSessionName(e.target.value)} className="bg-background/50" />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-2">
                      <Label>Subject</Label>
                      <Select defaultValue="math">
                        <SelectTrigger className="bg-background/50">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="math">Mathematics</SelectItem>
                          <SelectItem value="physics">Physics</SelectItem>
                          <SelectItem value="cs">Computer Science</SelectItem>
                          <SelectItem value="chemistry">Chemistry</SelectItem>
                          <SelectItem value="biology">Biology</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label>Duration</Label>
                      <Select value={String(duration)} onValueChange={handleDurationChange}>
                        <SelectTrigger className="bg-background/50">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="15">15 min</SelectItem>
                          <SelectItem value="25">25 min</SelectItem>
                          <SelectItem value="45">45 min</SelectItem>
                          <SelectItem value="60">60 min</SelectItem>
                          <SelectItem value="90">90 min</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>
              </Card>

              <Card className="p-5 bg-card/80 backdrop-blur-sm border-primary/20">
                <h3 className="font-semibold mb-4 flex items-center gap-2">
                  <Volume2 className="h-4 w-4" />
                  Ambient Sounds
                </h3>
                <div className="grid grid-cols-2 gap-2">
                  {['Rain', 'Forest', 'Ocean', 'Cafe', 'Fireplace', 'Wind'].map(sound => <Button key={sound} variant={activeSound === sound ? "default" : "secondary"} size="sm" className={`justify-start ${activeSound === sound ? 'bg-primary' : ''}`} onClick={() => toggleSound(sound)}>
                      <Volume2 className="mr-2 h-3.5 w-3.5" />
                      {sound}
                    </Button>)}
                </div>
                <div className="mt-4 pt-4 border-t border-border">
                  <Button variant="outline" className="w-full justify-start" size="sm">
                    <Music className="mr-2 h-4 w-4" />
                    Connect Spotify
                  </Button>
                </div>
              </Card>
            </div>
          </CollapsibleContent>
        </Collapsible>
      </div>
    </div>;
};
export default FocusTimer;