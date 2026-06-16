import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";

export type Route =
  | { name: "home" }
  | { name: "products" }
  | { name: "product"; id: string }
  | { name: "cart" }
  | { name: "checkout" }
  | { name: "contact" }
  | { name: "about" };

type RouterCtx = {
  route: Route;
  go: (route: Route) => void;
};

const Ctx = createContext<RouterCtx | null>(null);

function parseHash(): Route {
  const hash = window.location.hash.replace(/^#\/?/, "");
  if (!hash || hash === "home") return { name: "home" };
  if (hash === "products") return { name: "products" };
  if (hash === "cart") return { name: "cart" };
  if (hash === "checkout") return { name: "checkout" };
  if (hash === "contact") return { name: "contact" };
  if (hash === "about") return { name: "about" };
  if (hash.startsWith("product/")) {
    const id = hash.split("/")[1];
    return { name: "product", id };
  }
  return { name: "home" };
}

function stringifyRoute(r: Route): string {
  switch (r.name) {
    case "home":
      return "#/home";
    case "products":
      return "#/products";
    case "product":
      return `#/product/${r.id}`;
    case "cart":
      return "#/cart";
    case "checkout":
      return "#/checkout";
    case "contact":
      return "#/contact";
    case "about":
      return "#/about";
  }
}

export function RouterProvider({ children }: { children: ReactNode }) {
  const [route, setRoute] = useState<Route>(() => parseHash());

  useEffect(() => {
    const onHash = () => setRoute(parseHash());
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  const go = useCallback((r: Route) => {
    window.location.hash = stringifyRoute(r);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  return <Ctx.Provider value={{ route, go }}>{children}</Ctx.Provider>;
}

export function useRouter() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useRouter must be used inside RouterProvider");
  return c;
}
