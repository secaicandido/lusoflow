# LusoFlow

Aplicação web em francês para aprender português de Angola. JavaScript nativo, sem compilação. As fontes Nunito estão incluídas sob a licença OFL. A Kiala e os avatares são desenhados em SVG.

## Testar

No directório com index.html, executar `python3 -m http.server 8000` e abrir http://localhost:8000/. Para uma versão portátil, abrir o HTML autónomo fornecido em separado. A instalação como PWA e o cache do site exigem HTTPS ou localhost. A gravação depende da autorização do microfone. A voz sintética dá prioridade a pt-AO, depois pt-PT e pt-BR. Na falta de voz, usar a frase escrita. Não há avaliação automática da pronúncia.

## Publicar no GitHub Pages

1. Com a conta secaicandido, criar o repositório público lusoflow em https://github.com/new .
2. Descompactar o ZIP. Em Add file → Upload files, arrastar os ficheiros para a raiz do repositório. Confirmar que index.html está na raiz e guardar em main.
3. Em Settings → Pages → Build and deployment, escolher Deploy from a branch, main, /(root), Save.
4. Quando a publicação terminar, abrir https://secaicandido.github.io/lusoflow/ e testar uma sessão. Ao publicar alterações, mudar cacheName no sw.js para actualizar a cache.

Alternativa para quem já tem Git e GitHub CLI autenticado e ainda não criou o repositório, dentro do directório extraído:

    git init -b main
    git add .
    git commit -m "LusoFlow v1"
    gh repo create secaicandido/lusoflow --public --source=. --push
    gh api -X POST repos/secaicandido/lusoflow/pages -f 'source[branch]=main' -f 'source[path]=/'

## Perfis e contas

O perfil local usa localStorage, um por navegador e origem. A limpeza do navegador apaga os dados locais. O menu do avatar permite exportar e importar JSON. O ficheiro contém o nome e o histórico, deve ser guardado em privado. Não carregar cópias pessoais no GitHub.

Para activar autenticação e sincronização manual, criar um projecto Supabase, executar setup.sql no SQL Editor, activar email e senha e definir a URL do site na configuração de autenticação. Em sync.js preencher endpoint com o URL HTTPS do projecto sem barra final e publicKey com a chave publicável. Nunca usar chave secreta ou service_role. Actualizar cacheName e publicar novamente. Testar com duas contas independentes antes de disponibilizar ao público. Definir informação de privacidade, retenção e eliminação de dados antes de recolher dados de menores.

Após criar o perfil, abrir o avatar → Compte et sauvegarde. Criar conta, confirmar o e-mail se necessário e entrar. Cada entrada sincroniza as sessões locais com o histórico remoto. O perfil remoto tem prioridade. Voltar a entrar para enviar sessões novas. Evitar edições simultâneas. O perfil local permanece neste navegador. O token não é guardado. Usar apenas em dispositivo pessoal. A ligação real ao Supabase requer configuração externa.

## Conteúdo

cours.js contém 32 lições de cinco frases. Cada linha segue título | objectivo | nota | frase=tradução. Os quatro grupos de oito lições correspondem a A1, A2, B1 e B2. Preservar a ordem dos identificadores em futuras versões. O nível é orientativo, sem certificação. O teste de oito perguntas oferece uma sugestão inicial. Exercícios de escrita comparam a frase-modelo normalizada e podem rejeitar sinónimos. A sessão só é registada ao terminar as perguntas. Cada acerto vale 10 XP. Revisões de erros são imediatas. Os acertos passam por intervalos de 1, 3, 7, 14 e 30 dias. O tempo inclui o estudo com o separador visível.

## Extensão

Depois de app.js, registar opcionalmente window.LusoFlow.installTutor(async ({pt,fr}) => ...) com uma função que devolva texto. O botão de explicação adicional só aparece quando esse adaptador está instalado. Manter segredos num servidor externo. Por omissão não há IA nem chamadas de tutoria.

## Verificação manual

- Criar perfil com cada nível. Confirmar que a finalidade escolhida coloca as lições relevantes no início.
- Concluir uma lição com erro. Conferir o resumo, a revisão e a persistência ao recarregar.
- Exportar JSON e importar noutro navegador. Testar pesquisa por palavras com e sem acentos.
- Após a primeira visita, desligar a Internet e recarregar a página inicial.
