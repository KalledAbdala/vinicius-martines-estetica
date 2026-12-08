# Vinicius Martines | Estética

Prévia de uma vitrine online em React para Vinicius Martines, esteticista e especialista em limpeza de pele em Sorocaba.

## Rodar no computador

1. Instale uma versão atual do Node.js.
2. Abra esta pasta no terminal.
3. Execute `npm install` uma vez.
4. Execute `npm run dev` e abra o endereço local indicado pelo Vite.

## Organização do projeto

- `src/data/client.js`: nome, contatos, localização e apresentação.
- `src/data/services.js`: procedimentos e descrições consultados no perfil público; preços ainda não informados.
- `src/data/media.js`: registro das fotos, vídeos e itens do carrossel.
- `src/components/`: partes visuais independentes da página.
- `src/hooks/useReveal.js`: animações de entrada; respeita preferência por movimento reduzido.
- `src/styles/global.css`: paleta, layout responsivo e interações.
- `src/utils/links.js`: valida links externos para aceitar apenas HTTPS.
- `public/images/` e `public/videos/`: fotos, vídeos e imagens do carrossel já adicionados ao projeto.

## Adicionar fotos e vídeos

As fotos e vídeos atuais já estão registrados em `src/data/media.js` e aparecem na galeria. As nove imagens em `public/images/carrossel/` alimentam o carrossel de trabalhos. Para adicionar novas mídias, coloque os arquivos nas pastas correspondentes e atualize `src/data/media.js`. O retrato e a logo podem ser definidos em `src/data/client.js` quando esses arquivos forem fornecidos.

## Informações levantadas

O perfil público do Instagram apresenta Vinicius como esteticista e especialista em limpeza de pele, com atendimento em Sorocaba, no Jardim Europa. O Linktree oferece WhatsApp para dúvidas e agendamentos, grupo VIP e links sociais. As publicações consultadas abordam limpeza de pele, hidratação e rotina de skincare, peeling e segurança em procedimentos como microagulhamento. Isso não confirma disponibilidade atual de todos esses procedimentos; confirmar com Vinicius antes de publicar.

Não foram incluídos preços nem depoimentos transcritos: os valores não estavam disponíveis nas fontes públicas consultadas, e o destaque de depoimentos segue vinculado ao Instagram para consulta do conteúdo original.

## Segurança e manutenção

- Conteúdo e mídia ficam separados dos componentes para facilitar atualizações.
- Links externos passam por validação HTTPS e abrem com `noopener noreferrer`.
- O carrossel de trabalhos usa GSAP ScrollTrigger; animações de entrada usam `IntersectionObserver`.
- A página usa marcação semântica, foco visível, layout adaptável e `prefers-reduced-motion`.

## Fontes consultadas

- [Instagram @viniciusmartiness](https://www.instagram.com/viniciusmartiness/)
- [Linktree Vinicius Martines](https://linktr.ee/ViniciusMartines)
- [Destaque “Depoimentos”](https://www.instagram.com/stories/highlights/18095766163095671/)
- [Destaque “Limpeza”](https://www.instagram.com/stories/highlights/17877754213925634/)

## Publicação

O site é publicado no GitHub Pages por meio do workflow `.github/workflows/deploy-pages.yml` a cada atualização da branch `main`.
