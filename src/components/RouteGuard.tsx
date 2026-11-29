"use client";

import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import { routes, protectedRoutes } from "@/resources/once-ui.config";
import NotFound from "@/app/not-found";

const ProtectedContent = dynamic(() => import("./ProtectedContent"));

interface RouteGuardProps {
  children: React.ReactNode;
}

// Public routes can render on the server. Only a configured protected route
// needs the asynchronous session check and password form.
function RouteGuard({ children }: RouteGuardProps) {
  const pathname = usePathname() || "/";
  const direct = routes[pathname as keyof typeof routes];
  const enabled =
    direct ??
    ["/blog", "/work"].some(
      (base) => pathname.startsWith(base + "/") && routes[base as keyof typeof routes],
    );
  if (!enabled) return <NotFound />;
  return protectedRoutes[pathname as keyof typeof protectedRoutes] ? (
    <ProtectedContent key={pathname}>{children}</ProtectedContent>
  ) : (
    <>{children}</>
  );
}

export { RouteGuard };
