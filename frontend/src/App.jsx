import { use } from "react";
import Dashboard from "./pages/Dashboard";
import { SignedIn, SignedOut, SignInButton, UserButton, useUser, SignOutButton } from "@clerk/clerk-react";

export default function App() {
  const { user } = useUser();

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-white border-b">
        <div className="mx-auto max-w-5xl p-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">Week 4 - Notes App</h1>
            <p className="text-sm text-gray-600">Express + MongoDB backend + React + Tailwind + Radix Front</p>
          </div>
          <div className="flex items-center gap-3">
            <SignedOut>
              <SignInButton mode="modal"/>
            </SignedOut>
            <SignedIn>
              <UserButton afterSignOutUrl="/"/>
            </SignedIn>
          </div>
        </div>
      </header>

      <main className="py-6">
        <div className="mx-auto max-w-5xl">
          <SignedOut>
            <div className="border rounded-xl bg-white p-6 text-center">
              <h2 className="text-lg font-bold mb-2">Welcome to our Notes App</h2>
              <p className="text-slate-600">Please sign in to manage your notes.</p>
            </div>
          </SignedOut>

          <SignedIn>
            {/* user may be undefined briefly; use optional chaining */}
            <Dashboard frontendUserId={user?.id} />
          </SignedIn>

        </div>
      </main>
    </div>
  );
}