# Orientações para agentes

## Contexto

Este projeto é um site React com Vite para O Dentista da Vovó. Preserve o conteúdo, a acessibilidade, a responsividade e as duas páginas. Consulte o README para a estrutura e os comandos disponíveis.

## Personal AI OS

Use as skills do plugin `personal-ai-os` quando forem relevantes à tarefa e estiverem disponíveis na sessão:

- `personal-ai-os:desenvolver-frontend` para componentes, páginas e interações.
- `personal-ai-os:projetar-interface` e `personal-ai-os:definir-direcao-criativa` para decisões de interface e direção visual.
- `personal-ai-os:analisar-arquitetura` para mudanças estruturais.
- `personal-ai-os:testar-sistema` para testes e regressões.
- `personal-ai-os:revisar-alteracoes` para revisões de código.
- `personal-ai-os:revisar-seguranca` para segurança defensiva.
- `personal-ai-os:organizar-tarefas-complexas` quando houver coordenação entre especialidades.

As definições de papéis do Personal AI OS ficam em `C:/Users/morit/OneDrive/Documents/GitHub/Personal-AI-OS/.codex/agents/`. Consulte os papéis relevantes, como `frontend`, `qa`, `revisor`, `arquiteto_software` e `design_engineer`, quando disponíveis. Eles são referências de trabalho; a delegação depende dos recursos e das instruções da sessão. Não afirme que um agente foi executado sem que isso tenha ocorrido.

## Desenvolvimento e verificação

- Mantenha os arquivos de código com no máximo 150 linhas, inclusive linhas em branco. Execute `npm run check:lines`.
- Preserve as alterações existentes e mantenha o escopo apropriado ao pedido.
- Em alterações de interface ou navegação, use os testes Playwright relevantes (`npm test`) e verifique acessibilidade e responsividade conforme o contexto.
- Execute `npm run build` quando pertinente. Relate os testes executados e eventuais limitações sem alegar cobertura total.
- Não inclua credenciais ou dados pessoais sensíveis no repositório.
