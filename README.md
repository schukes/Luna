# Assistente Pessoal

Assistente pessoal com núcleo luminoso, em português brasileiro:
chat à esquerda, núcleo à direita, conversa por voz e texto,
ferramentas, Gemini online com a chave do usuário e Ollama local.
Sem personagem/avatar e sem nome imposto — o nome é opcional e
definido pelo usuário nas configurações.

## Arquivos deste pacote (raiz do repositório)

- `index.html` — aplicativo web/PWA completo
- `manifest.json` — manifesto PWA
- `sw.js` — service worker, cache `assistente-pessoal-v29`
- `icon-192.png` e `icon-512.png` — ícones
- `assistente-windows.zip` — pacote Windows portátil (janela completa
  e núcleo flutuante), também baixável dentro do site
- `backup-versao-anterior.zip` — backup preservado antes da reestruturação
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
   O service worker novo (cache `assistente-pessoal-v29`) apaga o
   cache antigo (`luna-v25`/`assistente-pessoal-v26`/`assistente-pessoal-v27`/`assistente-pessoal-v28`) sozinho na primeira visita.

## Ollama (corrigido nesta versão)

No menu ☰ → Inteligência e modelos → Ollama local há o botão
**“Baixar o Ollama para Windows (site oficial)”**, que baixa o
instalador de ollama.com. O botão “Baixar modelo” só funciona com o
Ollama já instalado e aberto; a confirmação aparece na própria tela
de configurações e há botão para copiar o comando `ollama pull …`
para o PowerShell.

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

## Menu único (☰) nesta versão

A tela principal ficou só com conversa, núcleo, campo de texto,
microfone e o botão ☰ no canto superior direito. Download, tema,
núcleo flutuante, memória, ajuda e todas as configurações moram
nesse menu, organizados por assunto: Assistente, Voz e microfone,
Inteligência e modelos, Aparência, Memória/permissões/dados,
Aplicativo e downloads e Diagnóstico. Nas configurações, cada
seção abre e fecha ao tocar, para não poluir a tela.
