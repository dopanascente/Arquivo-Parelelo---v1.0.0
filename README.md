# Arquivo Paralelo (protótipo front-end)
Plataforma comunitária **demonstrativa** para preservar materiais escolares, memória escolar e saberes práticos. Conceito visual: **O Fichário** (gavetas e fichas com nº de registro). HTML, CSS e JavaScript puros, sem build.
**Tudo é fictício** (escolas, pessoas, materiais). Nada é enviado a servidor.

## Publicar no GitHub Pages
1. Crie um repositório e envie o conteúdo desta pasta (o `index.html` fica na raiz).
2. Em **Settings → Pages**, escolha **Deploy from a branch**, branch **main**, pasta **/ (root)**, e salve.
3. Aguarde alguns minutos e abra `https://SEU-USUARIO.github.io/NOME-DO-REPO/`. Os caminhos são relativos e funcionam em subpasta.

## Rodar localmente
Abra `index.html` no navegador (funciona por duplo clique, pois não há módulos nem `fetch`). Opcional: `python3 -m http.server` na pasta.

## Estrutura
- `index.html`, `404.html` (autocontida), `pages/` (acervo, educacao, memoria, inteligencia-popular, ficha, publicar, comunidade, perfil, sobre)
- `css/`: `variables.css` (tokens), `global.css` (base, componentes, páginas), `responsive.css`
- `js/`: `data.js` (dados fictícios), `main.js` (componentes, tema, busca, filtros, páginas)
- `assets/downloads/`: arquivos .txt de demonstração (originais); `assets/fonts/`: ver "Fontes"

## Real x simulado
| Recurso | Situação |
|---|---|
| Navegação, busca textual, filtros e ordenação (sobre `data.js`) | **Real** no navegador |
| Tema claro/escuro, salvar material, notas, comentários, respostas, publicações | **Real**, mas só no `localStorage` deste navegador |
| Download | **Real**: baixa um .txt de demonstração (o tipo PDF/TXT da etiqueta descreve o material fictício) |
| Guardar para ler offline | **Demonstração**: salva o texto no `localStorage`; não é PWA nem sincronização |
| Pré-visualização do material | **Simulada** |
| Login/cadastro, envio de arquivos, comunicação entre usuários, denúncias, moderação, sincronização | **Não existem** (só aviso ou interface visual) |

`localStorage` não é banco de dados compartilhado: cada pessoa vê apenas o que salvou no próprio navegador.

## Decisões tomadas
Visitante navega livremente; participação usa perfil fictício local. Anonimato, vídeos, reputação, PWA e permissões ficam em aberto. Status de ficha: Não verificado, Em revisão, Em construção, Atualizado pela comunidade, Origem conhecida (nunca "oficial"). PRESERVADO = arquivada, não verificada. Nº de registro sequencial global. Vermelho `#B5483F` (`--carimbo`) só para carimbo, alerta e denúncia. Textura de caderno em SVG (sem gradiente).

## Fontes
Usa Fraunces, Space Grotesk e IBM Plex Mono se instaladas; senão, Georgia, system-ui e Consolas. Para embutir, ponha os `.woff2` em `assets/fonts/` e adicione `@font-face` em `css/variables.css`.

## Limitações
Sem backend; sem moderação, mapa de permissões ou área de moderação nesta versão; filtro por data de publicação só via ordenação; arquivos de demonstração são .txt.

## Próximos passos
Páginas de moderação e de ajuda dedicadas, fontes locais, PDFs de demonstração, backend com autenticação e banco, versionamento de fichas.
