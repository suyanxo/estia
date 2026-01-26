import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Search, 
  Plus, 
  BookOpen, 
  Star, 
  Share2, 
  MoreHorizontal,
  Heart,
  Clock,
  User,
  Filter,
  Edit,
  Trash2,
  Eye
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface Note {
  id: number;
  title: string;
  subject: string;
  description: string;
  author: string;
  createdAt: string;
  rating: number;
  downloads: number;
  isFavorite: boolean;
  isShared: boolean;
  tags: string[];
  color: string;
}

const Notes = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState("all");

  const stats = {
    totalNotes: 156,
    sharedNotes: 89,
    averageRating: 4.7,
    favorites: 24,
  };

  const notes: Note[] = [
    {
      id: 1,
      title: "Calculus II - Integration Techniques",
      subject: "Calculus",
      description: "Comprehensive notes covering integration by parts, substitution, and partial fractions with examples.",
      author: "Suyan",
      createdAt: "2025-11-10",
      rating: 4.8,
      downloads: 234,
      isFavorite: true,
      isShared: true,
      tags: ["math", "calculus", "integration"],
      color: "from-blue-500 to-indigo-500",
    },
    {
      id: 2,
      title: "Data Structures - Binary Trees",
      subject: "Computer Science",
      description: "Detailed explanation of binary tree operations including traversal, insertion, and deletion.",
      author: "Suyan",
      createdAt: "2025-11-08",
      rating: 4.9,
      downloads: 567,
      isFavorite: true,
      isShared: true,
      tags: ["programming", "data-structures", "trees"],
      color: "from-green-500 to-emerald-500",
    },
    {
      id: 3,
      title: "Physics - Newton's Laws",
      subject: "Physics",
      description: "Complete guide to Newton's three laws of motion with real-world applications and problems.",
      author: "StudyBuddy",
      createdAt: "2025-11-12",
      rating: 4.5,
      downloads: 189,
      isFavorite: false,
      isShared: true,
      tags: ["physics", "mechanics", "forces"],
      color: "from-purple-500 to-violet-500",
    },
    {
      id: 4,
      title: "Organic Chemistry - Functional Groups",
      subject: "Chemistry",
      description: "Overview of major functional groups, their properties, and reactions in organic compounds.",
      author: "Suyan",
      createdAt: "2025-11-05",
      rating: 4.6,
      downloads: 145,
      isFavorite: false,
      isShared: false,
      tags: ["chemistry", "organic", "functional-groups"],
      color: "from-orange-500 to-amber-500",
    },
    {
      id: 5,
      title: "Linear Algebra - Matrix Operations",
      subject: "Mathematics",
      description: "Notes on matrix multiplication, determinants, eigenvalues, and eigenvectors.",
      author: "MathWhiz",
      createdAt: "2025-11-14",
      rating: 4.7,
      downloads: 312,
      isFavorite: true,
      isShared: true,
      tags: ["math", "linear-algebra", "matrices"],
      color: "from-cyan-500 to-teal-500",
    },
    {
      id: 6,
      title: "World History - Renaissance Era",
      subject: "History",
      description: "Key events, figures, and cultural developments during the European Renaissance period.",
      author: "Suyan",
      createdAt: "2025-11-01",
      rating: 4.4,
      downloads: 98,
      isFavorite: false,
      isShared: true,
      tags: ["history", "renaissance", "europe"],
      color: "from-rose-500 to-pink-500",
    },
  ];

  const filteredNotes = notes.filter((note) => {
    const matchesSearch = 
      note.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      note.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
      note.tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase()));

    switch (activeTab) {
      case "my-notes":
        return matchesSearch && note.author === "Suyan" && !note.isShared;
      case "shared":
        return matchesSearch && note.isShared;
      case "favorites":
        return matchesSearch && note.isFavorite;
      default:
        return matchesSearch;
    }
  });

  const getSubjectColor = (subject: string) => {
    const colors: Record<string, string> = {
      Calculus: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300",
      "Computer Science": "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300",
      Physics: "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300",
      Chemistry: "bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-300",
      Mathematics: "bg-cyan-100 text-cyan-700 dark:bg-cyan-900/30 dark:text-cyan-300",
      History: "bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-300",
    };
    return colors[subject] || "bg-gray-100 text-gray-700 dark:bg-gray-900/30 dark:text-gray-300";
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-accent/5 p-4 md:p-8 pt-5 md:pt-6 pb-20 md:pb-8">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
              Notes Library
            </h1>
            <p className="text-muted-foreground mt-2">
              Organize, share, and discover study notes
            </p>
          </div>
          <Button className="gap-2 bg-gradient-primary hover:opacity-90 transition-opacity">
            <Plus className="h-4 w-4" />
            Create Note
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          <Card className="border-primary/20 shadow-lg bg-gradient-to-br from-primary/10 to-transparent">
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/20">
                  <BookOpen className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{stats.totalNotes}</p>
                  <p className="text-xs text-muted-foreground">Total Notes</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-accent/20 shadow-lg bg-gradient-to-br from-accent/10 to-transparent">
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/20">
                  <Share2 className="h-5 w-5 text-accent" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{stats.sharedNotes}</p>
                  <p className="text-xs text-muted-foreground">Shared Notes</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-success/20 shadow-lg bg-gradient-to-br from-success/10 to-transparent">
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-success/20">
                  <Star className="h-5 w-5 text-success" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{stats.averageRating}</p>
                  <p className="text-xs text-muted-foreground">Avg Rating</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-primary/20 shadow-lg">
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                  <Heart className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{stats.favorites}</p>
                  <p className="text-xs text-muted-foreground">Favorites</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Search and Filter */}
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search notes by title, subject, or tags..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" className="gap-2">
                <Filter className="h-4 w-4" />
                Filter
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48 bg-card border-border">
              <DropdownMenuItem>All Subjects</DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem>Calculus</DropdownMenuItem>
              <DropdownMenuItem>Computer Science</DropdownMenuItem>
              <DropdownMenuItem>Physics</DropdownMenuItem>
              <DropdownMenuItem>Chemistry</DropdownMenuItem>
              <DropdownMenuItem>Mathematics</DropdownMenuItem>
              <DropdownMenuItem>History</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="all" value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-4 max-w-md">
            <TabsTrigger value="all">All Notes</TabsTrigger>
            <TabsTrigger value="my-notes">My Notes</TabsTrigger>
            <TabsTrigger value="shared">Shared</TabsTrigger>
            <TabsTrigger value="favorites">Favorites</TabsTrigger>
          </TabsList>

          <TabsContent value={activeTab} className="mt-6">
            {filteredNotes.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredNotes.map((note) => (
                  <Card
                    key={note.id}
                    className="group border-primary/20 shadow-lg hover:shadow-xl transition-all cursor-pointer bg-gradient-to-br from-card to-primary/5"
                  >
                    <CardHeader className="pb-3">
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-2">
                          <div className={`h-2 w-2 rounded-full bg-gradient-to-r ${note.color}`} />
                          <Badge className={getSubjectColor(note.subject)} variant="secondary">
                            {note.subject}
                          </Badge>
                        </div>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity"
                            >
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end" className="w-48 bg-card border-border">
                            <DropdownMenuItem className="gap-2">
                              <Edit className="h-4 w-4" />
                              Edit Note
                            </DropdownMenuItem>
                            <DropdownMenuItem className="gap-2">
                              <Eye className="h-4 w-4" />
                              View Details
                            </DropdownMenuItem>
                            <DropdownMenuItem className="gap-2">
                              <Share2 className="h-4 w-4" />
                              Share
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem className="gap-2 text-destructive">
                              <Trash2 className="h-4 w-4" />
                              Delete
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>
                      <CardTitle className="text-lg mt-3 line-clamp-1">{note.title}</CardTitle>
                      <CardDescription className="line-clamp-2">{note.description}</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {/* Tags */}
                      <div className="flex flex-wrap gap-1.5">
                        {note.tags.slice(0, 3).map((tag) => (
                          <Badge
                            key={tag}
                            variant="outline"
                            className="text-xs border-primary/30 text-primary"
                          >
                            #{tag}
                          </Badge>
                        ))}
                      </div>

                      {/* Meta Info */}
                      <div className="flex items-center justify-between text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <User className="h-3.5 w-3.5" />
                          <span>{note.author}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="h-3.5 w-3.5" />
                          <span>{note.createdAt}</span>
                        </div>
                      </div>

                      {/* Stats & Actions */}
                      <div className="flex items-center justify-between pt-3 border-t">
                        <div className="flex items-center gap-3">
                          {note.isShared && (
                            <div className="flex items-center gap-1 text-amber-500">
                              <Star className="h-4 w-4 fill-current" />
                              <span className="font-semibold">{note.rating}</span>
                            </div>
                          )}
                          <span className="text-xs text-muted-foreground">
                            {note.downloads} downloads
                          </span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Button
                            variant="ghost"
                            size="icon"
                            className={`h-8 w-8 ${note.isFavorite ? "text-red-500" : "text-muted-foreground"}`}
                          >
                            <Heart className={`h-4 w-4 ${note.isFavorite ? "fill-current" : ""}`} />
                          </Button>
                          {note.isShared && (
                            <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground">
                              <Share2 className="h-4 w-4" />
                            </Button>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <div className="flex justify-center mb-4">
                  <div className="h-16 w-16 rounded-full bg-muted flex items-center justify-center">
                    <BookOpen className="h-8 w-8 text-muted-foreground" />
                  </div>
                </div>
                <h3 className="text-lg font-semibold mb-2">No notes found</h3>
                <p className="text-muted-foreground mb-4">
                  {searchQuery
                    ? `No notes match "${searchQuery}"`
                    : "You haven't created any notes yet"}
                </p>
                <Button className="gap-2">
                  <Plus className="h-4 w-4" />
                  Create Your First Note
                </Button>
              </div>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Notes;

