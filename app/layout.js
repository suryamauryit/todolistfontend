// import "./globals.css";

// export const metadata = {
//   title: "TODO App",
//   description: "TODO Auth App",
// };

// export default function RootLayout({ children }) {
//   return (
//     <html lang="en">
//       <body>{children}</body>
//     </html>
//   );
// }

// export default function HomePage() {
//   return <h1>Hello TODO App</h1>;
// }


import "./globals.css";
import Providers from "./providers";

export const metadata = {
  title: "TODO App",
  description: "TODO Auth App",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gray-100">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}