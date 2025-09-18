
'use client';

import { useState, useEffect } from 'react';
import { Bot, CheckCircle, Clock, Lightbulb, Users, BarChart2, Loader2 } from 'lucide-react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { mockIssues, Issue } from '@/lib/mock-data';
import { cn } from '@/lib/utils';
import { getIssueSuggestion } from '@/app/actions';

export default function OfficialDashboard() {
  const [issues, setIssues] = useState<Issue[]>(mockIssues);
  const [selectedIssue, setSelectedIssue] = useState<Issue | null>(null);
  const [aiSuggestion, setAiSuggestion] = useState('');
  const [isSuggestionLoading, setIsSuggestionLoading] = useState(false);

  useEffect(() => {
    if (selectedIssue) {
      const fetchSuggestion = async () => {
        setIsSuggestionLoading(true);
        setAiSuggestion('');
        const response = await getIssueSuggestion({
          title: selectedIssue.title,
          description: selectedIssue.description,
        });
        setAiSuggestion(response.suggestion || response.error || 'No suggestion available.');
        setIsSuggestionLoading(false);
      };
      fetchSuggestion();
    }
  }, [selectedIssue]);

  const handleStatusChange = (issueId: string, newStatus: Issue['status']) => {
    setIssues(prevIssues =>
      prevIssues.map(issue =>
        issue.id === issueId ? { ...issue, status: newStatus } : issue
      )
    );
  };
  
  const getTimeLeft = (reportedAt: string) => {
    const reportedDate = new Date(reportedAt);
    const deadline = new Date(reportedDate.getTime() + 48 * 60 * 60 * 1000);
    const now = new Date();
    const timeLeft = deadline.getTime() - now.getTime();
    
    if (timeLeft <= 0) {
      return { text: 'Overdue', color: 'text-red-500' };
    }
    
    const hours = Math.floor(timeLeft / (1000 * 60 * 60));
    return { text: `${hours}h left`, color: hours < 12 ? 'text-yellow-500' : 'text-green-500' };
  };

  const activeIssues = issues.filter(issue => issue.status !== 'Resolved' && issue.status !== 'Closed');

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
       <header className="bg-background border-b">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-foreground">Official's Dashboard</h1>
           <div className="flex items-center gap-4">
             <Users className="h-5 w-5 text-muted-foreground" />
             <p className="text-sm font-medium">Welcome, Officer!</p>
           </div>
        </div>
      </header>
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid gap-8 lg:grid-cols-3">
            <div className="lg:col-span-2">
                <Card>
                <CardHeader>
                    <CardTitle>Active Civic Issues</CardTitle>
                    <CardDescription>All pending issues reported by citizens. Please resolve within 48 hours.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                    <TableHeader>
                        <TableRow>
                        <TableHead>Citizen</TableHead>
                        <TableHead>Issue</TableHead>
                        <TableHead>Time to Resolve</TableHead>
                        <TableHead className="text-center">Status</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {activeIssues.map((issue) => {
                          const timeLeft = getTimeLeft(issue.reportedAt);
                          return (
                            <TableRow 
                              key={issue.id} 
                              onClick={() => setSelectedIssue(issue)} 
                              className={cn(
                                "cursor-pointer hover:bg-muted/50",
                                selectedIssue?.id === issue.id && 'bg-muted/50'
                              )}
                            >
                                <TableCell>
                                <div className="font-medium">{issue.citizenName}</div>
                                <div className="text-xs text-muted-foreground">{new Date(issue.reportedAt).toLocaleString()}</div>
                                </TableCell>
                                <TableCell>
                                    <div className="font-medium">{issue.title}</div>
                                    <div className="text-xs text-muted-foreground">{issue.location}</div>
                                </TableCell>
                                <TableCell className={cn("font-medium", timeLeft.color)}>
                                  <div className="flex items-center gap-2">
                                      <Clock className="h-4 w-4" />
                                      {timeLeft.text}
                                  </div>
                                </TableCell>
                                <TableCell className="text-center">
                                <Select
                                    value={issue.status}
                                    onValueChange={(value: Issue['status']) => handleStatusChange(issue.id, value)}
                                >
                                    <SelectTrigger className="w-[120px]">
                                    <SelectValue placeholder="Set Status" />
                                    </SelectTrigger>
                                    <SelectContent>
                                    <SelectItem value="New">New</SelectItem>
                                    <SelectItem value="In Progress">In Progress</SelectItem>
                                    <SelectItem value="Resolved">Resolved</SelectItem>
                                    </SelectContent>
                                </Select>
                                </TableCell>
                            </TableRow>
                          );
                        })}
                    </TableBody>
                    </Table>
                </CardContent>
                </Card>
            </div>
             <div className="lg:col-span-1">
                <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <Lightbulb className="h-6 w-6 text-yellow-400" />
                        AI Assistance
                    </CardTitle>
                    <CardDescription>Suggestions based on the selected issue.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4 min-h-[150px]">
                    {selectedIssue ? (
                        <div>
                            <h3 className="font-semibold mb-2">Resolving: "{selectedIssue.title}"</h3>
                            <div className="p-4 bg-secondary/50 rounded-lg">
                                <p className="text-sm font-medium flex items-center gap-2 mb-2">
                                    <Bot className="h-4 w-4" /> AI Suggestion:
                                </p>
                                {isSuggestionLoading ? (
                                    <div className="flex items-center gap-2 text-muted-foreground">
                                        <Loader2 className="h-4 w-4 animate-spin"/>
                                        <span>Generating suggestion...</span>
                                    </div>
                                ) : (
                                    <p className="text-xs text-muted-foreground">
                                        {aiSuggestion}
                                    </p>
                                )}
                            </div>
                        </div>
                    ) : (
                        <div className="text-center text-muted-foreground py-8">
                            <p>Select an issue from the table to see AI-powered suggestions for resolution.</p>
                        </div>
                    )}
                </CardContent>
                </Card>
             </div>
        </div>
      </main>
    </div>
  );
}
