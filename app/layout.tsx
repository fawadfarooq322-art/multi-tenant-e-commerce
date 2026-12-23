import './globals.css';
import { Children, ReactNode } from 'react';
import { ThemeProvider } from 'next-themes';

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          storageKey="tenantflow-theme"
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}

RootLayout.propTypes = {
  children: Children.shape({}).isRequired,
};