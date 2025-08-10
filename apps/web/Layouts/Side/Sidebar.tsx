"use client";

import React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { LayoutGrid, Menu, X } from "lucide-react";

// NOTE: Replace these with your real project imports
import { useAuth } from "../../context/AuthContext";
import {
  type LinkTypes,
  AdminLinks,
  UserLinks,
  EmployerLinks,
} from "./navlinks";

export default function SideBar() {
  const { user, logout } = useAuth();
  const pathname = usePathname();
  const router = useRouter();

  const [links, setLinks] = React.useState<LinkTypes[]>([]);
  const [openMobile, setOpenMobile] = React.useState(false);

  // Account menu (small modal) state
  const [showAccountMenu, setShowAccountMenu] = React.useState(false);
  const accountBtnRef = React.useRef<HTMLButtonElement | null>(null);
  const accountMenuRef = React.useRef<HTMLDivElement | null>(null);

  React.useEffect(() => {
    if (!user) {
      setLinks([]);
      return;
    }
    const role = user.role.toLowerCase();
    if (role === "admin") setLinks(AdminLinks);
    else if (role === "user") setLinks(UserLinks);
    else setLinks(EmployerLinks);
  }, [user]);

  const closeMobile = () => setOpenMobile(false);

  // Close account menu on outside click and Escape
  React.useEffect(() => {
    function onDocClick(e: MouseEvent) {
      const target = e.target as Node;
      if (
        showAccountMenu &&
        accountMenuRef.current &&
        accountBtnRef.current &&
        !accountMenuRef.current.contains(target) &&
        !accountBtnRef.current.contains(target)
      ) {
        setShowAccountMenu(false);
      }
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setShowAccountMenu(false);
    }
    document.addEventListener("mousedown", onDocClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDocClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [showAccountMenu]);

  // Helpers to find Profile/Logout link objects from same source
  const profileLink = React.useMemo(
    () =>
      links.find(
        (l) =>
          l.name.toLowerCase() === "profile" ||
          l.name.toLowerCase() === "my profile"
      ),
    [links]
  );
  const logoutLink = React.useMemo(
    () => links.find((l) => l.name.toLowerCase() === "logout"),
    [links]
  );

  // Filter out Profile/Logout from the main list
  const mainLinks = React.useMemo(
    () =>
      links.filter(
        (l) =>
          l.name.toLowerCase() !== "logout" &&
          l.name.toLowerCase() !== "profile" &&
          l.name.toLowerCase() !== "my profile"
      ),
    [links]
  );

  return (
    <div className="flex h-full bg-white text-neutral-900">
      {/* Mobile overlay */}
      {openMobile && (
        <button
          aria-label="Close sidebar overlay"
          onClick={closeMobile}
          className="fixed inset-0 z-40 bg-black/40 md:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        className={[
          "fixed z-50 flex h-full w-72 flex-col border-r border-border-100 bg-white transition-transform duration-200 md:static md:translate-x-0",
          openMobile ? "translate-x-0" : "-translate-x-full md:translate-x-0",
        ].join(" ")}
        aria-label="Sidebar"
      >
        {/* Brand header */}
        <div className="flex items-center gap-2 border-b border-border-100 px-4 py-4">
          <div className="flex size-8 items-center justify-center rounded-md bg-gradient-to-b from-brand-900 via-brand-800 to-brand-950 ">
            <LayoutGrid aria-hidden className="size-4 text-brand-400" />
          </div>

          <div className="min-w-0">
            <div>
              <span className="flex items-center justify-center text-text-dark-900 font-bold cursor-pointer">
                Morph{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-800 via-brand-600 to-brand-500">
                  Skill
                </span>
              </span>
            </div>
            <div className="truncate text-xs capitalize text-neutral-500">
              {user?.role ?? "guest"}
            </div>
          </div>

          <span className="ml-auto rounded-sm bg-neutral-100 px-2 py-0.5 text-[10px] font-medium text-neutral-700">
            Pro
          </span>

          <button
            className="ml-2 inline-flex size-8 items-center justify-center rounded-md hover:bg-neutral-100 md:hidden"
            aria-label="Close sidebar"
            onClick={() => setOpenMobile(false)}
          >
            <X className="size-4" />
          </button>
        </div>

        {/* Navigation */}
        <nav
          aria-label="Main navigation"
          className="flex min-h-0 flex-1 flex-col"
        >
          <div className="flex-1 overflow-y-auto px-2 py-3">
            <p className="px-2 pb-2 text-xs font-medium uppercase tracking-wide text-neutral-500">
              Navigation
            </p>

            <ul className="space-y-1">
              {mainLinks.map((item) => {
                const isActive =
                  item.path === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.path);
                const Icon = item.Icon;
                return (
                  <li key={item.name}>
                    <Link
                      href={item.path}
                      onClick={closeMobile}
                      aria-current={isActive ? "page" : undefined}
                      className={[
                        "flex items-center gap-2 rounded-md px-3 py-2 text-sm transition-colors",
                        isActive
                          ? "bg-neutral-100 text-neutral-900"
                          : "text-neutral-700 hover:bg-neutral-50 hover:text-neutral-900",
                      ].join(" ")}
                    >
                      {Icon ? (
                        <Icon aria-hidden className="size-4 opacity-80" />
                      ) : null}
                      <span className="truncate">{item.name}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Bottom account row with small modal */}
          <div className="relative border-t border-border-100 p-2">
            <button
              ref={accountBtnRef}
              type="button"
              onClick={() => setShowAccountMenu((s) => !s)}
              aria-haspopup="menu"
              aria-expanded={showAccountMenu}
              className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-left text-sm text-neutral-700 hover:bg-neutral-50 hover:text-neutral-900"
            >
              <div className="flex size-8 items-center justify-center rounded-md bg-neutral-100 text-neutral-700">
                {/* Simple initials circle */}
                <span className="text-xs font-semibold">
                  {(user?.email ?? "guest").slice(0, 2).toUpperCase()}
                </span>
              </div>
              <div className="min-w-0">
                <div className="truncate text-sm font-medium">
                  {user?.email ?? "guest@example.com"}
                </div>
                <div className="truncate text-xs text-neutral-500">
                  {user?.role ?? "guest"}
                </div>
              </div>
              <span className="ml-auto inline-flex items-center justify-center rounded-md p-1 text-neutral-500 hover:text-neutral-900">
                {/* Use Menu icon to indicate menu */}
                <Menu className="size-4" aria-hidden />
                <span className="sr-only">Open account menu</span>
              </span>
            </button>

            {/* Small modal with Profile + Logout (not visible with other links) */}
            {showAccountMenu && (
              <div
                ref={accountMenuRef}
                role="menu"
                aria-label="Account menu"
                className="absolute inset-x-2 bottom-14 z-50 rounded-md border bg-white p-1 shadow-md"
              >
                <ul className="space-y-1">
                  {profileLink && (
                    <li>
                      {/* Using the same HTML tag style as footer: button for actions */}
                      <button
                        type="button"
                        onClick={() => {
                          router.push(profileLink.path);
                          setShowAccountMenu(false);
                          closeMobile();
                        }}
                        className={[
                          "flex w-full items-center gap-2 rounded-md px-3 py-2 text-sm transition-colors",
                          pathname.startsWith(profileLink.path)
                            ? "bg-neutral-100 text-neutral-900"
                            : "text-neutral-700 hover:bg-neutral-50 hover:text-neutral-900",
                        ].join(" ")}
                      >
                        {profileLink.Icon ? (
                          <profileLink.Icon
                            aria-hidden
                            className="size-4 opacity-80"
                          />
                        ) : null}
                        <span className="truncate capitalize">
                          {profileLink.name}
                        </span>
                      </button>
                    </li>
                  )}

                  {logoutLink && (
                    <li>
                      <button
                        type="button"
                        onClick={() => {
                          // call your real logout here
                          logout?.();
                          setShowAccountMenu(false);
                          closeMobile();
                        }}
                        className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-sm text-neutral-700 transition-colors hover:bg-neutral-50 hover:text-neutral-900"
                      >
                        {logoutLink.Icon ? (
                          <logoutLink.Icon
                            aria-hidden
                            className="size-4 opacity-80"
                          />
                        ) : null}
                        <span className="truncate capitalize">
                          {logoutLink.name}
                        </span>
                      </button>
                    </li>
                  )}
                </ul>
              </div>
            )}
          </div>
        </nav>
      </aside>
    </div>
  );
}
