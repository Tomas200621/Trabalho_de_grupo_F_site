# Site – Gestão de Hotel (Trabalho de grupo F)

Site em [Docusaurus](https://docusaurus.io/) que divulga a aplicação de gestão de hotel desenvolvida no TP2
([Trabalho-de-grupo-F](https://github.com/Gameboy147/Trabalho-de-grupo-F)).

Publicado em: https://tomas200621.github.io/Trabalho_de_grupo_F_site/

## Desenvolvimento local

```bash
npm install
npm start        # http://localhost:3000/Trabalho_de_grupo_F_site/
npm run build    # gera a pasta build/
```

## Publicação

Um *push* para `master` publica o site no GitHub Pages através do workflow `Deploy to GitHub Pages`.
Os Pull Requests para `master` correm o workflow `Test deployment`.

## Equipa

Gabriel Azevedo (a94090) · Tomás Afonso (a90471) · Ricardo Bumbar (a94106)

## Estrutura do site

| Pasta ou ficheiro | Conteúdo |
|---|---|
| `docs/` | Páginas da documentação, em Markdown |
| `blog/` | Artigos do diário do projeto |
| `src/pages/` | Página inicial |
| `docusaurus.config.js` | Título, menu e rodapé |
| `.github/workflows/` | Publicação e teste automáticos |
