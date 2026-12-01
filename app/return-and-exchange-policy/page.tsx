import type { Metadata } from "next";
import ReturnAndExchangePolicy from "@/components/Privacy/ReturnAndExchangePolicy";

export const metadata: Metadata = {
  title: "Повернення та обмін",
  description: "Повернення та обмін взуття Krossava протягом 14 днів: умови, порядок звернення, зворотна доставка та повернення коштів.",
  alternates: { canonical: "/return-and-exchange-policy" },
};

export default function ReturnAndExchangePolicyPage() {
  return <ReturnAndExchangePolicy />;
}
