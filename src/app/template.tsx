// A template re-mounts on every navigation, so each page fades in quickly.
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="page-fade">{children}</div>;
}
