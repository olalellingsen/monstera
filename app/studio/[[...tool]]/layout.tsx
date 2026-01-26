export default function Layout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        style={{
          height: "100vh",
          margin: 0,
          backgroundColor: "#000000",
        }}
      >
        {children}
      </body>
    </html>
  );
}
