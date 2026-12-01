import type { Metadata } from "next";
import Privacy from "@/components/Privacy/Privacy";

export const metadata: Metadata = {
  title: "Угода користувача",
  description: "Умови оформлення замовлень Krossava, оплати, доставки та повернення товарів.",
  alternates: { canonical: "/privacy" },
};

export default function PolicyPage() {
  return <Privacy />;
}
