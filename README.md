# SICUST
Sistema Integrado de Controle de Custodiados · piloto local para uma delegacia.

**Usar apenas dados fictícios até validação institucional.** O piloto mantém registros locais, sem integração com sistemas oficiais. Nenhuma comunicação é enviada automaticamente.

## Primeiro acesso no Windows

1. Instale Python 3.12 de 64 bits com o comando python disponível. Abra Iniciar.bat. A primeira instalação requer internet para as dependências. Nas próximas inicializações o ambiente local é reutilizado.
2. No terminal informe a matrícula, o nome e uma senha pessoal de pelo menos 12 caracteres para o primeiro administrador. A senha não aparece enquanto é digitada. Não há credencial padrão.
3. Mantenha a janela aberta. O navegador abre em http://127.0.0.1:8443 somente no computador servidor. Encerre com Ctrl+C no terminal.
4. Em Administração informe a unidade e o horário do PDF diário. Crie as contas individuais e entregue cada senha temporária em particular. No primeiro acesso o usuário deve trocá-la. Redefinição e suspensão invalidam as sessões anteriores. Bloquear encerra a sessão. Expiração por inatividade em aproximadamente 15 minutos.
5. Todos os perfis operam os registros e os relatórios. Delegados e administradores podem retificar com justificativa e consultar as 300 operações mais recentes. O banco mantém as anteriores. Apenas administradores gerenciam contas, ajustes e backup manual.

## Teste de plantão

Cadastre duas pessoas fictícias, mantenha o painel aberto e use outro navegador ou celular autorizado. Em Cartões, escolha Registrar, Almoço, fotografe um objeto e confirme. Verifique na primeira sessão o horário, a foto e a ficha correta. O painel consulta o servidor a cada 2,2 segundos quando visível. Reabra a ficha para atualizar um histórico já aberto. Repita com recusa, falta de conexão, correção, saída e busca nas custódias encerradas. Confira o PDF. O relógio usa a hora do servidor em Mato Grosso (UTC−4). Mantenha-o sincronizado.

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
