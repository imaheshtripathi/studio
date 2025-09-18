
'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import * as z from 'zod';
import { useRouter } from 'next/navigation';

import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui/tabs';
import Logo from '@/components/logo';

const citizenFormSchema = z.object({
  name: z.string().min(2, { message: 'Name must be at least 2 characters.' }),
  email: z.string().email({ message: 'Please enter a valid email address.' }),
});

const officialFormSchema = z.object({
  email: z.string().email({
    message: 'Please enter a valid email address.',
  }),
  password: z.string().min(1, {
    message: 'Password is required.',
  }),
});

export default function LoginPage() {
  const router = useRouter();

  const citizenForm = useForm<z.infer<typeof citizenFormSchema>>({
    resolver: zodResolver(citizenFormSchema),
    defaultValues: {
      name: '',
      email: '',
    },
  });

  const officialForm = useForm<z.infer<typeof officialFormSchema>>({
    resolver: zodResolver(officialFormSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  });

  function onCitizenSubmit(values: z.infer<typeof citizenFormSchema>) {
    // In a real app, you would handle authentication here.
    console.log('Citizen Login:', values);
    // For demo purposes, we'll just redirect to the citizen dashboard.
    router.push(`/citizen/dashboard?name=${encodeURIComponent(values.name)}&email=${encodeURIComponent(values.email)}`);
  }

  function onOfficialSubmit(values: z.infer<typeof officialFormSchema>) {
    // In a real app, you would handle authentication here.
    console.log('Official Login:', values);
    // For demo purposes, we'll just redirect to the official dashboard.
    router.push('/official/dashboard');
  }

  return (
    <div className="flex items-center justify-center min-h-[calc(100vh-8rem)] bg-gray-50 dark:bg-gray-900 px-4">
      <Card className="w-full max-w-md shadow-xl">
        <CardHeader className="text-center">
          <div className="flex justify-center mb-4">
            <Logo />
          </div>
          <CardTitle className="font-headline text-2xl">Welcome to Janmitra</CardTitle>
          <CardDescription>Select your role to login and continue.</CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="citizen" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="citizen">Citizen</TabsTrigger>
              <TabsTrigger value="official">Official</TabsTrigger>
            </TabsList>
            <TabsContent value="citizen">
              <Form {...citizenForm}>
                <form onSubmit={citizenForm.handleSubmit(onCitizenSubmit)} className="space-y-6 pt-6">
                  <FormField
                    control={citizenForm.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Full Name</FormLabel>
                        <FormControl>
                          <Input placeholder="Enter your name" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={citizenForm.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Email Address</FormLabel>
                        <FormControl>
                          <Input placeholder="you@example.com" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button type="submit" className="w-full">
                    Login / Register as Citizen
                  </Button>
                </form>
              </Form>
            </TabsContent>
            <TabsContent value="official">
              <Form {...officialForm}>
                <form onSubmit={officialForm.handleSubmit(onOfficialSubmit)} className="space-y-6 pt-6">
                  <FormField
                    control={officialForm.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Official Email Address</FormLabel>
                        <FormControl>
                          <Input placeholder="officer@jharkhand.gov.in" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={officialForm.control}
                    name="password"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Password</FormLabel>
                        <FormControl>
                          <Input type="password" placeholder="••••••••" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button type="submit" className="w-full">
                    Login as Official
                  </Button>
                </form>
              </Form>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}
