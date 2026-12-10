"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

function FloatingShape({
  className = "",
  delay = 0,
  children,
}: {
  className?: string;
  delay?: number;
  children?: React.ReactNode;
}) {
  return (
    <div
      className={`absolute animate-float ${className}`}
      style={{ animationDelay: `${delay}s` }}
    >
      {children}
    </div>
  );
}

function DecorativeElements() {
  return (
    <>
      {/* Sticky Notes */}
      <FloatingShape
        className="top-1/4 left-8 w-16 h-16 bg-card neu-sm rounded-xl p-2 rotate-[-8deg]"
        delay={0}
      >
        <div className="w-full h-1 bg-primary/40 rounded mb-1" />
        <div className="w-3/4 h-1 bg-primary/40 rounded" />
      </FloatingShape>

      <FloatingShape
        className="top-1/3 right-12 w-14 h-14 bg-card neu-sm rounded-xl p-1.5 rotate-[5deg]"
        delay={0.3}
      >
        <div className="w-full h-1 bg-accent/50 rounded mb-1" />
        <div className="w-2/3 h-1 bg-accent/50 rounded" />
      </FloatingShape>

      <FloatingShape
        className="bottom-1/3 left-1/4 w-12 h-12 bg-card neu-sm rounded-xl p-1 rotate-2"
        delay={0.6}
      >
        <div className="w-full h-0.5 bg-primary/40 rounded" />
      </FloatingShape>

      {/* Arrows */}
      <div className="absolute top-1/2 left-1/3 text-2xl text-primary/30 animate-float" style={{ animationDelay: "0.2s" }}>
        →
      </div>
      <div className="absolute bottom-1/4 right-1/3 text-2xl text-accent/30 animate-float" style={{ animationDelay: "0.5s" }}>
        ↗
      </div>

      {/* Shapes */}
      <FloatingShape
        className="bottom-1/4 right-1/4 w-20 h-20 border-2 border-primary/20 rounded-full"
        delay={0.4}
      />
      <FloatingShape
        className="top-1/4 right-1/3 w-16 h-16 border-2 border-accent/20 rotate-45"
        delay={0.7}
      />

      {/* Connector lines */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none"
        style={{ zIndex: 0 }}
      >
        <path
          d="M 100 200 Q 200 150 300 250"
          stroke="var(--primary)"
          strokeWidth="2"
          fill="none"
          strokeDasharray="4"
          className="animate-dash"
        />
        <path
          d="M 600 300 Q 500 350 400 320"
          stroke="var(--accent)"
          strokeWidth="2"
          fill="none"
          strokeDasharray="4"
          className="animate-dash"
        />
      </svg>
    </>
  );
}

export default function NotFound() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
  }, []);

  return (
    <main className="min-h-screen w-full flex items-center justify-center relative overflow-hidden bg-background text-foreground p-6">
      {/* Page background */}
      <div className="absolute inset-0 bg-background" aria-hidden="true" />

      {/* Decorative elements */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <DecorativeElements />
      </div>

      {/* Main content */}
      <div className="flex-1 flex flex-col items-center justify-center p-6 relative z-10">
        <div
          className={`text-center space-y-6 max-w-lg mx-auto rounded-3xl bg-card text-card-foreground p-8 sm:p-12 neu-flat transition-all duration-700 ${
            mounted
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-8"
          }`}
        >
          {/* Title */}
          <h1 className="text-5xl md:text-6xl font-bold text-foreground text-balance leading-tight">
            Something went wrong
          </h1>

          {/* Description */}
          <div className="space-y-3">
            <p className="text-lg text-muted-foreground text-balance leading-relaxed">
              An unexpected error occurred while loading this page.
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-6">
            <Link
              href="/"
              className="inline-flex w-full sm:w-auto items-center justify-center rounded-full bg-primary px-8 py-3 text-base font-semibold text-primary-foreground neu-sm transition-all duration-200 active:neu-pressed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]"
            >
              Go to Homepage
            </Link>
            <Link
              href="/dashboard"
              className="inline-flex w-full sm:w-auto items-center justify-center rounded-full bg-secondary px-8 py-3 text-base font-semibold text-secondary-foreground neu-sm transition-all duration-200 active:neu-pressed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]"
            >
              Open Dashboard
            </Link>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%,
          100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-20px);
          }
        }
        .animate-float {
          animation: float 4s ease-in-out infinite;
        }
        @keyframes dash {
          to {
            stroke-dashoffset: -20;
          }
        }
        :global(.animate-dash) {
          animation: dash 1s linear infinite;
        }
      `}</style>
    </main>
  );
}
