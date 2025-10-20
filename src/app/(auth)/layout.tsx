import { FirebaseClientProvider } from '@/firebase';

export default function AuthLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <FirebaseClientProvider>
        {children}
    </FirebaseClientProvider>
  );
}
