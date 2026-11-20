import type { Metadata } from "next";
import CtaBanner from "@/components/CtaBanner";
import PageBanner from "@/components/PageBanner";
import AwardsShowcase from "@/components/AwardsShowcase";

export const metadata: Metadata = {
  title: "Awards & Recognition",
  description:
    "Awards and recognition received by Sai Seva Sangh and Sri Satya Sai Vidya Mandir for education, women's empowerment and social impact.",
};

export default function AwardsPage() {
  return (
    <>
      <PageBanner
        crumb="Awards & Recognition"
        image="/images/hero.jpg"
        alt="Schoolgirls of Sri Satya Sai Vidya Mandir reading together"
        title="Awards & Recognition"
        lead="Honours that celebrate our girls, our teachers and 35 years of service in education and women's empowerment."
      />
      <AwardsShowcase />
      <CtaBanner />
    </>
  );
}
