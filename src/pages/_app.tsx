import type { AppProps } from "next/app";
import Script from "next/script";
import { useRouter } from "next/router";
import { useEffect } from "react";
import { usePageReveal } from "../hooks/use-page-reveal";
import { TrainerDialogProvider } from "../components/hub/trainer-dialog";
import { PageTransition } from "../components/hub/page-transition";
import { display } from "../styles/fonts";
import "../styles/globals.css";

const GA_ID = process.env.NEXT_PUBLIC_GOOGLE_ACCOUNT_ID;

export default function App({ Component, pageProps }: AppProps) {
  const router = useRouter();
  // Different article/program IDs are different pages; filter/hash updates are not.
  usePageReveal(router.asPath.split(/[?#]/)[0], router.locale);

  useEffect(() => {
    const handleRouteChange = (url: string) => {
      const gtag = (window as Window & { gtag?: (...args: unknown[]) => void })
        .gtag;
      gtag?.("config", GA_ID, { page_path: url });
    };
    router.events.on("routeChangeComplete", handleRouteChange);
    return () => {
      router.events.off("routeChangeComplete", handleRouteChange);
    };
  }, [router.events]);

  return (
    <>
      {GA_ID && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
            strategy="afterInteractive"
          />
          <Script id="google-analytics" strategy="afterInteractive">
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${GA_ID}');
            `}
          </Script>
        </>
      )}
      {/* The font variables and the base family live on this wrapper; the
          menu and trainer dialogs render inside it and inherit both. */}
      <div className={`${display.variable} font-sans`}>
        <TrainerDialogProvider>
          <Component {...pageProps} />
        </TrainerDialogProvider>
        <PageTransition />
      </div>
    </>
  );
}
