import "@fortawesome/fontawesome-free/css/all.min.css";
import "./fonts.css";

export const metadata = {
  title:
    "Raptor Web Design | Professional Website Design Services | (877) 514-4860",
  icons: { icon: "/assets/images/raptor-favicon.svg" },
};
export const viewport = {
  width: "device-width",
  initialScale: 1,
  shrinkToFit: false,
};
export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="stylesheet" href="/assets/css/style.css" />
        <link rel="stylesheet" href="/assets/css/style-web.css" />
        <link rel="stylesheet" href="/assets/css/responsive.css" />
        <link rel="stylesheet" href="/assets/css/theme.css" />
      </head>
      <body>{children}</body>
    </html>
  );
}
