import ContactPage from "@/features/contact/components/contactPage";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  alternates: {
    canonical: "/contact",
  },
};

export default function Contacts() {
  return (
    <ContactPage/>
  )
}