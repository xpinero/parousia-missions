export const siteConfig = {
  phone: "+251 94 084 5446",
  phoneHref: "tel:+251940845446",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "info@parousiamission.org",
  facebook: "https://www.facebook.com/parousiamission",
  address: {
    en: "Addis Ababa, Ethiopia",
    am: "አዲስ አበባ፣ ኢትዮጵያ",
  },
  donate: {
    paypal:
      process.env.NEXT_PUBLIC_DONATE_PAYPAL_URL ||
      process.env.NEXT_PUBLIC_DONATE_URL ||
      "",
    mobileMoney: process.env.NEXT_PUBLIC_DONATE_MOBILE_MONEY || "",
    bankContact: true,
  },
  formspreeId: process.env.NEXT_PUBLIC_FORMSPREE_ID || "",
};

export type DonationMethod = {
  id: string;
  icon: "paypal" | "bank" | "mobile" | "contact";
  envKey?: keyof typeof siteConfig.donate;
};

export const donationMethods: DonationMethod[] = [
  { id: "paypal", icon: "paypal", envKey: "paypal" },
  { id: "mobileMoney", icon: "mobile", envKey: "mobileMoney" },
  { id: "bank", icon: "bank" },
  { id: "international", icon: "contact" },
];
