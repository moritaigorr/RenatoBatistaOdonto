# O Dentista da Vovó

Site em React e Vite com duas páginas: a página principal (`/`) e a página de acesso rápido (`/acesso-rapido`).

## Como executar

Requisitos: Node.js e npm instalados.

```bash
npm install
npm run dev
```

Abra `http://localhost:5173/` para a página principal ou `http://localhost:5173/acesso-rapido` para os contatos. Se o Vite indicar outra porta no terminal, use a porta indicada. Para gerar a versão de produção, execute `npm run build`; os arquivos serão gerados em `dist/`. Para conferir essa versão localmente, execute `npm run preview`.

## Estrutura

- `src/pages/`: composição das duas páginas.
- `src/components/home/` e `src/components/quick-access/`: seções de cada página.
- `src/components/PixCopy.jsx`: botão de cópia da chave Pix, compartilhado pelas páginas.
- `src/config/contact.js`: links de contato e chave Pix utilizados nos componentes.
- `src/styles/`: estilos de cada página.
- `public/assets/`: imagens e arquivo de contato para download.
- `index.html`: ponto de entrada das duas páginas React.

Para formatar os arquivos, execute `npm run format`. Para verificar a formatação sem alterar arquivos, use `npm run format:check`.

## Limite de tamanho dos arquivos

Cada arquivo de código deve ter no máximo 150 linhas, incluindo linhas em branco. Execute `npm run check:lines` para verificar o limite; a verificação também ocorre antes da compilação. Arquivos gerados, dependências e recursos estáticos ficam fora dessa verificação.

Os estilos de cada página estão divididos em arquivos numerados. Mantenha a ordem das importações nos componentes de página, pois ela preserva a precedência das regras CSS.

Em produção, configure a hospedagem para servir `index.html` nas rotas da aplicação (fallback de SPA), inclusive ao atualizar `/acesso-rapido`.

## Testes no navegador

O projeto usa Playwright para testar as páginas, a navegação e a cópia da chave Pix. Após instalar as dependências, instale o navegador de teste com `npx playwright install chromium` e execute `npm test`. Para abrir a interface de testes, use `npm run test:ui`.
