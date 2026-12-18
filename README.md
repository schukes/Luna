# Assistente Pessoal

Assistente pessoal com núcleo luminoso, em português brasileiro:
chat à esquerda, núcleo à direita, conversa por voz e texto,
ferramentas, Gemini online com a chave do usuário e Ollama local.
Sem personagem/avatar e sem nome imposto — o nome é opcional e
definido pelo usuário nas configurações.

**Versão 2.3.0 · 18/12/2026** (cache `assistente-pessoal-v30`).
Confira esse marcador no rodapé do menu ☰ depois de publicar:
é ele que prova que o site novo entrou no ar.

## Arquivos deste pacote (raiz do repositório)

- `index.html` — aplicativo web/PWA completo
- `manifest.json` — manifesto PWA
- `sw.js` — service worker, cache `assistente-pessoal-v30`
- `icon-192.png` e `icon-512.png` — ícones
- `assistente-windows.zip` — pacote Windows portátil (janela completa
  e núcleo flutuante), também baixável dentro do site
- `backup-versao-anterior.zip` — backup preservado antes da reestruturação
- `documentacao.md` — instalação, motores, voz, permissões e limites
- `relatorio-auditoria.md` — auditoria completa (inclui a de 18/12/2026)
- `README.md` — este arquivo

## Como atualizar o site no GitHub

1. Extraia o ZIP e envie **todos** os 10 arquivos acima para a raiz do
   repositório, substituindo os de mesmo nome (não envie a pasta nem
   o ZIP inteiro).
2. Apague do repositório os arquivos antigos que não fazem mais
   parte do projeto, se ainda estiverem lá: `luna.vrm` e
   `luna3d.min.js` (subir por cima não apaga arquivo antigo).
3. Aguarde a aba Actions ficar verde e recarregue com Ctrl+Shift+R.
   O service worker novo (cache `assistente-pessoal-v30`) apaga os
   caches antigos sozinho na primeira visita.
4. Abra o menu ☰ e confira o rodapé: **versão 2.3.0 · 18/12/2026**.

## O que mudou na 2.3.0 (auditoria completa)

- Respostas da IA com formatação de verdade (negrito, listas, código),
  sem `**` cru na tela e sem brecha de HTML injetado.
- Bolha "Pensando…" com botão Parar que cancela a requisição.
- Nome, chave do Gemini e modelo salvam sozinhos ao digitar.
- Frases sem nome definido corrigidas; dados importados conferidos
  item a item; comando composto não duplica mais a ação.
- Sem internet e sem Ollama, a limitação é explicada em vez de erro
  confuso. Detalhes e testes em `relatorio-auditoria.md`.

## Ollama

No menu ☰ → Inteligência e modelos → Ollama local há o botão
**"Baixar o Ollama para Windows (site oficial)"**, que baixa o
instalador de ollama.com. O botão "Baixar modelo" só funciona com o
Ollama já instalado e aberto; a confirmação aparece na própria tela
de configurações e há botão para copiar o comando `ollama pull …`
para o PowerShell. Restrinja `OLLAMA_ORIGINS` à origem exata do site
publicado — nunca use `*` — e não abra a porta 11434 no roteador.

## Limites honestos

- Gemini exige a chave do próprio usuário e internet.
- Ollama, Kokoro e transcrição local exigem os servidores locais
  instalados e rodando no computador do usuário.
- A voz feminina Dii (Piper pt-BR) é baixada só com clique em
  Configurações → Voz e microfone (cerca de 82 MB no total), fica
  guardada no aparelho e fala offline; velocidade e tom são
  ajustáveis nos controles de voz. Sem baixar, a voz feminina vem
  do Gemini ou da voz feminina do aparelho.
- O pacote Windows é portátil (scripts abertos + janela do
  navegador), não um instalador assinado.
- Os dados (memória, histórico, configurações) ficam só no aparelho
  de cada pessoa; não há sincronização entre aparelhos.

## Menu único (☰)

A tela principal ficou só com conversa, núcleo, campo de texto,
microfone e o botão ☰ no canto superior direito. Download, tema,
núcleo flutuante, memória, ajuda e todas as configurações moram
nesse menu, organizados por assunto: Assistente, Voz e microfone,
Inteligência e modelos, Aparência, Memória/permissões/dados,
Aplicativo e downloads e Diagnóstico. Nas configurações, cada
seção abre e fecha ao tocar, para não poluir a tela.
