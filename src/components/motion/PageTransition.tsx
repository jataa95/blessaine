import { ViewTransition, type ReactNode } from "react";

/**
 * Wraps a page so it rises in and blurs out on navigation.
 * Lives in each page (not the layout), because layouts persist across routes.
 */
export function PageTransition({ children }: { children: ReactNode }) {
  return (
    <ViewTransition enter="page" exit="page" default="none">
      <div>{children}</div>
    </ViewTransition>
  );
}
