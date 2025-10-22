"use client";

import { FirebaseClientProvider } from '@/firebase';
import { Toaster } from "@/components/ui/toaster";
import { useEffect, useState } from 'react';
import { Loader2 } from 'lucide-react';

export default function AuthLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  return (
    <FirebaseClientProvider>
        {isClient ? (
          <>
            {children}
            <Toaster />
          </>
        ) : (
          <div className="flex h-screen items-center justify-center bg-background">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        )}
    </FirebaseClientProvider>
  );
}
