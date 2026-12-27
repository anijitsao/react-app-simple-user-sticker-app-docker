import Title from "@/components/Title";

// css
import "@/styles/app.css";

export const metadata = {
  title: "Simple User Sticker",
  description: "Simple User Sticker Application using React JS and Next JS",
};
export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        <main className="container">
          <Title />
          {children}
        </main>
      </body>
    </html>
  );
}
