import ContactPage from "@/features/contact/components/contactPage";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact EzyShop for help with products, orders, and your shopping experience.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact EzyShop",
    description: "Contact EzyShop for help with products, orders, and your shopping experience.",
  },
};

export default function Contacts() {
  return (
    <ContactPage/>
  )
}