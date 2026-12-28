import type { Metadata } from "next";
import { APP_NAME } from "./store-listing";

const description =
  "A screen time app for iPhone that never blocks. Hitomazu asks one question before you open the apps you choose, then leaves the choice to you. Free for one app.";

export const metadata: Metadata = {
  title: APP_NAME,
  description,
  alternates: {
    canonical: "/hitomazu/en",
    languages: {
      ja: "/hitomazu",
      en: "/hitomazu/en",
      "x-default": "/hitomazu/en",
    },
  },
  openGraph: {
    title: `${APP_NAME} | Naoyuki Masuda`,
    description,
    url: "https://www.naoyuki0920.com/hitomazu/en",
    siteName: "Naoyuki Masuda",
    locale: "en_US",
    alternateLocale: "ja_JP",
    type: "website",
    images: [{ url: "/image/og-hitomazu-en.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <div lang="en">{children}</div>;
}
