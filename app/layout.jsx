import "../styles/fonts.css";
import "../styles/site.css";

export const metadata = {
  title: "ASCEND — Footwear & Gymwear",
  description: "Performance for every pace. Shop ASCEND concept footwear and gymwear, built for the work wherever it takes you.",
  applicationName: "ASCEND",
};
export const viewport = { width: "device-width", initialScale: 1 };

export default function RootLayout({ children }) {
  return <html lang="en"><body>{children}</body></html>;
}
