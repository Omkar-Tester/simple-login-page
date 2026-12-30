import { createFileRoute } from "@tanstack/react-router";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Sign in" },
      { name: "description", content: "A simple page to sign in to your account." },
      { property: "og:title", content: "Sign in" },
      { property: "og:description", content: "A simple page to sign in to your account." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-muted/40 px-4 py-10">
      <section className="w-full max-w-sm rounded-xl border border-border bg-card p-7 shadow-sm sm:p-8">
        <div className="mb-7 space-y-2">
          <h1 className="text-2xl font-semibold tracking-tight text-foreground">WELCOME BACK</h1>
          <p className="text-sm text-muted-foreground">Sign in to your account to continue.</p>
        </div>

        <form className="space-y-5" onSubmit={(event) => event.preventDefault()}>
          <div className="space-y-2">
            <label htmlFor="email" className="text-sm font-medium text-foreground">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm text-foreground shadow-xs outline-hidden transition focus-visible:ring-2 focus-visible:ring-ring"
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="password" className="text-sm font-medium text-foreground">
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              autoComplete="current-password"
              placeholder="Enter your password"
              className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm text-foreground shadow-xs outline-hidden transition focus-visible:ring-2 focus-visible:ring-ring"
            />
          </div>

          <button
            type="submit"
            className="inline-flex h-10 w-full items-center justify-center rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          >
            Sign in
          </button>
        </form>
      </section>
    </main>
  );
}
