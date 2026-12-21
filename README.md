# SICUST
Sistema Integrado de Controle de Custodiados · piloto local para uma delegacia.

**Usar apenas dados fictícios até validação institucional.** O piloto mantém registros locais, sem integração com sistemas oficiais. Nenhuma comunicação é enviada automaticamente.

## Primeiro acesso no Windows

1. Extraia a pasta inteira. Com Python 3.12 de 64 bits instalado, abra **Iniciar.bat**. A distribuição com a pasta `pacotes` instala as dependências sem internet. O código baixado do GitHub requer internet na primeira instalação. Depois o ambiente local é reutilizado.
2. Na primeira execução, informe no terminal seu e-mail ou matrícula, o nome e uma senha pessoal de pelo menos 12 caracteres para o primeiro administrador. A senha não aparece enquanto é digitada. Não há credencial padrão.
3. Mantenha a janela aberta. O navegador abre em http://127.0.0.1:8443 somente no computador servidor. Encerre com Ctrl+C no terminal.
4. Em **Configurações**, informe a unidade e o horário do PDF diário. Para exibir também o município na segunda linha do cabeçalho, use o formato `Unidade | Município · MT`. Crie as contas individuais e entregue cada senha temporária em particular. No primeiro acesso o usuário deve trocá-la. Redefinição e suspensão invalidam as sessões anteriores. Bloquear encerra a sessão. Expiração por inatividade em aproximadamente 15 minutos.
5. Todos os perfis operam os registros e os relatórios. Delegados e administradores podem retificar com justificativa e consultar as 300 operações mais recentes. O banco mantém as anteriores. Apenas administradores gerenciam contas, ajustes e backup manual.

## Leitura do painel

O resumo superior mostra todas as custódias ativas, com as mais longas primeiro. A coluna **Situação** classifica a permanência. Regular indica menos de 18h, Atenção vai de 18h até antes de 22h, Urgente vai de 22h a 24h inclusive e Excedido indica mais de 24h. O horário da última refeição considera recebimentos. O traço indica ausência de registro. Horários de outros dias incluem dia e mês.

A busca e os filtros abaixo do resumo afetam os cartões. Os tons claros distinguem pessoas e não representam prazos. Os registros e as fotos continuam disponíveis nos cartões. Em **Nova entrada**, selecione **FLAGRANTE** ou **MANDADO PRISÃO**. As classificações antigas permanecem no histórico até eventual retificação, sem conversão automática.

## Teste de plantão

Mantenha o painel aberto e use outro navegador ou celular autorizado. Em **Visão geral**, use **Nova entrada** para cadastrar uma pessoa. No cartão, escolha **Refeição → Almoço**, fotografe um objeto, marque o resultado e confirme. Verifique na primeira sessão o horário, a foto e a ficha correta. O painel consulta o servidor a cada 2,2 segundos quando visível. Reabra a ficha para atualizar um histórico já aberto. Repita com recusa, falta de conexão, correção, saída e busca nas custódias encerradas. Confira o PDF. O relógio usa a hora do servidor em Mato Grosso (UTC−4). Mantenha-o sincronizado.

- A legenda e os filtros mostram menos de 18 horas em verde, de 18 até 24 horas em laranja e mais de 24 horas em vermelho. **Com alertas** conta pessoas com ao menos uma pendência. A verificação de água é lembrada após duas horas. São referências operacionais do piloto.
- Os 15 eventos têm os mesmos três resultados. Selecione **Recebeu**, **Recusou** ou **Vai pagar Fiança**. Para encerrar uma custódia, registre **Saída** ou **Transferência**, escolha **Recebeu**, informe o destino ou fundamento e confirme. A intenção de pagar fiança mantém a custódia ativa. Registros anteriores permanecem no histórico.
- A foto opcional da entrada aparece no cartão. Fotos de atendimento aparecem na ficha e na galeria de custódias ativas. Para uma ficha encerrada, consulte **Histórico**. Use **Bloquear** ao deixar o computador.

Os alertas são visuais e dependem do painel aberto. A virada do dia é usada como referência de pernoite. Confira também antes de dormir. O intervalo noturno é estimado pela última refeição confirmada. Uma fotografia não prova acesso contínuo à água nem cumprimento de todas as obrigações. A equipe deve conferir as condições, registrar providências e enviar documentos pelos canais oficiais.

## Celular na rede interna

A equipe de TI deve definir nome DNS interno fixo que resolva para o IPv4 local do servidor, emitir certificado TLS com esse nome no SAN, instalar a cadeia de confiança nos dispositivos autorizados e restringir a porta TCP 8443 à rede interna autorizada. Não publicar na internet. Não ignorar alertas de certificado.

Com o servidor parado, colocar cert.pem (certificado e intermediários) e key.pem (chave privada PEM protegida por permissões do Windows) em %LOCALAPPDATA%\SICUST sob a conta que executará o programa. Configurar SICUST_HOST no ambiente dessa conta com o nome DNS, sem protocolo ou porta, e abrir novamente Iniciar.bat. Usar https://NOME-INTERNO:8443 no computador e no celular. Para voltar ao modo local remova a variável. Nenhuma regra de firewall ou certificado é instalado pelo programa. Verifique a cobertura Wi-Fi próxima à cela e o armazenamento automático de fotos no aparelho.

## Dados e recuperação

SQLite, chaves, PDFs automáticos e cópias ficam sob %LOCALAPPDATA%\SICUST. SICUST_DATA permite indicar outra pasta privada. O programa protege campos de cadastro e detalhes, imagens, PDFs automáticos e backups com Fernet e guarda as chaves com DPAPI do usuário Windows. Identificação dos operadores, auditoria, tipos e horários de eventos e outros metadados estão em claro no SQLite. Usar conta Windows dedicada, permissões restritas e criptografia de disco. A auditoria não é imutável contra administradores da máquina. PDFs baixados ficam fora do cofre. Fotos são reduzidas e convertidas em JPEG sem preservar o original. Não utilizar para guardar originais periciais.

Enquanto o servidor está ativo, a rotina verifica o corte a cada minuto. Gera um PDF diário no corte (16h por padrão), tenta recuperar o dia anterior ausente e mantém a primeira versão. Eventos posteriores exigem nova emissão manual no período. Há backup na primeira execução do dia e após o corte, se necessário. Monitorar espaço livre. Não há expurgo automático. Cópias no mesmo disco não cobrem perda do computador. Definir retenção e cópia externa institucional protegida, incluindo recuperação do perfil Windows e chaves, antes de operar com dados reais.

Para ensaio de restauração, na pasta do programa e no mesmo perfil Windows, execute no PowerShell com caminhos ajustados. O destino deve ser novo.

    .\.venv\Scripts\python.exe restore.py "C:\caminho\copia.bak" "C:\pasta-privada\ensaio"

A recuperação valida o arquivo e o SQLite e descarta sessões. Para inspecionar a cópia, pare o servidor, defina $env:SICUST_DATA para a pasta recuperada e $env:SICUST_HOST para '127.0.0.1' em um novo PowerShell e rode .\Iniciar.bat. Não substitua a base ativa durante o teste.

## Verificação

Execute python test_pilot.py com as dependências instaladas no Python 3.12 no Windows. O teste usa diretório temporário, banco descartável e HTTPS de loopback na porta 18967. A homologação deve incluir aparelhos reais, revisão independente de segurança, capacidade de disco, perda de rede, procedimentos de contingência e validação das regras e dos relatórios pela instituição.

## Versão web do piloto

As versões local e web compartilham interface e opções de eventos. As contas e os bancos são separados. A versão web usa o projeto Supabase configurado em `online/cloud.js`. É necessário um usuário autorizado por `sc_access`, acesso à tabela `sc_events` e armazenamento privado `sicust-fotos`. A versão web usa os recursos existentes do serviço e não cria contas automaticamente. Antes da homologação, confira também as políticas de acesso, validação dos novos resultados e encerramento de custódias no servidor.

Para compilar, na pasta `online`, execute `npm ci` e `node build.mjs`. A saída estática vai para a pasta `web` ao lado da pasta do projeto. Não publique a pasta de código local, chaves, senhas, dados ou imagens pessoais. Para o teste automatizado, instale Playwright, Pillow e PyMuPDF no ambiente de testes, instale o Chromium do Playwright e execute `python smoke.py`. O teste simula o serviço remoto e usa dados descartáveis.
