import "@fontsource-variable/manrope";
import "@fontsource/playfair-display/400-italic.css";
import "./style.css";
export const metadata = {
  title: "Sorate Properties | Homes in Botswana",
  description: "Explore homes for sale and rent in Botswana.",
  icons: { icon: "/favicon.svg" },
};
export default function Layout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
