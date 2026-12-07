import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Contact",
  description: "Email, phone, LinkedIn and CV for Zakariya Sayed, marketing manager in Mumbai.",
};

export default function ContactPage() {
  return (
    <>
      <Nav />
      <main className="flex min-h-[100svh] flex-col justify-center bg-lime pt-32 sm:pt-24">
        <Footer />
      </main>
    </>
  );
}
