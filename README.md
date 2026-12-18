# Assistente Pessoal

Assistente pessoal com núcleo luminoso, em português brasileiro:
chat à esquerda, núcleo à direita, conversa por voz e texto,
ferramentas, Gemini online com a chave do usuário e Ollama local.
Sem personagem/avatar e sem nome imposto — o nome é opcional e
definido pelo usuário nas configurações.

## Arquivos deste pacote (raiz do repositório)

- `index.html` — aplicativo web/PWA completo
- `manifest.json` — manifesto PWA
- `sw.js` — service worker, cache `assistente-pessoal-v26`
- `icon-192.png` e `icon-512.png` — ícones
- `assistente-windows.zip` — pacote Windows portátil (janela completa
  e núcleo flutuante), também baixável dentro do site
- `documentacao.md` — instalação, motores, voz, permissões e limites
- `relatorio-auditoria.md` — auditoria da reestruturação
- `README.md` — este arquivo

## Como atualizar o site no GitHub

1. Extraia o ZIP e envie **todos** os arquivos acima para a raiz do
   repositório, substituindo os de mesmo nome.
2. Apague do repositório os arquivos antigos que não fazem mais
   parte do projeto: `luna.vrm` e `luna3d.min.js` (o avatar foi
   removido; subir por cima não apaga arquivo antigo).
3. Aguarde a aba Actions ficar verde e recarregue com Ctrl+Shift+R.
   O service worker novo (cache `assistente-pessoal-v26`) apaga o
   cache antigo `luna-v25` sozinho na primeira visita.

## Limites honestos

- Gemini exige a chave do próprio usuário e internet.
- Ollama, Kokoro e transcrição local exigem os servidores locais
  instalados e rodando no computador do usuário.
- O pacote Windows é portátil (scripts abertos + janela do
  navegador), não um instalador assinado.
