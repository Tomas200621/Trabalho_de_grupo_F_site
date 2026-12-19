// @ts-check
/** @type {import('@docusaurus/plugin-content-docs').SidebarsConfig} */
const sidebars = {
  docsSidebar: [
    'intro',
    'instalacao',
    {
      type: 'category',
      label: 'Módulos',
      link: {
        type: 'generated-index',
        description: 'O que cada módulo da aplicação permite fazer.',
      },
      items: [
        'modulos/quartos',
        'modulos/clientes',
        'modulos/reservas',
        'modulos/funcionarios',
      ],
    },
    'estruturas-de-dados',
    'git-e-colaboracao',
    'roteiro',
  ],
};

export default sidebars;
