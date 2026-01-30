import "./globals.css";

export const metadata = {
  title: "FoodCorner Notifications",
  description: "Notification microservice",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
