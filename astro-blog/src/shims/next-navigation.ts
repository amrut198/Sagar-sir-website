export const usePathname = () => (typeof window === "undefined" ? "/blogs" : window.location.pathname);
