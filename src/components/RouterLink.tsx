import type { AnchorHTMLAttributes, ReactNode } from "react";

type RouterLinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
  to: string;
  params?: Record<string, string>;
  activeProps?: { className?: string };
  activeOptions?: { exact?: boolean };
  children: ReactNode;
};

function buildPath(to: string, params?: Record<string, string>) {
  let path = to;
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      path = path.replace(`$${key}`, encodeURIComponent(value));
      path = path.replace(`:${key}`, encodeURIComponent(value));
    });
  }
  return path.replace(/\/\/$/, "/");
}

export function Link({ to, params, activeProps, activeOptions, className = "", onClick, children, ...props }: RouterLinkProps) {
  const href = buildPath(to, params);
  const currentPath = typeof window !== "undefined" ? window.location.pathname : "/";
  const isActive = activeOptions?.exact ? currentPath === href : currentPath === href || currentPath.startsWith(`${href}/`);
  const finalClassName = [className, isActive ? activeProps?.className : ""].filter(Boolean).join(" ");

  return (
    <a
      href={href}
      className={finalClassName}
      onClick={(event) => {
        onClick?.(event);
        if (
          event.defaultPrevented ||
          event.metaKey ||
          event.ctrlKey ||
          event.shiftKey ||
          event.altKey ||
          props.target === "_blank"
        ) {
          return;
        }
        event.preventDefault();
        window.history.pushState({}, "", href);
        window.dispatchEvent(new PopStateEvent("popstate"));
        window.scrollTo({ top: 0, behavior: "smooth" });
      }}
      {...props}
    >
      {children}
    </a>
  );
}
