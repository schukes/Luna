# Luna — Assistente Pessoal

Assistente pessoal feminina, em português brasileiro: uma secretária em
**3D em tempo real** (three.js + three-vrm, sem imagem nem vídeo da
personagem), em pé no escritório dela, interagindo com hologramas flutuantes, com voz. Roda no
navegador do celular ou do computador e pode ser instalada como app (PWA).
Sem servidor, sem mensalidade: os dados ficam **só no aparelho**.

## A Luna

- **Avatar 3D vivo com hologramas**: ela fica em pé no centro da cena,
  olhando pra você, respirando e piscando. Ao pesquisar, ela **vira de
  costas/lado e abre um monitor holográfico flutuante** à frente dela,
  gesticulando e digitando nos hologramas enquanto os resultados reais
  aparecem; termina, o holograma encolhe, ela **volta a olhar pra você e
  fala** a recomendação. Em tarefas/ferramentas, abrem **painéis
  holográficos de comando** ao redor dela mostrando a operação. Ao tocar
  música, ela **dança** com notas musicais 3D ao redor. Boca no ritmo da
  voz, cabelo com física, expressões, olhar que segue seu mouse/toque e
  reações ao clicar/arrastar. Se o modelo 3D falhar ao carregar, ela tenta
  de novo sozinha (até 3 vezes) e mostra erro claro se não conseguir.
- **Personalização em menu próprio** (menu inferior → Personalizar): ela
  aparece grande ao lado dos controles, com câmeras Corpo/Rosto/Cena.
  **Tipo de cabelo** (longo liso, longo ondulado/enrolado, curto bob, rabo
  de cavalo, maria-chiquinha, coque), cor do cabelo/olhos/roupa, tom de
  pele, corpo, tatuagem, meia (inclusive meia-calça de perna toda), salto
  ou botinha, acessórios 3D liga/desliga (óculos redondo/quadrado/gatinho,
  headset, presilha de estrela, laço, brincos, gargantilha), presets
  (Secretária loira, Professora, Vestido preto, Cabelo azul, Rosa fofa,
  Platinada elegante, Casual, Luna dark) e troca do arquivo do modelo
  `.vrm`. Tudo salvo no aparelho e aplicado na hora, vendo ela. O modelo
  padrão é a **Sendagaya Shino**, amostra livre da VRoid/pixiv em CC0
  (cabelo longo, camisa, colete e saia como peças separadas; uso,
  modificação, redistribuição e uso comercial permitidos, sem crédito
  obrigatório). Limite honesto: a franja é sempre a do modelo e o corte da
  roupa é o dele (manga curta, saia plissada). Tendo um `.vrm` próprio, é
  só trocar em Personalizar (vale na sessão) ou substituir `luna.vrm` na
  raiz do repositório mantendo o nome (definitivo).
- **Personalidade consistente**: o perfil escolhido (ex.: Tímida fofa) vale
  em toda fala — voz natural do Gemini, voz do aparelho de reserva, prévias
  e frases locais — com selo na tela mostrando perfil + voz ativos.
- **Tema claro**: escritório luminoso branco/azul. **Tema escuro**:
  escritório dark futurista com neon azul, monitor e mesa brilhando. A cena
  3D inteira muda com transição suave, sem trocar a personagem. Botão sol/lua
  na tela, preferência salva e tema do sistema respeitado na primeira abertura.
- Tela fixa, sem rolagem da página: no computador, **Luna à esquerda e
  conversa à direita**; no celular, ela fica em cima e o chat embaixo. Menu
  inferior: Conversar / Memória / Personalizar / Ajuda / Configurações.

## O que ela faz

**Sem chave nenhuma (comandos locais):**
- Hora e data — "que horas são?", "que dia é hoje?"
- Abrir sites em nova aba — YouTube, Google, WhatsApp Web, Gmail, Maps,
  GitHub… ou qualquer endereço: "abre o site exemplo.com"
- **Pesquisa nos hologramas** — "pesquisa pra mim preço de memória
  RAM DDR5": ela olha pra você, vira de costas/lado, abre o monitor
  holográfico flutuante e navega nele (busca acontecendo, resultados,
  comparação com a melhor opção destacada), depois o holograma encolhe,
  ela volta a olhar e fala a recomendação. Resultados,
  preços, lojas e fontes clicáveis também ficam no chat. Só entra preço que
  a pesquisa retornar de verdade; se falhar, ela mostra o erro no monitor.
  Com a chave do Gemini, a busca usa pesquisa fundamentada do Google; sem
  chave, usa fontes públicas. Nova aba só quando você pede explicitamente:
  "abre a busca no Google em nova aba".
- Memória sua, limpa de fábrica — ela só guarda o que você pedir
  ("anota isso: …") ou confirmar; "o que você lembra de mim?", "esquece o
  item do…". Tudo editável/apagável na aba Memória, item a item ou tudo
- Planos em passos marcáveis e tarefas em sequência — "plano: passo um;
  passo dois", "anota X e depois põe um temporizador de 5 minutos"
- Temporizador e lembretes — "temporizador de dez minutos",
  "me lembra em 1 hora de treinar" (salvo mesmo fechando o app)
- Contas — "quanto é 15% de 240", "calcula (12+8)*3"
- **Conversa contínua**: microfone aberto — ela escuta, responde falando e
  volta a escutar sozinha, até você tocar em "Parar de escutar". Ela pausa a
  escuta enquanto fala, para não se ouvir.
- **Voz natural (IA)**: com a sua chave do Gemini salva, ela fala com voz
  gerada por IA — entonação humana em português brasileiro, no tom da
  personalidade escolhida. São 12 vozes femininas para escolher na engrenagem
  → Personalidade e voz (Aoede, Kore, Leda, Zephyr…), com prévia falada ao
  trocar. Sem chave, sem internet ou com a cota gratuita estourada, ela cai
  sozinha para a **voz do aparelho** (a do navegador, mais robotizada) e
  avisa na tela qual voz está ativa. Velocidade ajustável nas duas.
- Personalidade definível: simpática/parceira, carinhosa, bem-humorada,
  profissional/mordomo, tímida fofa, confiante/charme elegante — ou descreva
  do seu jeito no campo livre (guia o modo IA).

**Com IA ativada (opcional):** ela vira **agente com ferramentas** —
conversa, pesquisa e resume com fontes, abre sites, guarda/esquece memória
(pedindo confirmação), cria lembretes e planos em passos, calcula e toca
música, executando a sequência sozinha. Na memória só entra o que você
mandar guardar. Opções, na engrenagem → "Cérebro de IA":
1. **Google Gemini** com a sua chave gratuita (passo a passo abaixo).
2. **Ollama local** rodando no seu computador (endereço + modelo).
3. **Automático (híbrido)** — com internet prefere o Gemini, sem internet o
   Ollama; se um falhar (cota/queda), ela tenta o outro sozinha e avisa.
   A conversa com a IA é editável na aba Memória; guardar no aparelho é
   opcional (desligado, some ao fechar).

## Como pegar a chave gratuita do Gemini (3 passos)

1. Abra o Google AI Studio: https://aistudio.google.com/apikey e entre com sua conta Google.
2. Clique em **"Create API key"** e copie a chave gerada.
3. Na Luna, engrenagem → **"Cérebro de IA" → Gemini**, cole a chave e toque em **Testar conexão**.

O modelo padrão é o `gemini-3.5-flash-lite` (editável). Se o Google aposentar
o modelo configurado, a Luna troca sozinha pelo substituto indicado e avisa no
chat — a chave continua a mesma.

A **mesma chave** libera a conversa livre e a **voz natural (IA)** — não
precisa de outra conta nem de outro cadastro. A voz usa internet e a cota
gratuita da chave; frases repetidas ficam em cache na sessão para economizar.

A chave fica guardada só no navegador do aparelho e só é enviada ao Google.
Não compartilhe sua chave com ninguém e não a coloque em código público.

## Ollama local (alternativa sem nuvem)

- Instale o Ollama (ollama.com) num computador e baixe um modelo, ex.: `ollama pull qwen3:4b`.
- Na Luna, escolha **Ollama local**, informe o endereço (ex.: `http://localhost:11434`
  ou o IP do PC na rede) e o modelo, e teste a conexão.
- Se o navegador bloquear, libere **só a origem desta página** no `OLLAMA_ORIGINS`
  (ex.: `OLLAMA_ORIGINS=https://SEU-USUARIO.github.io`) e reinicie o Ollama.
  Nunca use `*` e nunca abra a porta 11434 no roteador.
- Atenção: página HTTPS chamando endereço HTTP local pode ser bloqueada pelo navegador.

## Publicar no GitHub Pages (passo a passo)

Agora são **8 arquivos soltos, sem nenhuma pasta** (incluindo o motor 3D
e o modelo dela). Suba todos juntos, senão a Luna 3D não carrega.

1. Descompacte o zip numa pasta do computador.
2. No GitHub, abra o repositório e clique em **Add file → Upload files**.
3. Selecione **todos os 8 arquivos** de uma vez (Ctrl+A na pasta):
   `index.html`, `manifest.json`, `sw.js`, `icon-192.png`, `icon-512.png`,
   `README.md`, `luna3d.min.js` e `luna.vrm`. Não tem pasta nenhuma pra
   arrastar: são só arquivos soltos, um do lado do outro.
4. Clique em **Commit changes** (se já existiam arquivos com o mesmo nome,
   eles são substituídos — é isso mesmo). Se sobrou uma pasta `assets` ou
   arquivos `luna-*.mp4` de uma versão anterior no repositório, pode
   apagar: não são mais usados.
5. Se for a primeira vez: Settings → Pages → Deploy from a branch →
   `main` / `/ (root)` → Save.
6. Espere 1–2 minutos e abra `https://SEU-USUARIO.github.io/luna/`.
   Se aparecer a versão antiga, aperte **Ctrl+F5** para forçar atualizar.

A Luna é instalável na tela inicial e abre offline depois da primeira visita
(comandos locais, memória e o avatar 3D; IA, pesquisa e reconhecimento de
voz precisam de internet). No celular, a qualidade do 3D se adapta sozinha
ao aparelho para manter a fluidez.

## Limitações honestas

- É uma página web: **não** instala programa (.exe), **não** acessa arquivos do PC
  e **não** abre programas locais. Isso exigiria um programa desktop separado.
- Memória, lembretes, planos, ajustes, tema e chave vivem no armazenamento local do navegador:
  limpar os dados do navegador apaga tudo. Guarde a chave num lugar seguro.
- Reconhecimento de voz depende do navegador/aparelho (Chrome/Edge costumam
  suportar); sem ele, o texto funciona igual e a conversa contínua fica desligada.
- A voz natural depende da chave do Gemini, de internet e da cota gratuita;
  fora isso, vale a voz do aparelho.
- A Luna é um avatar 3D em tempo real (modelo VRM rigado): a boca acompanha
  o volume/envelope da voz com vogais do modelo, não cada fonema exato.
  O modelo padrão é um avatar livre da VRoid/pixiv próximo do visual dela,
  não um modelo 3D da arte original — trocável por qualquer `.vrm` em
  Personalizar ou substituindo `luna.vrm` na raiz.
