export default function Footer() {
  return (
    <footer className="border-t border-border bg-cream-dark/40 py-8">
      <div className="mx-auto flex w-[90%] flex-col items-center justify-between gap-3 text-center sm:flex-row sm:text-left">
        <p className="text-sm text-brown-muted">
          © {new Date().getFullYear()} Isabel Wong. All rights reserved.
        </p>
        <p className="font-display text-lg text-brown-deep">
          Built with care · Web &amp; Mobile
        </p>
      </div>
    </footer>
  );
}
