'use client';

import React, { useState, Suspense, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle, CardFooter, CardDescription } from '@/components/ui/card';
import { Rocket } from 'lucide-react';
import Link from 'next/link';

const CheckoutProcessing = () => {

  useEffect(() => {
    const timer = setTimeout(() => {
      window.open('https://paypal.me/beefstick420', '_blank', 'noopener,noreferrer');
    }, 2000); // Wait 2 seconds before opening PayPal

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center text-center p-8">
      <div className="relative w-48 h-48">
        <div className="absolute inset-0 border-4 border-accent/20 rounded-full"></div>
        <div className="absolute inset-2 border-4 border-accent/30 rounded-full animate-spin-slow"></div>
        <div className="absolute inset-4 border-4 border-primary/40 rounded-full animate-ping"></div>
        <Rocket className="w-16 h-16 text-primary absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 animate-pulse" />
      </div>
      <h2 className="text-2xl font-bold mt-8">Redirecting to PayPal for Secure Payment...</h2>
      <p className="text-muted-foreground mt-2">Your payment window is opening. If it doesn't appear, please click the button below to complete your purchase.</p>
        <Button asChild className="mt-4">
          <a href="https://paypal.me/beefstick420" target="_blank" rel="noopener noreferrer">
            Continue to PayPal
          </a>
        </Button>
    </div>
  );
};

const CheckoutForm = () => {
  const searchParams = useSearchParams();
  const plan = searchParams.get('plan') || 'Stark Pro';
  const price = searchParams.get('price') || 'R1800';
  const [isSubmitted, setIsSubmitted] = useState(false);


  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };
  
  if (isSubmitted) {
    return <CheckoutProcessing />;
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <Card className="w-full max-w-md bg-background/80 backdrop-blur-lg border-border/20">
        <CardHeader>
          <CardTitle className="text-3xl font-black text-center bg-gradient-to-br from-white to-zinc-400 bg-clip-text text-transparent">
            Secure Checkout
          </CardTitle>
          <CardDescription className="text-center text-muted-foreground pt-2">
            You are subscribing to the <span className="font-bold text-accent">{plan}</span> plan.
          </CardDescription>
        </CardHeader>
        <form onSubmit={handleSubmit}>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="name">Full Name</Label>
              <Input id="name" placeholder="John Doe" required className="bg-background/50" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email Address</Label>
              <Input id="email" type="email" placeholder="john.doe@example.com" required className="bg-background/50" />
            </div>
            <div className="p-4 border rounded-lg bg-background/30">
              <div className="flex justify-between items-center">
                <span className="font-medium">Plan: {plan}</span>
                <span className="font-bold text-lg">{price}</span>
              </div>
              <p className="text-xs text-muted-foreground mt-1">Billed monthly.</p>
            </div>
          </CardContent>
          <CardFooter>
            <Button type="submit" className="w-full text-lg py-6" size="lg">
              Pay with PayPal
            </Button>
          </CardFooter>
        </form>
      </Card>
    </div>
  );
};

const CheckoutPage = () => {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <CheckoutForm />
    </Suspense>
  )
}


export default CheckoutPage;
