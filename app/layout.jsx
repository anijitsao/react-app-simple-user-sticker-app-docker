// import Roboto from Next JS
import { Roboto } from "next/font/google";

import Title from "@/components/Title";

// css
import "@/styles/app.css";

const roboto = Roboto({
  weight: ["300", "400", "700"],
});

export const metadata = {
  title: "Simple User Sticker",
  description: "Simple User Sticker Application using React JS and Next JS",
};
export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={roboto.className}>
        <main className="container">
          <Title />
          {children}
        </main>
      </body>
    </html>
  );
}
