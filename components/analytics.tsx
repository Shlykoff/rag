import Script from "next/script";

// Google Analytics 4, on the live domain only. Visitors from the EU, EEA, UK and
// Switzerland are counted without cookies (consent mode); nothing is for ads.
const snippet = `if(location.hostname==="rag.shlykoff.com"){window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};gtag("consent","default",{ad_storage:"denied",ad_user_data:"denied",ad_personalization:"denied",analytics_storage:"denied",region:["AT","BE","BG","HR","CY","CZ","DK","EE","FI","FR","DE","GR","HU","IE","IS","IT","LV","LI","LT","LU","MT","NL","NO","PL","PT","RO","SK","SI","ES","SE","CH","GB"]});gtag("consent","default",{ad_storage:"denied",ad_user_data:"denied",ad_personalization:"denied",analytics_storage:"granted"});gtag("js",new Date());gtag("config","G-QG2P7PGWNR",{allow_google_signals:false,allow_ad_personalization_signals:false});var s=document.createElement("script");s.async=true;s.src="https://www.googletagmanager.com/gtag/js?id=G-QG2P7PGWNR";document.head.appendChild(s)}`;

export function Analytics() {
  return (
    <Script id="analytics" strategy="afterInteractive">
      {snippet}
    </Script>
  );
}
