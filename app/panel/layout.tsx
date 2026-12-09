import type { Metadata } from "next";
import { privateMetadata } from "../lib/seo";

export const metadata: Metadata = {
  ...privateMetadata,
  title: "لوحة إدارة المحتوى",
  description: "لوحة خاصة لإدارة محتوى أسابيع الحمل.",
};

export default function PanelLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}