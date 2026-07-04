import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import ContactForm from "./ContactForm";

export const revalidate = 3600 // Revalidate every hour


export default async function ContactPage() {
  const page = await prisma.page.findUnique({
    where: { slug: "contact" },
  });

  if (!page) {
    notFound();
  }

  const contactInfo = page.blocks && typeof page.blocks === 'object' ? page.blocks as any : {};

  return <ContactForm contactInfo={contactInfo} />;
}
