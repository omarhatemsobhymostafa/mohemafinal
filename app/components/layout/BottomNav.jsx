
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "../auth/AuthProvider";

const BottomNav = () => {
  const pathname = usePathname();
  const { user, status, signOut } = useAuth();
  const dashboardPath =
    status === "unauthenticated" || status === "error"
      ? "/sign-in"
      : "/dashboard";

  const navItems = [
    {
      href: user ? "/home" : dashboardPath,
      icon: "home",
      label: user ? "الرئيسية" : "لوحة التحكم",
      active: user
        ? pathname.startsWith("/home")
        : pathname.startsWith("/dashboard"),
    },
    ...(user
      ? [{
          href: "/dashboard",
          icon: "pregnant_woman",
          label: "لوحة الحمل",
          active: pathname.startsWith("/dashboard"),
        }]
      : []),
    {
      href: "/journey/week_4",
      icon: "calendar_month",
      label: "أسبوع",
      active: pathname.startsWith("/journey"),
    },
    {
      href: "/child-journey",
      icon: "child_care",
      label: "نمو الطفل",
      active: pathname.startsWith("/child-journey"),
    },
    ...(user?.role === "admin"
      ? [{
          href: "/panel",
          icon: "admin_panel_settings",
          label: "الإدارة",
          active: pathname.startsWith("/panel"),
        }]
      : []),
  ];

  return (
    <nav
      dir="rtl"
      className="
        fixed bottom-3 left-3 right-3 z-50
        mx-auto max-w-md
        md:hidden
        rounded-[26px]
        border border-outline-variant/60
        bg-surface-container-lowest/95
        shadow-[0_8px_30px_rgba(0,0,0,0.10)]
        backdrop-blur-xl
        px-5 py-2
        pb-[calc(0.5rem+env(safe-area-inset-bottom))]
      "
    >
      <div className="flex items-center justify-between">
        <div className="flex flex-1 items-center justify-around">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`
                relative flex flex-col items-center
                px-2 py-2 sm:px-4
                transition-all duration-200
                ${
                  item.active
                    ? "text-primary"
                    : "text-on-surface-variant"
                }
              `}
            >
              {item.active && (
                <div
                  aria-hidden="true"
                  className="
                    absolute inset-0
                    -z-10
                    m-auto h-11/12 w-2/3
                    rounded-full
                    bg-primary-container
                    opacity-30
                    blur-sm
                  "
                />
              )}
              <span
                className={`
                  material-symbols-outlined
                  mb-1
                  text-[24px]
                  transition-transform duration-200
                  ${item.active ? "scale-110" : ""}
                `}
              >
                {item.icon}
              </span>
              <span
                className={`
                  whitespace-nowrap text-[10px]
                  transition-all duration-200
                  ${item.active ? "font-bold" : "font-medium"}
                `}
              >
                {item.label}
              </span>
            </Link>
          ))}
        </div>

        <div className="mx-2 h-8 w-px bg-outline-variant/50" />

        {user ? (
          <button
            type="button"
            onClick={signOut}
            aria-label="تسجيل الخروج"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-container text-on-primary-container"
          >
            <span className="material-symbols-outlined">logout</span>
          </button>
        ) : (
          <div className="flex items-center gap-1">
            <Link
              href="/sign-in"
              aria-label="تسجيل الدخول"
              className="rounded-xl bg-primary px-2.5 py-2 text-[11px] font-bold text-on-primary shadow-sm transition-transform hover:scale-105 active:scale-95"
            >
              تسجيل الدخول
            </Link>
          </div>
        )}

      </div>
    </nav>
  );
};

export default BottomNav;
