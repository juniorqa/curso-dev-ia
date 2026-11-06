import "./globals.css";

export const metadata = {
  title: "Nossas Contas",
  description: "Vamos organizar nossas contas e controlar nossos gastos juntos.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
