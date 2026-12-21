import Confetti from './confetti';

export default function Home() {
  return (
    <main>
      <Confetti />
      <h1>
        Página em manutenção <span aria-hidden="true">🚧</span>
      </h1>
      <p>
        Estamos construindo esta página como estudo do{' '}
        <a href="https://curso.dev" target="_blank" rel="noopener noreferrer">
          curso.dev
        </a>
        , usando IA, para recriar o TabNews.
      </p>
      <p>
        Volte em breve! <span aria-hidden="true">🚀</span>
      </p>
    </main>
  );
}
