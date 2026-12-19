// @ts-check
import {themes as prismThemes} from 'prism-react-renderer';

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Gestão de Hotel',
  tagline: 'Quartos, clientes, reservas e funcionários num só programa de consola.',
  favicon: 'img/favicon.svg',

  future: {v4: true},

    url: 'https://tomas200621.github.io',
  baseUrl: '/Trabalho_de_grupo_F_site/',
  organizationName: 'Tomas200621',
  projectName: 'Trabalho_de_grupo_F_site',
  trailingSlash: false,

  onBrokenLinks: 'throw',

  i18n: {
    defaultLocale: 'pt-PT',
    locales: ['pt-PT'],
  },

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          sidebarPath: './sidebars.js',
          editUrl: 'https://github.com/Tomas200621/Trabalho_de_grupo_F_site/tree/master/',
        },
        blog: {
          showReadingTime: true,
          editUrl: 'https://github.com/Tomas200621/Trabalho_de_grupo_F_site/tree/master/',
          onInlineTags: 'warn',
          onInlineAuthors: 'warn',
          onUntruncatedBlogPosts: 'warn',
        },
        theme: {customCss: './src/css/custom.css'},
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      colorMode: {respectPrefersColorScheme: true},
      navbar: {
        title: 'Gestão de Hotel',
        logo: {alt: 'Logótipo Gestão de Hotel', src: 'img/logo.svg'},
        items: [
          {type: 'docSidebar', sidebarId: 'docsSidebar', position: 'left', label: 'Documentação'},
          {to: '/blog', label: 'Diário do projeto', position: 'left'},
          {
            href: 'https://github.com/Gameboy147/Trabalho-de-grupo-F',
            label: 'GitHub',
            position: 'right',
          },
        ],
      },
      footer: {
        style: 'dark',
        links: [
          {
            title: 'Documentação',
            items: [
              {label: 'Introdução', to: '/docs/intro'},
              {label: 'Instalação', to: '/docs/instalacao'},
              {label: 'Estruturas de dados', to: '/docs/estruturas-de-dados'},
              {label: 'Roteiro', to: '/docs/roteiro'},
            ],
          },
          {
            title: 'Projeto',
            items: [
              {label: 'Código da aplicação', href: 'https://github.com/Gameboy147/Trabalho-de-grupo-F'},
              {label: 'Issues', href: 'https://github.com/Gameboy147/Trabalho-de-grupo-F/issues'},
              {label: 'Repositório do site', href: 'https://github.com/Tomas200621/Trabalho_de_grupo_F_site'},
              {label: 'Diário do projeto', to: '/blog'},
            ],
          },
          {
            title: 'Equipa',
            items: [
              {label: 'Gabriel Azevedo', href: 'mailto:a94090@ualg.pt'},
              {label: 'Tomás Afonso', href: 'mailto:a90471@ualg.pt'},
              {label: 'Ricardo Bumbar', href: 'mailto:a94106@ualg.pt'},
            ],
          },
        ],
        copyright: `Trabalho prático de Ambientes de Desenvolvimento Colaborativo · ISE, Universidade do Algarve · ${new Date().getFullYear()}`,
      },
      prism: {
        theme: prismThemes.github,
        darkTheme: prismThemes.dracula,
        additionalLanguages: ['bash', 'json', 'python'],
      },
    }),
};

export default config;
