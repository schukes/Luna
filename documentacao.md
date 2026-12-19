# Assistente Pessoal — documentação

## Visão geral

A interface principal tem o chat à esquerda e um único núcleo luminoso à direita. Em telas estreitas, o núcleo fica compacto acima do chat. Não há personagem, seção de personalização visual ou nome obrigatório: o assistente começa sem nome e o usuário pode definir um nome depois.

Estados do núcleo:

- espera;
- ouvindo;
- processando;
- pesquisando;
- falando;
- executando;
- reproduzindo áudio;
- offline;
- aguardando confirmação e erro quando aplicável.

## Menu único (☰)

A tela principal mostra só a conversa, o núcleo, o campo de texto, o
o botão de anexar imagem e o botão de barrinhas (☰) no canto superior
direito (o microfone some no modo só texto). Tudo
o resto mora nesse menu, agrupado por assunto: nova conversa,
histórico, tema claro/escuro, configurações (Assistente; Texto ou voz;
Inteligência e modelos; Aparência; Memória, permissões e
dados), memória, aplicativo (download para computador, núcleo
flutuante, instalação) e ajuda/diagnóstico. Nas configurações, cada
seção abre e fecha ao tocar no título.

## Primeira execução

A configuração inicial é opcional e pode ser pulada. Ela reúne somente:

- nome opcional do assistente e do usuário;
- motor: automático, API Gemini, Ollama no PC ou sem IA;
- chave do Gemini, se a API for usada;
- como usar: só texto, voz robotizada do aparelho ou voz boa (Dii/Gemini);
- microfone e modo contínuo ou pressionar para falar (só no modo voz);
- teste de microfone e saída de áudio (só no modo voz);
- opção de guardar o histórico neste aparelho.

As preferências ficam no armazenamento local do navegador. A chave do Gemini pode ficar somente na memória da sessão, se essa opção for desligada nas Configurações.

## Motores de IA

### Comandos locais

Sem IA, funcionam comandos de hora, data, cálculo, memória, lembretes, temporizador, planos simples, abertura de sites conhecidos e pesquisa pública quando houver internet e permissão.

### API — Gemini online

Use uma chave criada pelo próprio usuário no Google AI Studio. Não existe chave embutida. A página envia a chave somente ao Google nas chamadas iniciadas pelo usuário. O botão de teste lista os modelos de conversa disponíveis para a chave e permite selecionar um. O limite de uso é a cota do Google na chave. É pela API que a foto é gerada/editada (modelo de imagem configurável, padrão `gemini-2.5-flash-image`); se a chave/plano não tiver o modelo, o erro é mostrado.

### Ollama no PC (baixar oficialmente)

Baixe o programa pelo botão oficial (ollama.com) em Inteligência e modelos e abra o Ollama; depois baixe o modelo pela interface ou pelo PowerShell (`ollama pull …`). Rodando no PC, não há cota de uso — o limite é o hardware — e a conversa funciona offline. Informe o endereço do Ollama, normalmente `http://localhost:11434`. A interface:

- verifica disponibilidade e versão;
- lista modelos instalados, tamanho, parâmetros e quantização retornados pelo Ollama;
- estima memória necessária;
- define o modelo padrão;
- baixa modelo somente após confirmação, com progresso e cancelamento;
- remove modelo somente após confirmação.

Para o navegador alcançar o Ollama, libere somente a origem da página em `OLLAMA_ORIGINS`. Não use `*` e não abra a porta no roteador. Uma página HTTPS chamando um endereço HTTP em outro aparelho pode ser bloqueada como conteúdo misto; nesse caso, use a versão local/PWA no mesmo computador ou um endereço HTTPS confiável sob seu controle.

### Automático híbrido

- Online: prefere Gemini e usa Ollama como reserva.
- Offline: usa somente Ollama local e comandos locais.
- Pesquisa online fica indisponível offline; a interface informa isso em vez de simular resultados.
- Se a opção de retorno automático estiver desligada, depois de uma queda o Ollama continua preferido quando a internet voltar, com Gemini como reserva.

## Texto ou voz (simplificado)

Três escolhas em Configurações → Texto ou voz:

- **Só texto:** sem microfone e sem fala; os controles de áudio somem da tela e a IA segue completa por escrito (foto, código, pesquisa).
- **Voz robotizada:** a voz do próprio aparelho, leve, sem baixar nada, offline.
- **Voz boa (Dii):** voz feminina baixável que fala offline; com chave Gemini, a voz feminina online cobre enquanto não baixa.

Velocidade e tom ficam visíveis no modo voz, com prévia ao soltar. Microfone, transcrição, Kokoro e demais motores extras ficam recolhidos em "Ajustes avançados de áudio".

## Foto, código, pesquisa e vídeo

- **Foto:** "cria uma imagem de…" gera pela API Gemini; anexar uma foto permite analisar (API ou modelo de visão do Ollama) ou editar pela API. A imagem gerada tem botão de download; o histórico guarda só o pedido, não a foto.
- **Código:** respostas de programação vêm em bloco formatado com botão **Copiar**.
- **Pesquisa:** com fontes, nos painéis ao redor do núcleo (online).
- **Vídeo:** não é gerado nesta página — exige serviço/modelo pesado. A assistente monta roteiro, storyboard e prompt para um gerador externo, sem simular o vídeo.

## Voz e microfone (avançado)

### Modos de entrada

- **Contínuo:** escuta, processa, responde e volta a escutar. A captura pausa durante a fala e o processamento para evitar capturar a própria resposta.
- **Pressionar para falar:** captura somente enquanto o botão é mantido pressionado; ao soltar, transcreve e envia.

### Transcrição

- **Navegador:** usa `SpeechRecognition` quando disponível e o microfone padrão do sistema. A página não consegue trocar esse microfone pela API do navegador.
- **Gemini:** grava do microfone escolhido e envia o áudio ao Google para transcrição. Exige chave e internet.
- **Servidor local compatível:** grava do microfone escolhido e envia para um endpoint compatível com `/v1/audio/transcriptions`, por exemplo um servidor Whisper local configurado pelo usuário.

Sem um servidor local de transcrição, não há reconhecimento de voz totalmente offline nesta versão web.

### Saída de voz

A voz padrão é **feminina** em todos os motores:

- **Automático:** Gemini online (voz feminina), depois a Dii baixada, depois Kokoro local configurado, depois a voz feminina do aparelho.
- **Dii baixada:** modelo Piper de voz feminina em português brasileiro que roda no próprio navegador e fala offline. O download (cerca de 63,5 MB do modelo + 19 MB do fonetizador) só acontece ao clicar em **Baixar voz boa Dii** em Configurações → Texto ou voz, com progresso e cancelamento; o modelo fica guardado neste aparelho (OPFS) e pode ser apagado no mesmo lugar. Voz de TigreGotico Lda / OpenVoiceOS, licença CC BY-NC-ND 4.0 (uso pessoal).
- **Gemini:** voz feminina gerada online com a chave do usuário (padrão Kore).
- **Kokoro local:** servidor compatível com `/v1/audio/speech`, normalmente em `http://localhost:8880`; voz padrão `pf_dora` (feminina).
- **Aparelho:** `speechSynthesis` do navegador/sistema; a escolha automática prefere voz feminina em português — uma voz masculina só entra se for escolhida manualmente na lista.

Configurações disponíveis: microfone, teste com nível, sensibilidade de detecção para gravações, dispositivo de saída quando o navegador suporta `setSinkId`, volume, **velocidade da fala (0,7–1,4×)** e **tom grave↔agudo (0,8–1,4×)** valendo para Dii, Gemini, Kokoro e aparelho, com prévia ao soltar o controle, voz do Gemini/Kokoro/aparelho, ligar/desligar respostas faladas e interrupção manual da fala.

A voz do aparelho segue a saída padrão do sistema; navegadores não oferecem seleção de saída para `speechSynthesis`.

## Ferramentas e permissões

Ferramentas preservadas:

- conversa (só texto ou com voz);
- foto gerada/editada pela API e análise de imagem anexada;
- programação com código copiável;
- roteiro/storyboard/prompt de vídeo (sem gerar o vídeo);
- pesquisa com fontes e painéis de resultados;
- abertura de sites;
- cálculos;
- anotações e memória;
- lembretes e temporizador;
- planos;
- música por link do YouTube;
- histórico de conversas.

Permissões separadas controlam pesquisa, abertura de sites, tarefas e propostas de memória. Guardar ou apagar memória sempre pede confirmação. Endereços externos desconhecidos pedidos pela IA também pedem confirmação.

Esta interface não executa comandos arbitrários do sistema, não abre programas e não altera arquivos do computador.

## Dados locais

Ajustes, memória, lembretes, planos e histórico ficam no navegador/aparelho. É possível exportar um JSON sem a chave do Gemini, importar dados e apagar todos os dados locais.

Limpar os dados do navegador apaga essas informações. Guarde a chave do Gemini em local seguro se optar por não mantê-la no aparelho.

## PWA

O manifesto e os ícones estão incluídos. Quando o navegador oferece instalação, o botão **Instalar PWA** usa esse fluxo. Caso contrário, use o menu do navegador para instalar/adicionar à tela inicial.

No pacote para hospedagem própria, o `sw.js` incluído no pacote Windows/web permite cache da interface para abertura offline. Serviços locais como Ollama e Kokoro continuam dependendo dos servidores estarem rodando.

## Windows portátil

Baixe `assistente-windows.zip`, extraia tudo e use:

- `Abrir Assistente.bat` — janela completa em modo aplicativo do Edge/Chrome, com perfil local próprio; sem Edge/Chrome, abre no navegador padrão.
- `Icone Flutuante.bat` — núcleo pequeno, arrastável e sempre visível; clique abre a conversa, botão direito abre o menu.
- `Instalar Atalhos.bat` — cria atalhos na área de trabalho e no menu Iniciar.
- `Iniciar com o Windows.bat` — cria o atalho de inicialização somente quando executado pelo usuário.
- `Desinstalar Atalhos.bat` — remove atalhos criados, sem apagar a pasta do assistente.

O pacote é portátil e não exige instalador. Os scripts PowerShell são texto aberto para inspeção. Eles não executam comandos pedidos pela IA.

## Limites que dependem do aparelho

Estes itens precisam ser testados no computador/celular real:

- permissão e qualidade do microfone;
- vozes instaladas no sistema;
- chave e cota do Gemini;
- Ollama, modelos e memória disponível;
- Kokoro e servidor local de transcrição;
- janela flutuante do navegador ou do Windows;
- atalhos e inicialização no Windows.
