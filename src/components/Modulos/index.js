import Link from '@docusaurus/Link';
import Heading from '@theme/Heading';
import styles from './styles.module.css';

const MODULOS = [
  {
    nome: 'Quartos',
    to: '/docs/modulos/quartos',
    texto: 'Inventário com tipo de cama, estado e histórico de hóspedes de cada quarto.',
  },
  {
    nome: 'Clientes',
    to: '/docs/modulos/clientes',
    texto: 'Registo de contactos e pesquisa por nome ou por número de ID civil.',
  },
  {
    nome: 'Reservas',
    to: '/docs/modulos/reservas',
    texto: 'Datas de entrada e saída, duração calculada e ordenação por data, nome ou quarto.',
  },
  {
    nome: 'Funcionários',
    to: '/docs/modulos/funcionarios',
    texto: 'Equipa do hotel com função, salário e horário.',
  },
];

export default function Modulos() {
  return (
    <section className={styles.section}>
      <div className="container">
        <Heading as="h2" className={styles.heading}>
          Quatro áreas, as mesmas quatro operações
        </Heading>
        <p className={styles.intro}>
          Cada módulo permite criar, consultar, editar e eliminar registos. Os dados ficam em
          ficheiros JSON, à vista de quem os quiser abrir.
        </p>
        <dl className={styles.list}>
          {MODULOS.map((m) => (
            <div key={m.nome} className={styles.item}>
              <dt>
                <Link to={m.to}>{m.nome}</Link>
              </dt>
              <dd>{m.texto}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
