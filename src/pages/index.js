import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import Modulos from '@site/src/components/Modulos';

import styles from './index.module.css';

const MENU = `========== MENU PRINCIPAL ==========
1 - Gestão de Quartos
2 - Gestão de Clientes
3 - Gestão de Reservas
4 - Gestão de Funcionários
5 - Sair
====================================
Escolha uma opção: 3`;

function Hero() {
  const {siteConfig} = useDocusaurusContext();
  return (
    <header className={styles.hero}>
      <div className={styles.heroInner}>
        <div className={styles.heroText}>
          <Heading as="h1" className={styles.title}>
            O hotel inteiro, a um número de distância.
          </Heading>
          <p className={styles.lead}>{siteConfig.tagline}</p>
          <div className={styles.actions}>
            <Link className="button button--primary button--lg" to="/docs/instalacao">
              Instalar a aplicação
            </Link>
            <Link className="button button--outline button--lg" to="/docs/intro">
              Ler a documentação
            </Link>
          </div>
        </div>
        <pre className={styles.terminal} aria-label="Menu principal da aplicação">
          <code>{MENU}</code>
        </pre>
      </div>
    </header>
  );
}

export default function Home() {
  return (
    <Layout
      title="Início"
      description="Aplicação de consola em Python para gerir quartos, clientes, reservas e funcionários de um hotel.">
      <Hero />
      <main>
        <Modulos />
        <section className={styles.start}>
          <div className="container">
            <Heading as="h2">Começar em três comandos</Heading>
            <p>Só precisa de Python 3.10 ou superior e de Git. Não há nada mais para instalar: sem bibliotecas externas e sem base de dados.</p>
            <pre className={styles.commands}>
              <code>{`git clone https://github.com/Gameboy147/Trabalho-de-grupo-F.git
cd Trabalho-de-grupo-F
python main.py`}</code>
            </pre>
          </div>
        </section>
      </main>
    </Layout>
  );
}
