import type { Metadata } from "next";
import PrivacyPolicy from "@/components/Privacy/PrivacyPolicy";

export const metadata: Metadata = {
  title: "Політика конфіденційності",
  description: "Як Krossava обробляє контактні дані покупців і дані замовлень.",
  alternates: { canonical: "/privacy-policy" },
};

export default function PolicyPage() {
  return <PrivacyPolicy />;
}
