import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-background text-foreground flex items-center justify-center px-6">
      <div className="max-w-md w-full rounded-sm border border-border bg-surface-elevated p-8 text-center">
        <p className="font-meta text-xs uppercase text-primary mb-2">404 / NOT FOUND</p>
        <h1 className="font-editorial text-3xl text-foreground">Page Not Found</h1>
        <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
          The page you are looking for does not exist or has moved.
        </p>
        <a
          href="/"
          className="mt-6 inline-flex items-center gap-2 rounded-sm bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:opacity-92 transition-opacity"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Portfolio</span>
        </a>
      </div>
    </div>
  );
}
