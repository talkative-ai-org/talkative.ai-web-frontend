/**
 * Dashboard Page
 *
 * Main dashboard/home page for the application.
 * This serves as the default landing page for authenticated users.
 */

export default function DashboardPage() {
  return (
    <div className="w-full space-y-6">
      {/* Page Header */}
      <div className="space-y-2">
        <h1 className="text-3xl font-semibold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground">
          Welcome to Talkative.ai - Your AI-powered conversational workflow builder.
        </p>
      </div>

      {/* Main Content */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {/* Placeholder cards - you can customize these */}
        <div className="rounded-xl border bg-card p-6 shadow-sm">
          <h3 className="font-medium mb-2">Quick Stats</h3>
          <p className="text-sm text-muted-foreground">
            Overview of your workflows and activity
          </p>
        </div>

        <div className="rounded-xl border bg-card p-6 shadow-sm">
          <h3 className="font-medium mb-2">Recent Activity</h3>
          <p className="text-sm text-muted-foreground">
            Your latest conversations and calls
          </p>
        </div>

        <div className="rounded-xl border bg-card p-6 shadow-sm">
          <h3 className="font-medium mb-2">Performance</h3>
          <p className="text-sm text-muted-foreground">
            Key metrics and insights
          </p>
        </div>
      </div>
    </div>
  );
}
