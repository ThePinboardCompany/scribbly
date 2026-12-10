import { auth } from "@clerk/nextjs/server";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Dashboard - Scribbly",
};

export default async function DashboardPage() {
  const { userId, redirectToSignIn } = await auth();
  if (!userId) {
    return redirectToSignIn();
  }

  return (
    <main className="min-h-screen bg-background px-6 py-16 text-foreground">
      <section className="mx-auto max-w-5xl rounded-3xl bg-card p-10 neu-flat">
        <p className="mb-3 text-sm font-medium uppercase tracking-[0.18em] text-primary">Scribbly workspace</p>
        <h1 className="text-3xl font-semibold text-balance">Your ideas, in one place.</h1>
        <p className="mt-3 max-w-xl leading-relaxed text-muted-foreground">Your dashboard is ready for the boards and brainstorms you create.</p>
        <div className="mt-8 max-w-sm rounded-2xl bg-secondary p-6 neu-sm">
          <p className="text-sm text-muted-foreground">Boards</p>
          <p className="mt-2 text-lg font-medium text-secondary-foreground">Your workspace is clear</p>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">New boards will appear here when you create them.</p>
        </div>
      </section>
    </main>
  );
}
