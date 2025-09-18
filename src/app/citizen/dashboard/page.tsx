
'use client';

import { useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { PlusCircle, User, MapPin, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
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
import { Badge } from '@/components/ui/badge';
import ReportIssueDialog from '@/components/citizen/report-issue-dialog';
import { mockIssues, mockCitizens, Issue } from '@/lib/mock-data';

function CitizenDashboardContent() {
  const searchParams = useSearchParams();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  
  const citizenName = searchParams.get('name') || mockCitizens[0].name;
  const citizenEmail = searchParams.get('email') || mockCitizens[0].email;
  const citizenId = mockCitizens[0].id; // using mock id for filtering issues.
  
  const citizenIssues = mockIssues.filter(issue => issue.citizenId === citizenId);

  const handleAddNewIssue = (newIssue: Omit<Issue, 'id' | 'citizenId' | 'citizenName' | 'reportedAt' | 'status'>) => {
    // In a real app, you would send this to the server.
    console.log('New issue reported:', newIssue);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <header className="bg-background border-b">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-foreground">Citizen Dashboard</h1>
          <Button onClick={() => setIsDialogOpen(true)}>
            <PlusCircle className="mr-2 h-4 w-4" /> Report New Issue
          </Button>
        </div>
      </header>
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <User className="h-6 w-6" />
                  Your Profile
                </CardTitle>
                <CardDescription>Your personal information.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="font-semibold">Name</p>
                  <p className="text-muted-foreground">{citizenName}</p>
                </div>
                <div>
                  <p className="font-semibold">Email</p>
                  <p className="text-muted-foreground">{citizenEmail}</p>
                </div>
              </CardContent>
            </Card>
          </div>
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>Your Submitted Issues</CardTitle>
                <CardDescription>A list of all the civic issues you have reported.</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Title</TableHead>
                      <TableHead>Location</TableHead>
                      <TableHead>Reported On</TableHead>
                      <TableHead>Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {citizenIssues.map((issue) => (
                      <TableRow key={issue.id}>
                        <TableCell className="font-medium">{issue.title}</TableCell>
                        <TableCell className="text-muted-foreground">{issue.location}</TableCell>
                        <TableCell className="text-muted-foreground">{new Date(issue.reportedAt).toLocaleDateString()}</TableCell>
                        <TableCell>
                           <Badge variant={
                              issue.status === 'Resolved' ? 'default' : issue.status === 'New' ? 'destructive' : 'secondary'
                           } className={issue.status === 'Resolved' ? 'bg-green-600' : ''}>
                              {issue.status}
                           </Badge>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
      <ReportIssueDialog 
        isOpen={isDialogOpen} 
        onOpenChange={setIsDialogOpen}
        onReportIssue={handleAddNewIssue}
      />
    </div>
  );
}


export default function CitizenDashboard() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <CitizenDashboardContent />
    </Suspense>
  );
}
