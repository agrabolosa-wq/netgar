import { createFileRoute, Outlet } from "@tanstack/react-router";

// Layout for /actualitat and its resource pages (blogs, guies, noticies, casos-exit).
export const Route = createFileRoute("/actualitat")({
  staticData: { sitemap: false },
  component: () => <Outlet />,
});
