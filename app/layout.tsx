import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CartDrawer } from "@/components/cart/CartDrawer";

export const metadata: Metadata = {
  title: {
    default: "Luna Rosa · Beauty & Lifestyle",
    template: "%s · Luna Rosa"
  },
  description:
    "Pequeños rituales para mujeres que se quieren. Fragancias, skincare y accesorios hechos con cariño desde Colombia.",
  openGraph: {
    title: "Luna Rosa",
    description:
      "Pequeños rituales para mujeres que se quieren. Hecho con cariño desde Colombia.",
    type: "website",
    locale: "es_CO"
  }
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
        <CartDrawer />
      </body>
    </html>
  );
}
