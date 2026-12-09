import type { Metadata } from "next";
import { privateMetadata } from "../lib/seo";

export const metadata: Metadata = {
  ...privateMetadata,
  title: "لوحة الحمل",
  description: "لوحة خاصة لمتابعة تقدم الحمل وحساب موعد الولادة المتوقع.",
};

export default function DashboardLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}