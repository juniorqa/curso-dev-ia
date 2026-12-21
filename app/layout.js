import './globals.css';

export const metadata = {
  title: 'Em construção',
  description: 'Estudo do curso.dev com IA para recriar o TabNews.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
