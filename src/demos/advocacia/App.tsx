import Layout from "./Layout";
import type { PageKey } from "./data";
import { Areas, Contato, Escritorio, Inicio, Publicacoes } from "./pages";

const CONTENT = { inicio: Inicio, areas: Areas, escritorio: Escritorio, publicacoes: Publicacoes, contato: Contato };

export default function AdvocaciaApp({ page }: { page: PageKey }) {
  const Content = CONTENT[page];
  return (
    <Layout page={page}>
      <Content />
    </Layout>
  );
}
