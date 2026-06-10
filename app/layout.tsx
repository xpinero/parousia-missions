import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Parousia Mission",
  description:
    "Restoring lives through health, training, agriculture, and media ministry in Ethiopia.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
