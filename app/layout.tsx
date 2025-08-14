import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

import { getCat } from "@/actions/home";
import AOS from 'aos';
import 'aos/dist/aos.css';
import { ToastContainer } from 'react-toastify';
import { GoogleTagManager } from '@next/third-parties/google'
import Head from 'next/head';
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: 'SD Campus: India’s Most Affordable Ed-tech Platform for School and Government Entrance Examinations',
  description:
    'SD Campus is India’s premier online learning platform. Trusted by thousands of students...',
  openGraph: {
    type: 'article',
    locale: 'en_US',
    title: 'SD Campus: India’s Most Affordable Ed-tech Platform...',
    description: 'SD Campus is India’s premier online learning platform...',
    url: 'https://store.sdcampus.com/',
    siteName: 'SD Campus',
    images: [
      {
        url: 'https://static.sdcampus.com/assets/app_download_1732957227.png',
        width: 1440,
        height: 754,
        alt: 'SD Campus App Download'
      }
    ]
  }
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <Head>
        <title>SD Campus: India’s Most Affordable Ed-tech Platform for School and Government Entrance Examinations</title>
        <meta name="application-name" content="SD Campus" />
        <meta name="apple-mobile-web-app-title" content="SD Campus" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="p:domain_verify" content="aa8d79331517ab80acdf98ec414b321c"/>
        <meta name="format-detection" content="telephone=no" />
        <meta name="theme-color" content="#ffffff" />
        <meta name="msapplication-TileColor" content="#ffffff" />
        <meta name="msapplication-TileImage" content="https://www.sdcampus.com/mstile-150x150.png" />
        <meta name="msapplication-config" content="https://www.sdcampus.com/browserconfig.xml" />
        <meta name="google-site-verification" content="B2B59D78AE99C8D945049DDDBDBA76FF" />
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width,initial-scale=1" />
        <meta name="msvalidate.01" content="B2B59D78AE99C8D945049DDDBDBA76FF" />
        <link rel="icon" href="https://www.sdcampus.com/favicon.ico" />
        <link rel="apple-touch-icon" href="https://www.sdcampus.com/apple-touch-icon.png" />
        <link rel="manifest" href="https://www.sdcampus.com/manifest.json" />
        <link rel="preconnect" href="https://www.google-analytics.com" />
        <link rel="preconnect" href="https://www.googletagmanager.com" />
        <link rel="preconnect" href="https://www.sdcampus.com" />
        <link rel="preconnect" href="https://static.sdcampus.com" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Geist+Sans:wght@400;500;600;700&family=Geist+Mono:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <link rel="canonical" href="https://www.sdcampus.com/" />
        <meta name="theme-color" content="#ffffff" />
        <meta name="description" content="SD Campus is India’s premier online learning platform. Trusted by thousands of students..." />
        <meta name="keywords" content="SD Campus, Ed-tech, Online Learning, School Exams, Government Exams, Affordable Education" />
        <meta name="author" content="SD Campus" />
        <meta name="robots" content="index, follow" />
        <meta name="google-site-verification" content="B2B59D78AE99C8D945049DDDBDBA76FF" />
        <meta property="og:title" content="SD Campus: India’s Most Affordable Ed-tech Platform..." />
        <meta property="og:description" content="SD Campus is India’s premier online learning platform. Trusted by thousands of students..." />
        <meta property="og:image" content="https://static.sdcampus.com/assets/app_download_1732957227.png" />
        <meta property="og:url" content="https://www.sdcampus.com/" />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="SD Campus" />
        <meta property="og:image:width" content="1440" />
        <meta property="og:image:height" content="754" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="SD Campus: India’s Most Affordable Ed-tech Platform..." />
        <meta name="twitter:description" content="SD Campus is India’s premier online learning platform. Trusted by thousands of students..." />
        <meta name="twitter:image" content="https://static.sdcampus.com/assets/app_download_1732957227.png" />
        <meta name="twitter:site" content="@SDCampus" />
        <meta name="twitter:creator" content="@SDCampus" />
        <meta name="twitter:image:alt" content="SD Campus App Download" />
        <meta name="twitter:domain" content="sdcampus.com" />
        <meta name="google-site-verification" content="B2B59D78AE99C8D945049DDDBDBA76FF" />
        <meta name="msapplication-TileColor" content="#ffffff" />
        <meta name="msapplication-TileImage" content="https://www.sdcampus.com/mstile-150x150.png" />
        <meta name="application-name" content="SD Campus" />
        <meta name="apple-mobile-web-app-title" content="SD Campus" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="format-detection" content="telephone=no" />
        <meta name="theme-color" content="#ffffff" />
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style " content="black-translucent" />
        <meta name="msapplication-TileColor" content="#ffffff" />
        <meta name="msapplication-TileImage" content="https://www.sdcampus.com/mstile-144x144.png" />
        <meta name="msapplication-config" content="https://www.sdcampus.com/browserconfig.xml" />
        <meta name="google-site-verification" content="B2B59D78AE99C8D945049DDDBDBA76FF" />
        <meta name="yandex-verification" content="b2b59d78ae99c8d945049dddbdb76ff" />
        <meta name="alexaVerifyID" content="B2B59D78AE99C8D945049DDDBDBA76FF" />
        <meta name="p:domain_verify" content="b2b59d78ae99c8d945049dddbdb76ff" />
        <meta name="msvalidate.01" content="B2B59D78AE99C8D945049DDDBDBA76FF" />
        <meta name="google-site-verification" content="B2B59D78AE99C8D945049DDDBDBA76FF" />
        <meta name="yandex-verification" content="b2b59d78ae99c8d945049dddbdb76ff" />
        <meta name="alexaVerifyID" content="B2B59D78AE99C8D945049DDDBDBA76FF" />
        <meta name="p:domain_verify" content="b2b59d78ae99c8d945049dddbdb76ff" />
        <meta name="msvalidate.01" content="B2B59D78AE99C8D945049DDDBDBA76FF" />
        <meta name="google-site-verification" content="B2B59D78AE99C8D945049DDDBDBA76FF" />
        <meta name="yandex-verification" content="b2b59d78ae99c8d945049dddbdb76ff" />
        <meta name="alexaVerifyID" content="B2B59D78AE99C8D945049DDDBDBA76FF" />
        <meta name="p:domain_verify" content="b2b59d78ae99c8d945049dddbdb76ff" />
        <meta name="msvalidate.01" content="B2B59D78AE99C8D945049DDDBDBA76FF" />
        <meta name="google-site-verification" content="B2B59D78AE99C8D945049DDDBDBA76FF" />
        <meta name="yandex-verification" content="b2b59d78ae99c8d945049dddbdb76ff" />
        <meta name="alexaVerifyID" content="B2B59D78AE99C8D945049DDDBDBA76FF" />
        <meta name="p:domain_verify" content="b2b59d78ae99c8d945049dddbdb76ff" />
        <meta name="msvalidate.01" content="B2B59D78AE99C8D945049DDDBDBA76FF" />
        <meta name="google-site-verification" content="B2B59D78AE99C8D945049DDDBDBA76FF" />
        <meta name="yandex-verification" content="b2b59d78ae99c8d945049dddbdb76ff" />
        <meta name="alexaVerifyID" content="B2B59D78AE99C8D945049DDDBDBA76FF" />
        <meta name="p:domain_verify" content="b2b59d78ae99c8d945049dddbdb76ff" />
        <meta name="msvalidate.01" content="B2B59D78AE99C8D945049DDDBDBA76FF" />
        <meta name="google-site-verification" content="B2B59D78AE99C8D945049DDDBDBA76FF" />
        <meta name="yandex-verification" content="b2b59d78ae99c8d945049dddbdb76ff" />
        <meta name="alexaVerifyID" content="B2B59D78AE99C8D945049DDDBDBA76FF" />
        <meta name="p:domain_verify" content="b2b59d78ae99c8d945049dddbdb76ff" />
        <meta name="msvalidate.01" content="B2B59D78AE99C8D945049DDDBDBA76FF" />
        <meta name="google-site-verification" content="B2B59D78AE99C8D945049DDDBDBA76FF" />
        <meta name="yandex-verification" content="b2b59d78ae99c8d945049dddbdb76ff" />
        <meta name="alexaVerifyID" content="B2B59D78AE99C8D945049DDDBDBA76FF" />
        <meta name="p:domain_verify" content="b2b59d78ae99c8d945049dddbdb76ff" />
        <meta name="msvalidate.01" content="B2B59D78AE99C8D945049DDDBDBA76FF" />
        <meta name="google-site-verification" content="B2B59D78AE99C8D945049DDDBDBA76FF" />
        <meta name="yandex-verification" content="b2b59d78ae99c8d945049dddbdb76ff" />
        <meta name="alexaVerifyID" content="B2B59D78AE99C8D945049DDDBDBA76FF" />
        <meta name="p:domain_verify" content="b2b59d78ae99c8d945049dddbdb76ff" />
        <meta name="msvalidate.01" content="B2B59D78AE99C8D945049DDDBDBA76FF" />
        <meta name="google-site-verification" content="B2B59D78AE99C8D945049DDDBDBA76FF" />
        <meta name="yandex-verification" content="b2b59d78ae99c8d945049dddbdb76ff" />
        <meta name="alexaVerifyID" content="B2B59D78AE99C8D945049DDDBDBA76FF" />
        <meta name="p:domain_verify" content="b2b59d78ae99c8d945049dddbdb76ff" />
        <meta name="msvalidate.01" content="B2B59D78AE99C8D945049DDDBDBA76FF" />
        <meta name="google-site-verification" content="B2B59D78AE99C8D945049DDDBDBA76FF" /> 
        JSON-LD Structured Data
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org/",
              "@type": "Organization",
              name: "SD Campus: India’s Most Affordable Ed-tech Platform...",
              url: "https://www.sdcampus.com/",
              logo: "https://www.sdcampus.com/logo.png",
              image: "https://static.sdcampus.com/assets/app_download_1732957227.png",
              email: "info@sdempire.co.in",
              description:
                "SD Campus is India’s premier online learning platform...",
              address: {
                "@type": "PostalAddress",
                postalCode: "201005",streetAddress: "Plot No-16, Block 7, Sector 5, Rajendra Nagar",
                addressCountry: "India",
                addressRegion: "Uttar Pradesh",
                addressLocality: "Ghaziabad"
              },
              telephone: "7428394519/7428394520",
              sameAs: [
                "https://www.facebook.com/sdcampus1",
                "https://www.instagram.com/sd_campus/",
                "https://www.youtube.com/@teachingexamssdcampus",
                "https://www.linkedin.com/company/sd-campus/",
                "https://twitter.com/SdCampus?t=954CVu6lwAprPboG5ca6dw&s=09"
              ]
            })
          }}
        />
        
        {/* <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'AW-712270860');
            `,
          }}
        /> */}
        {/* <!-- Google Tag Manager --> */}
        {/* <script>(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
        new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
        j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
        'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
        })(window,document,'script','dataLayer','GTM-TL7L7THB');</script> */}
        {/* <!-- End Google Tag Manager --> */}
        </Head>
        <GoogleTagManager gtmId="GTM-TL7L7THB" />
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased flex flex-col min-h-screen`}
      >
        {/* <!-- Google Tag Manager (noscript) --> */}
        {/* <noscript><iframe src="https://www.googletagmanager.com/ns.html?id=GTM-TL7L7THB"
        height="0" width="0" style="display:none;visibility:hidden"></iframe></noscript> */}
        {/* <!-- End Google Tag Manager (noscript) --> */}

        <main className="flex-grow container mx-auto">
          
          {children}
          {/* <Footer /> */}
          <ToastContainer />
        </main>
      </body>
    </html>
  );
}
