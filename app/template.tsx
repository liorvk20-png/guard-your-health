// Gentle fade/slide on every route change (CSS-only, ~320ms — see globals.css).
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="page-fade">{children}</div>;
}
