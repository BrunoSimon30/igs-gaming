import "./globals.css";
import "../assets/css/base.css";
import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "IGS | Innovative Game Studio",
  description:
    "Our mission is relentless. At IGS, we yearn for uncharted waters and go beyond creating mere games. We're all about crafting heart-pounding experiences that pump up the adrenaline, ignite joy, and leave players thrilled beyond measure. Just like old times but better than ever!",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <main id="maindiv">
          <div>{children}</div>
        </main>
      </body>
    </html>
  );
}
