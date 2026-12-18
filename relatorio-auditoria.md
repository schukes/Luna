# Relatório de auditoria e reestruturação

## Escopo executado

A versão anterior foi preservada em backup antes das alterações estruturais. O SHA-256 do `index.html` anterior é:

`6068911c4813df3dd645a4b1dec8810fd81a811fec67ce87a6fc387298956ca1`

A reestruturação manteve chat, ferramentas, memória, lembretes, planos, pesquisa com fontes, Gemini e Ollama, removendo a identidade visual antiga e o código morto associado.

## Problemas encontrados

1. **Identidade antiga ainda presente**
   - Personagem 3D opcional, seção de personalização, modelo de aproximadamente 5 MB e biblioteca 3D de aproximadamente 846 KB continuavam no projeto.
   - Nome e personalidade predefinida eram impostos por padrões e migrações antigas.

2. **Layout invertido em relação ao pedido**
   - O núcleo ficava à esquerda e o chat à direita.
   - Textos redundantes ocupavam a tela principal: título de identidade, estado repetido, perfil/voz e botões permanentes de demonstração/parada.

3. **Estados incompletos**
   - Processando, pesquisando, executando, áudio e offline eram derivados parcialmente ou não tinham estado explícito consistente.

4. **Primeira execução ausente**
   - Não havia configuração inicial simples e pulável para nome opcional, modo, motor, voz, microfone e teste de áudio.

5. **Áudio incompleto**
   - Não havia pressionar para falar como modo próprio.
   - Não havia seleção/teste de microfone, sensibilidade, volume, saída de áudio ou Kokoro local.
   - A troca de dispositivo e a desconexão não eram tratadas de forma completa.

6. **Ollama sem gerenciamento**
   - Só era possível testar conexão e digitar o modelo.
   - Não havia lista com tamanho/compatibilidade, download com progresso/cancelamento ou remoção confirmada.

7. **Histórico limitado**
   - O histórico era apenas o contexto da IA, sem sessões acessíveis, abertura, nova conversa ou exclusão individual.

8. **Segurança e permissões**
   - Faltavam permissões separadas para pesquisa, sites, tarefas e memória.
   - Endereços externos desconhecidos pedidos pela IA podiam abrir sem confirmação específica.
   - Não havia opção de manter a chave do Gemini somente na sessão.
   - Endereços de serviços locais precisavam de validação mais rígida.

9. **Entrega incompleta**
   - Não havia download Windows real na interface, manifesto/ícones PWA completos, documentação de instalação ou relatório de testes acessível.

## Correções implementadas

- Remoção definitiva do personagem, da seção de personalização visual e das referências obrigatórias ao nome anterior.
- Assistente inicia sem nome; nome do assistente e do usuário são opcionais.
- Remoção de perfis de personalidade predefinidos; restam instruções livres opcionais.
- Chat à esquerda e núcleo luminoso à direita no desktop; núcleo compacto acima do chat no celular.
- Tela principal reduzida a conversa, histórico, nova conversa, modo de microfone, campo de texto, microfone, enviar, estado discreto, resultados e controles contextuais.
- Estados explícitos: espera, ouvindo, processando, pesquisando, falando, executando, reproduzindo áudio e offline.
- Configuração inicial simples, pulável e reabrível nas Configurações.
- Histórico por sessões, com abrir, nova conversa, apagar sessão e persistência opcional neste aparelho.
- Voz contínua e pressionar para falar.
- Transcrição pelo navegador, Gemini ou servidor local compatível.
- Seleção e teste de microfone, sensibilidade, volume, saída de áudio quando suportada, interrupção da fala e tratamento de desconexão.
- Voz automática, Gemini, Kokoro local e aparelho.
- Cérebro híbrido com preferência de retorno online configurável e pesquisa online bloqueada honestamente offline.
- Gerenciamento de modelos Ollama: verificar, listar, estimar compatibilidade, selecionar padrão, baixar com progresso/cancelamento e remover com confirmação.
- Lista de modelos Gemini disponíveis para a chave.
- Permissões por ferramenta, confirmação para memória e endereços externos desconhecidos, validação de endpoints e opção de chave somente na sessão.
- Exportação/importação de dados sem chave e limpeza completa dos dados locais.
- Manifesto e ícones PWA, botão de instalação quando o navegador oferece e instruções manuais quando não oferece.
- Núcleo flutuante por Document Picture-in-Picture quando suportado.
- Pacote Windows portátil real para download, com janela completa, núcleo flutuante sempre visível, atalhos opcionais e início com o Windows somente por ação do usuário.
- Documentação, relatório e backup acessíveis nas Configurações.
- Diagnóstico local e botões de teste de estado nas Configurações.

## Redução de código e ativos

- `index.html`: de 433.199 bytes para aproximadamente 259 KB.
- Linhas do `index.html`: de 8.241 para aproximadamente 5,3 mil.
- Modelo 3D e biblioteca 3D removidos dos ativos ativos; eles permanecem somente dentro do backup da versão anterior.

## Testes executados

- Sintaxe do JavaScript principal verificada com `node --check`: aprovada.
- Busca no código ativo por nome imposto, seção de personalização visual e referências ao personagem antigo: nenhuma ocorrência.
- IDs HTML conferidos sem duplicados e referências de elementos conferidas estaticamente.
- Auditoria do artefato em desktop e celular: sem erro de console na rodada final, sem rolagem horizontal no celular e sem controles inalcançáveis.
- Interações reais no navegador de auditoria: configuração inicial exibida e pulada; núcleo visível no tema claro; cálculo local “quanto é 12 x 8” respondido como 96; histórico aberto com a sessão; alternância para pressionar para falar; tela de Configurações aberta.
- A primeira auditoria encontrou um erro de inicialização causado pela migração de nome e sobreposição da navegação inferior sobre o campo de mensagem. Ambos foram corrigidos e a rodada seguinte carregou sem erros de console.
- Conteúdo dos ZIPs de backup e Windows conferido por listagem; o pacote Windows contém 17 arquivos (backup da versão anterior fora do pacote público).

A página também inclui **Configurações → Diagnóstico → Executar testes locais**, que verifica sem enviar dados:

- armazenamento local;
- calculadora;
- mapeamento dos estados;
- canvas do núcleo;
- síntese e reconhecimento de voz disponíveis;
- captura de microfone;
- estado de conexão;
- presença de configuração Gemini/Ollama, sem chamar os serviços;
- suporte a núcleo flutuante;
- manifesto PWA;
- download Windows;
- dispositivos de áudio listados.

## Limitações não simuladas

- Microfone real, permissão do sistema e qualidade de transcrição dependem do aparelho.
- Gemini depende da chave, cota e internet do usuário.
- Ollama depende do servidor e dos modelos instalados no computador.
- Kokoro e transcrição local dependem de servidores locais compatíveis instalados pelo usuário.
- Reconhecimento do navegador usa o microfone padrão; seleção de microfone vale para testes e gravações Gemini/local.
- Seleção de saída não vale para a voz do aparelho e depende de suporte do navegador para áudios gerados.
- Entrega parcial neste ponto: o pacote Windows é portátil, baseado em navegador em modo aplicativo e scripts PowerShell inspecionáveis; não é um executável compilado/instalador tradicional nem concede execução arbitrária de comandos à IA.
- Atalhos, inicialização e núcleo flutuante do Windows precisam de teste no Windows real.

- Entrega parcial de voz offline: transcrição local e Kokoro são integrados por endpoints locais compatíveis, mas os servidores/modelos não são empacotados nem gerenciados pela página.
- PWA: manifesto, ícones e instalação são fornecidos; o service worker de cache offline está no pacote baixável/hospedado na raiz. Dentro do ambiente incorporado do Muse, o escopo permitido não comprova abertura offline da página.

## Correção de voz feminina (2026-12-18)

Problema relatado: a voz saiu masculina. Causa: a escolha automática da
voz do aparelho pontuava idioma e "natural", mas não o gênero — uma voz
masculina natural (ex.: Microsoft Antonio) ganhava de uma feminina comum.

Correções:

- Escolha automática do aparelho prefere voz feminina em português
  (nome feminino ganha de qualquer masculina, mesmo natural); voz
  masculina guardada por versão antiga é limpa uma vez.
- Lista de vozes do Gemini só tem vozes femininas (padrão Kore) e o
  estilo enviado pede voz feminina explicitamente.
- Kokoro local padrão `pf_dora` (feminina); `pm_*` guardado é corrigido.
- Novo modelo baixável **Dii** (Piper pt-BR, voz feminina,
  OpenVoiceOS/Phoonnx, CC BY-NC-ND 4.0): download só por clique em
  Configurações → Voz e microfone, com progresso, cancelamento e
  armazenamento no aparelho (OPFS). Roda no navegador (ONNX Runtime
  Web + espeak-ng WASM) e fala offline depois de baixado. Sem o
  modelo, nada é baixado sozinho e a reserva é a voz feminina do
  Gemini ou do aparelho.
- Velocidade (0,7–1,4×) e tom grave↔agudo (0,8–1,4×) valem para Dii,
  Gemini, Kokoro e aparelho, com prévia ao soltar o controle e
  persistência. Na Dii a velocidade é nativa do modelo
  (`length_scale`); o tom é aplicado sem mudar a duração (WSOLA).

Testes executados: pontuação de vozes (feminina comum vence masculina
natural), tom em senoide (duração preservada, frequência escala),
fonetizador pt-BR gerando `phoneme_ids`, inferência ONNX real do
modelo Dii gerando áudio não silencioso com duração menor em
velocidade maior. Pendente do aparelho real: baixar os ~82 MB no
navegador do usuário e ouvir a Dii; qualidade percebida e tempo de
geração dependem do computador.

## Auditoria completa de código (2026-12-18, versão 2.3.0)

Reavaliação integral do `index.html` (6.131 linhas, ~309 KB, 257
funções nomeadas) como tester e programador: leitura da arquitetura,
busca de código morto, IDs duplicados, botões sem ação, pontos de
`innerHTML`, persistência, rede, voz, ferramentas e segurança, mais
testes unitários executados em Node extraindo as funções reais.

### O que estava bom (verificado, sem mexer)

- Sintaxe JavaScript válida (`node --check`), nenhum ID duplicado,
  nenhum botão sem função, nenhum TODO/FIXME, nenhum `eval`.
- Chave do Gemini vai no cabeçalho `x-goog-api-key`, nunca na URL;
  exportação de dados não inclui a chave; importação mantém a chave
  atual e pede confirmação.
- Ferramentas da IA respeitam permissões; abrir endereço desconhecido,
  guardar/apagar memória exigem confirmação; endpoints locais são
  validados (sem usuário/senha, só HTTP/HTTPS).
- Voz padrão feminina nas quatro rotas (Dii, Gemini, Kokoro, aparelho)
  com teste de pontuação; a fala limpa a formatação antes de ler.
- Lembretes distantes reagendam em fatias (sem estouro de
  `setTimeout`); núcleo pausa com a aba oculta e respeita
  `prefers-reduced-motion`; calculadora rejeita injeção e divisão
  por zero (testado).

### Problemas encontrados e corrigidos nesta versão

1. **Formatação crua no chat** — a resposta da IA aparecia com
   `**negrito**` literal (visível no print do usuário). Agora há
   renderização segura de markdown (negrito, itálico, listas,
   títulos, código, links https), escapando todo o HTML antes —
   testado contra injeção de `<script>`, `<img onerror>` e link
   `javascript:`.
2. **Offline com Gemini confundia** — sem internet e sem Ollama, o
   pedido caía num Ollama não configurado e o erro não explicava.
   Agora a limitação é dita com clareza e os comandos locais são
   oferecidos.
3. **Comando composto duplicava ação** — em "cria lembrete X e depois
   …", a parte local executava e o pedido inteiro ia de novo para a
   IA. Agora só a parte não resolvida vai para a IA; se a IA estiver
   ocupada, avisa em vez de sumir com o pedido.
4. **Pontuação quebrada sem nome** — 16 frases montavam `", " + nome`
   e saíam como "Minha memória está vazia,  — …" para quem não
   definiu nome (o padrão novo); 3 frases tinham vírgula dupla com
   nome ("Pronto, , Tiago."). Todas corrigidas.
5. **Sem retorno visual nem cancelamento** — enquanto a IA pensava,
   nada no chat indicava espera e não dava para cancelar. Agora há
   bolha "Pensando…" com botão **Parar** que cancela a requisição de
   verdade (AbortController até o `fetch`, Gemini e Ollama).
6. **Configuração se perdia** — nome, chave do Gemini e modelo só
   salvavam achando o botão Salvar. Agora salvam sozinhos ao digitar
   (com pequena espera), como já acontecia com o resto.
7. **Dados importados/guardados sem conferência** — arquivo de dados
   adulterado ou antigo podia quebrar Memória/Histórico. Ideias,
   lembretes, planos e sessões agora são saneados item a item na
   abertura e na importação (com limites de tamanho), e lembretes
   importados são reagendados.
8. **Pacote Windows desatualizado** — o ZIP de download trazia o
   código de antes do menu ☰ e da voz Dii. Regenerado com o código
   atual, cache do service worker em `assistente-pessoal-v30`.
9. **Limpeza e desempenho** — função morta removida, chamada solta no
   evento de desconexão do microfone removida, vigia da fila de
   respostas saiu de `requestAnimationFrame` a 60 fps para intervalo
   de 500 ms, mensagens de ferramenta em português ("pesquisando na
   internet" em vez de `search_web`), versão visível no rodapé do
   menu ☰ para conferir se o site atualizou.

### Testes executados nesta auditoria

- 42 testes unitários em Node sobre as funções reais extraídas do
  arquivo (calculadora, escape/XSS, limpeza de fala, pontuação de
  vozes, validação de endpoint, markdown, saneamento de dados):
  42 passaram.
- Sintaxe do JavaScript principal e do cabeçalho: aprovada.
- Auditoria do artefato em desktop e celular e interações reais no
  navegador (enviar mensagem, comando local, menu, configurações):
  ver resultado da publicação desta versão.

### Limitações e dificuldades (honestas)

- Microfone real, qualidade da voz Dii no aparelho, cota do Gemini,
  Ollama/Kokoro no PC do usuário e o pacote Windows só se provam no
  aparelho dele; nada disso foi simulado.
- A página é um arquivo único de ~320 KB: funciona e facilita subir
  no GitHub Pages, mas qualquer mudança exige reenviar o arquivo
  inteiro e conferir a versão no rodapé do menu.
- Reconhecimento de voz do navegador depende do Chrome/Edge e usa o
  microfone padrão; transcrição offline de verdade exige servidor
  local (Whisper) que a página não empacota.
- O pacote Windows continua portátil baseado em navegador/PowerShell
  inspecionável, não um instalador compilado; o executável v2.2.0 é
  frente separada.

### Ideias para as próximas versões (não implementadas)

1. Resposta da IA em streaming (texto aparecendo enquanto gera),
   reduzindo a sensação de espera — exige mudar as duas rotas.
2. Botão "copiar" e "ouvir de novo" em cada resposta da assistente.
3. Atalho de teclado para falar (ex.: segurar Espaço fora do campo).
4. Exportar conversa em texto/PDF pelo histórico.
5. Wake word local ("ei, assistente") — só com modelo pequeno no
   navegador; avaliar peso/bateria antes.
6. Separar o arquivo único em módulos quando houver build no
   repositório; hoje o arquivo único é o que torna o upload simples.
