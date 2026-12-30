import MainHeader from "@/components/main-header/main-header";
import Footer from "@/components/layout/footer";
import "./globals.css";

const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const metadata = {
  metadataBase: new URL(host ? `https://${host}` : "http://localhost:3000"),
  title: { default: "NextLevel Food", template: "%s | NextLevel Food" },
  description:
    "Recipes from Kenya and around the world, with a meal planner, shopping list and step-by-step cook mode.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <a className="skip" href="#content">
          Skip to content
        </a>
        <MainHeader />
        <div id="content">{children}</div>
        <Footer />
      </body>
    </html>
  );
}
