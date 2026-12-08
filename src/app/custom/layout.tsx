import type { ReactNode } from "react";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Custom Pet Order",
  description:
    "Upload a photo of your dog, cat, or pet to order a custom 3D printed PLA figurine.",
  path: "/custom",
});

export default function CustomLayout({ children }: { children: ReactNode }) {
  return children;
}
