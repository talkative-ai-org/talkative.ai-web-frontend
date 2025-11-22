/**
 * App Layout
 *
 * Common layout for all authenticated/main app routes.
 * Provides consistent spacing and padding that matches the AppBar design.
 */

export default function AppLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="flex flex-col h-screen w-full">
      <main className="flex-1 px-4 pb-6">
        <div className="w-full h-full pt-2">{children}</div>
      </main>
    </div>
  );
}
