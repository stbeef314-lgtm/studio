'use client';

import React, { Suspense } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardFooter, CardDescription } from '@/components/ui/card';
import { Trash2, ShoppingCart, Info } from 'lucide-react';
import Link from 'next/link';
import { useCart } from '@/context/cart-context';
import { Separator } from '@/components/ui/separator';

const CheckoutCart = () => {
  const { cart, removeFromCart, clearCart } = useCart();

  const handleProceedToPayment = () => {
    window.open('https://paypal.me/beefstick420', '_blank', 'noopener,noreferrer');
  };

  const total = cart.reduce((sum, item) => {
    const priceNumber = parseFloat(item.price.replace('R', ''));
    return sum + (priceNumber * item.quantity);
  }, 0);

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <Card className="w-full max-w-2xl bg-background/80 backdrop-blur-lg border-border/20">
        <CardHeader>
          <CardTitle className="text-3xl font-black text-center bg-gradient-to-br from-white to-zinc-400 bg-clip-text text-transparent flex items-center justify-center gap-2">
            <ShoppingCart /> Your Cart
          </CardTitle>
          <CardDescription className="text-center text-muted-foreground pt-2">
            Review your items below before proceeding to payment.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {cart.length === 0 ? (
            <div className="text-center py-12">
              <Info className="mx-auto h-12 w-12 text-muted-foreground" />
              <h3 className="mt-4 text-lg font-medium">Your cart is empty</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                Looks like you haven't added any plans yet.
              </p>
              <Button asChild className="mt-6">
                <Link href="/#pricing">Explore Plans</Link>
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              {cart.map(item => (
                <div key={item.name} className="flex items-center justify-between p-4 rounded-lg bg-background/30">
                  <div>
                    <h4 className="font-semibold text-white">{item.name}</h4>
                    <p className="text-sm text-muted-foreground">{item.price}{item.priceSuffix}</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="font-bold text-lg text-white">{item.price}</span>
                    <Button variant="ghost" size="icon" onClick={() => removeFromCart(item.name)}>
                      <Trash2 className="h-5 w-5 text-destructive" />
                      <span className="sr-only">Remove</span>
                    </Button>
                  </div>
                </div>
              ))}
              <Separator className="my-4 bg-border/20" />
              <div className="flex justify-between items-center text-lg font-bold p-4">
                <span>Total</span>
                <span>R{total.toFixed(2)}</span>
              </div>
            </div>
          )}
        </CardContent>
        {cart.length > 0 && (
          <CardFooter className="flex-col sm:flex-row gap-2">
            <Button variant="outline" onClick={clearCart} className="w-full sm:w-auto">Clear Cart</Button>
            <Button onClick={handleProceedToPayment} className="w-full text-lg py-6" size="lg">
              Proceed to PayPal
            </Button>
          </CardFooter>
        )}
      </Card>
    </div>
  );
};

const CheckoutPage = () => {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <CheckoutCart />
    </Suspense>
  )
}

export default CheckoutPage;
