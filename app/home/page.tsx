"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useAuth } from "../components/auth/AuthProvider";
import PageSkeleton from "../components/ui/PageSkeleton";

export default function HomePage() {
  const router = useRouter();
  const { user, status, error: authError } = useAuth();

  useEffect(() => {
    if (status === "unauthenticated") {
      // Do not render protected feature cards before session restoration.
      router.replace("/sign-in");
    }
  }, [router, status]);

  if (status === "error") {
    return (
      <main
        dir="rtl"
        className="flex min-h-screen items-center justify-center bg-[#121214] px-6 text-center text-[#f5eef0]"
      >
        {authError ?? "تعذر التحقق من الحساب. أعيدي تحميل الصفحة."}
      </main>
    );
  }

  if (status === "loading" || !user) return <PageSkeleton />;

  const firstName = user.name.trim().split(/\s+/)[0] || user.name;
  const features = [
    {
      href: "/dashboard",
      icon: "dashboard",
      title: "لوحة الحمل",
      description: "إدارة بيانات الحمل والوصول إلى أدوات المتابعة.",
    },
    {
      href: "/journey",
      icon: "calendar_month",
      title: "الحمل أسبوعًا بأسبوع",
      description: "تصفحي مراحل الحمل وتطورات الجنين.",
    },
    {
      href: "/child-journey",
      icon: "child_care",
      title: "مراحل نمو الطفل",
      description: "تابعي مراحل نمو الطفل ومعلومات الرعاية.",
    },
    {
      href: "/dashboard#pregnancy-date-calculator",
      icon: "edit_calendar",
      title: "حاسبة الحمل",
      description: "أدخلي تاريخ آخر دورة لحساب تقدم الحمل.",
    },
    {
      href: "/dashboard#weekly-advice",
      icon: "auto_awesome",
      title: "نصيحة الأسبوع",
      description: "اطلعي على نصيحة ملائمة لأسبوع الحمل.",
    },
    ...(user.role === "admin"
      ? [
          {
            href: "/panel",
            icon: "admin_panel_settings",
            title: "لوحة الإدارة",
            description: "إدارة محتوى المنصة وإعداداتها.",
          },
        ]
      : []),
  ];

  return (
    <main
      dir="rtl"
      className="min-h-screen bg-[#121214] px-4 py-6 pb-32 text-[#f5eef0] antialiased sm:px-8 sm:py-8 lg:px-12 lg:py-10 lg:pb-12"
    >
      <div className="mx-auto grid w-full max-w-7xl gap-6 lg:gap-8">
        <div className="grid gap-5 lg:grid-cols-[minmax(0,1.35fr)_minmax(300px,0.65fr)] lg:gap-6">
          <section className="flex min-h-64 flex-col justify-center rounded-2xl border border-[#302a2d] bg-[#211f26] p-6 sm:p-8 lg:p-10">
            <span className="inline-flex w-fit items-center gap-2 rounded-full border border-[#633642] bg-[#3a2027] px-3 py-1 text-xs text-[#ffb2be]">
              <span aria-hidden="true" className="material-symbols-outlined text-sm">
                favorite
              </span>
              مساحتكِ لمتابعة رحلة الأمومة
            </span>
            <h1 className="mt-4 text-2xl font-extrabold sm:text-3xl lg:text-4xl">
              أهلًا بيكي يا {firstName} 🌸
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-[#bdb5ba] sm:text-base">
              من هنا تقدري توصلي بسهولة لمتابعة الحمل وإدارة بياناتكِ من مكان واحد.
            </p>
          </section>
        </div>

        <section
          aria-labelledby="home-features-title"
          className="grid gap-4"
        >
          <div>
            <h2 id="home-features-title" className="text-lg font-bold">
              ابدئي من هنا
            </h2>
            <p className="mt-1 text-sm text-[#bdb5ba]">
              اختاري ما ترغبين في متابعته.
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
            {features.map((feature) => (
              <Link
                key={feature.href}
                href={feature.href}
                className="flex min-h-28 items-start gap-3 rounded-xl border border-[#302a2d] bg-[#232128] p-4 transition duration-200 hover:-translate-y-0.5 hover:border-[#ffb2be]/50 hover:bg-[#29262e] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ffb2be] lg:min-h-32 lg:p-5"
              >
                <div className="flex h-11 w-11 flex-none items-center justify-center rounded-lg border border-[#302a2d] bg-[#3a2027] text-[#ffb2be]">
                  <span className="material-symbols-outlined text-lg">
                    {feature.icon}
                  </span>
                </div>
                <span>
                  <span className="block text-sm font-bold text-[#f5eef0] lg:text-base">
                    {feature.title}
                  </span>
                  <span className="mt-1 block text-xs leading-5 text-[#bdb5ba] lg:text-sm lg:leading-6">
                    {feature.description}
                  </span>
                </span>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
