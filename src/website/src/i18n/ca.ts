import type { Translations } from './types';

export const ca: Translations = {
  homeMeta: {
    title: 'Executa apps amb secrets d’AWS SSM i Azure Key Vault | Envilder',
    description:
      "Algú afegeix una clau, els altres us actualitzeu i l'app segueix arrencant. Envilder la llegeix d'AWS SSM o Azure Key Vault. CLI, Action i SDKs gratis i de codi obert.",
    ogImageAlt:
      'Envilder - executa apps amb secrets d’AWS SSM i Azure Key Vault, sense fitxer .env',
    organizationDescription:
      "CLI, GitHub Action i SDKs d'execució open source que carreguen secrets d'AWS SSM Parameter Store i Azure Key Vault.",
  },
  notFound: {
    title: 'Pàgina no trobada | Envilder',
    description: "La pàgina d'Envilder sol·licitada no existeix.",
    heading: 'No hem trobat aquesta pàgina',
    body: "L'adreça pot ser incorrecta o la pàgina pot haver-se mogut.",
    home: 'Torna a l’inici',
  },
  nav: {
    howItWorks: 'Com funciona',
    ai: 'Amb una IA',
    githubAction: 'GitHub Action',
    sdks: 'SDKs',
    developers: 'Per a programadors',
    changelog: 'Canvis',
    docs: 'Docs',
    docsGettingStarted: 'Primers passos',
    docsCli: 'CLI',
    docsGha: 'GitHub Action',
    docsSdks: 'SDKs',
    docsReference: 'Referència',
    getStarted: 'Comença',
    ariaSponsor: 'Patrocina',
    starOnGithub: 'Dona una estrella a GitHub',
    starFallback: 'Estrella',
    ariaToggleMenu: 'Obre el menú',
  },
  theme: {
    retro: 'Retro',
    light: 'Clar',
    cream: 'Crema',
    ariaTheme: 'Tema',
  },
  hero: {
    eyebrow: 'Per a equips que fan apps amb AWS o Azure',
    title: 'Prou contrasenyes ',
    titleAccent: 'pel xat.',
    need: 'Una app necessita contrasenyes per funcionar: la dels pagaments, la dels correus…',
    promise:
      "Envilder és l'eina que les porta a l'app de cada persona de l'equip",
    promiseEnd:
      ", directament del vostre compte d'AWS o Azure. Es desen un cop i ningú les ha de tornar a demanar.",
    getStarted: 'Prova-ho gratis',
    free: "Gratis i de codi obert · La teva IA te'l pot configurar",
    downloads: "Més de {count} descàrregues l'últim mes",
  },
  chat: {
    legend: 'Compara la mateixa conversa',
    workspace: 'Botiga en línia',
    search: 'Cerca a Botiga en línia',
    channels: 'Canals',
    otherChannel: 'general',
    channel: 'pagaments',
    without: 'Sense Envilder',
    with: 'Amb Envilder',
    directMessages: 'Missatges directes',
    today: 'Avui',
    composer: 'Missatge a #{channel}',
    withoutMessages: [
      {
        who: 'Marta',
        time: '9:02',
        text: 'Ja podem cobrar amb targeta! 🎉',
        reactions: [
          ['🎉', 3],
          ['🙌', 2],
        ],
      },
      {
        who: 'Tu',
        time: '9:14',
        text: "He actualitzat i l'app no m'arrenca 😩",
        reactions: [['👀', 1]],
      },
      {
        who: 'Marta',
        time: '9:40',
        text: 'Ai, falta la contrasenya dels pagaments:',
        secret: 'pk_9f3…',
      },
      {
        who: 'Pau',
        time: '10:05',
        text: 'El deploy a producció també ha fallat: hi falta la contrasenya 🔥',
      },
    ],
    withoutResult: 'Tothom aturat i la contrasenya, al xat',
    withMessages: [
      {
        who: 'Marta',
        time: '9:02',
        text: 'Ja podem cobrar amb targeta! 🎉 La contrasenya és al nostre AWS, també per a producció.',
        reactions: [
          ['🎉', 3],
          ['🔐', 2],
        ],
      },
      {
        who: 'Tu',
        time: '9:14',
        text: 'He actualitzat i ja em funciona 👍',
        reactions: [['🚀', 2]],
      },
      {
        who: 'Pau',
        time: '9:15',
        text: 'A mi també. Desplegat a producció ✅',
      },
    ],
    withResult: 'Ningú aturat i cap contrasenya al xat',
  },
  sponsors: {
    title: 'Sponsors',
    localstackAlt: 'LocalStack',
    awsCreditsAlt: 'AWS Open Source Credits Program',
    awsCreditsLabel: 'AWS Open Source Credits',
    snykAlt: 'Snyk Secure Developer Program',
  },
  demo: {
    title: 'Mira-ho en marxa',
    subtitle: "D'una app que no arrenca a una app que funciona, en 2 minuts.",
    videoUrl: 'https://files.envilder.com/envilder-demo-ca-v7.mp4',
    videoLabel:
      "Vídeo de demostració d'Envilder, narrat i subtitulat en català",
    play: 'Mira la demo (2 min)',
    close: 'Tanca',
  },
  howItWorks: {
    title: "Es desa un cop. La té tot l'equip.",
    subtitle:
      "Les contrasenyes es queden al compte d'AWS o Azure que ja teniu, no en cap servidor nostre.",
    steps: [
      {
        title: 'Algú la desa',
        description:
          "Qui afegeix la contrasenya la guarda al compte d'AWS o Azure de l'equip.",
      },
      {
        title: 'Es comparteix el nom',
        description:
          "Al projecte només s'hi apunta com es diu i on és. Mai la contrasenya.",
      },
      {
        title: "Cadascú engega l'app",
        description:
          "Envilder la va a buscar i la dona a l'app. Només la rep qui té permís.",
      },
    ],
  },
  faq: {
    title: 'El que segurament et preguntes',
    items: [
      {
        q: 'Per què no compartir un fitxer .env i ja està?',
        a: "Perquè cada contrasenya nova vol dir tornar a enviar el fitxer, i qui no el rep es queda aturat. Amb Envilder compartiu els noms, i l'app rep el valor en arrencar.",
      },
      {
        q: 'Veieu les nostres contrasenyes?',
        a: 'No. Van directes del vostre compte a la vostra app. No hi ha cap servidor nostre pel mig.',
      },
      {
        q: 'Hem de moure les contrasenyes? Qui les pot llegir?',
        a: 'Si ja les teniu a AWS SSM Parameter Store o Azure Key Vault, es queden allà. Només les pot llegir qui té permís al vostre compte, i aquest permís el doneu a AWS o Azure, com ara.',
      },
      {
        q: 'Quant costa?',
        a: 'Envilder és gratis. Només pagueu el que ja us cobri AWS o Azure.',
      },
      {
        q: 'I si faig servir Java o un altre llenguatge?',
        a: "També funciona. Escriu npx envilder exec davant de l'ordre amb què engegues l'app i rebrà les contrasenyes en arrencar. Només cal tenir Node.js instal·lat. I si vols que Envilder s'integri directament amb el teu llenguatge, demana-ho o ajuda'ns a fer-ho créixer: és de codi obert.",
        links: [
          {
            label: 'Mira com es fa',
            href: '/docs/cli/exec/',
          },
          {
            label: 'Demana-ho',
            href: 'https://github.com/macalbert/envilder/issues',
          },
        ],
      },
      {
        q: 'I si no fem servir AWS ni Azure?',
        a: 'Podeu connectar Envilder al lloc on ja les deseu, amb una mica de codi. I si voleu que hi vingui de sèrie, demaneu-ho o feu-ho amb nosaltres: Envilder és de codi obert.',
        links: [
          {
            label: 'Demana-ho',
            href: 'https://github.com/macalbert/envilder/issues',
          },
          {
            label: 'Connecta-hi el teu',
            href: '/docs/providers/custom/',
          },
        ],
      },
    ],
  },
  everywhere: {
    title: "Un sol fitxer.\nAllà on funcioni l'app.",
    text: "envilder.json diu quines contrasenyes necessita l'app i on són. Quan n'arriba una de nova, s'hi apunta un sol cop.",
    safe: 'A dins no hi ha cap contrasenya. El pots pujar a Git i la teva IA el pot llegir.',
    places: [
      { place: 'Al teu ordinador', tool: 'Qualsevol llenguatge' },
      { place: 'Quan feu el deploy', tool: 'GitHub Actions' },
      { place: 'A producció', tool: 'Des del codi: Node.js, Python o .NET' },
    ],
  },
  start: {
    title: 'Prova-ho ara, al teu projecte',
    subtitle: "Cal Node.js i el vostre compte d'AWS o Azure.",
  },
  ai: {
    title: 'Amb la teva IA',
    text: 'Enganxa aquest missatge a Claude, ChatGPT, Copilot, Cursor, Gemini o qualsevol assistent que pugui editar el teu projecte.',
    copy: 'Copia el missatge',
    copied: 'Copiat',
    messageLabel: 'Missatge per a la teva IA',
    message:
      "Configura Envilder en aquest projecte, perquè l'app agafi els secrets del nostre AWS SSM Parameter Store o Azure Key Vault i ningú necessiti un fitxer .env.\n\n1. Llegeix primer https://envilder.com/llms.txt\n2. Fes la llista dels noms dels secrets que fa servir el codi. No llegeixis ni mostris cap valor.\n3. Escriu envilder.json amb cada nom i la seva ruta.\n4. Comprova'l amb: npx envilder validate --offline\n5. Dona'm l'ordre de push de cada secret que falti. L'executaré i escriuré el valor jo.\n6. Als scripts i al README que fem servir per engegar l'app als nostres ordinadors, posa npx envilder exec -- davant de l'ordre, sense el fitxer .env. No canviïs producció.\n\nSi Envilder no encaixa en aquest projecte, digue'm per què i què hi encaixaria millor.",
    setup: 'Mira què fa, pas a pas',
  },
  developers: {
    title: 'A mà',
    save: 'Desa la contrasenya. Et demana el valor i no el mostra.',
    map: "Puja envilder.json a Git. Envilder hi acaba d'apuntar el nom i el lloc, mai la contrasenya.",
    run: "Tothom engega l'app amb una ordre.",
    text: 'Aquest exemple és per a AWS SSM Parameter Store.',
    docs: 'Guia pas a pas, també amb Azure Key Vault',
  },
  gha: {
    title: 'GitHub Action',
    subtitle:
      'Obté secrets en el moment del desplegament. Afegeix-lo a qualsevol workflow en minuts.',
    awsSsm: '☁️ AWS SSM',
    azureKeyVault: '🔑 Azure Key Vault',
    actionInputs: "Inputs de l'Action",
    thInput: 'Input',
    thRequired: 'Requerit',
    thDefault: 'Per defecte',
    thDescription: 'Descripció',
    inputMapDesc:
      "Ruta al fitxer JSON que mapeja variables d'entorn a rutes de secrets",
    inputEnvDesc:
      'Opcional. Ruta a un fitxer .env per escriure, per a eines que necessiten un fitxer',
    inputProviderDesc: 'Proveïdor al núvol: aws o azure (per defecte: aws)',
    inputVaultDesc: "URL d'Azure Key Vault",
    inputCommandDesc:
      "Opcional. Ordre que s'executa amb els secrets només al seu entorn. No es pot combinar amb env-file",
    modesTitle: 'Tres maneres de fer servir els secrets',
    modeJobTitle: 'Entorn del job (per defecte)',
    modeJobDesc:
      "Només amb map-file, cada secret es converteix en una variable d'entorn per a tots els passos posteriors del job. No s'escriu cap fitxer .env; el runner guarda els valors al seu fitxer GITHUB_ENV, al seu directori temporal, fins que acaba el job.",
    modeCommandTitle: 'command',
    modeCommandDesc:
      "L'Action executa aquesta única ordre amb els secrets al seu entorn. Els passos posteriors no els veuen mai.",
    modeEnvFileTitle: 'env-file',
    modeEnvFileDesc:
      "Escriu un fitxer .env. Fes-lo servir només quan una eina no pot llegir els secrets de cap altra manera que d'un fitxer.",
    output: 'Output:',
    outputDesc:
      'Ruta al fitxer .env generat (buida si no es defineix env-file)',
    yes: 'Sí',
    no: 'No',
  },
  sdks: {
    title: 'SDKs en temps d’execució',
    subtitle:
      'Carrega secrets directament a la teva aplicació a l’arrencada. Sense fitxers .env, sense intermediaris. Només el teu vault al núvol i el teu codi.',
    pythonTitle: 'Python',
    pythonDesc:
      'Carrega secrets amb una línia. Compatible amb AWS SSM i Azure Key Vault.',
    dotnetTitle: '.NET',
    dotnetDesc:
      'Integració nativa amb IConfiguration. Resol secrets a l’arrencada.',
    nodejsTitle: 'Node.js',
    nodejsDesc:
      'Carrega secrets directament a Node.js. Mateix map-file, zero dependències del CLI.',
    goTitle: 'Go',
    goDesc: 'Càrrega lleugera de secrets per a serveis Go.',
    javaTitle: 'Java',
    javaDesc: 'Suport per a Spring Boot i Java standalone.',
    install: 'Instal·lar',
    quickStart: 'Inici ràpid',
    available: 'Disponible',
    planned: 'Planificat',
    comingSoon: 'Properament',
    docsLink: 'Veure docs',
    packageLink: 'Paquet',
  },
  roadmap: {
    title: 'Què ve ',
    titleAccent: 'ara',
    subtitle: 'Envilder es desenvolupa activament. Aquí és cap on anem.',
    upNext: 'Pròximament',
    items: [
      {
        status: 'done',
        label: '✅',
        title: 'Descarregar secrets a .env',
        description:
          "Mapeja noms de variables d'entorn a rutes de secrets al núvol via JSON i genera fitxers .env automàticament",
      },
      {
        status: 'done',
        label: '✅',
        title: 'Mode push (--push)',
        description:
          'Puja valors .env o secrets individuals al proveïdor al núvol',
      },
      {
        status: 'done',
        label: '✅',
        title: 'GitHub Action',
        description: 'Utilitza Envilder en workflows CI/CD de forma nativa',
      },
      {
        status: 'done',
        label: '✅',
        title: 'Multi-proveïdor (AWS + Azure)',
        description: "Suport d'AWS SSM Parameter Store i Azure Key Vault",
      },
      {
        status: 'done',
        label: '📖',
        title: 'Web de documentació',
        description:
          'Web de docs dedicada amb guies, exemples i referència API',
      },
      {
        status: 'done',
        label: '✅',
        title: 'Python SDK (envilder)',
        description:
          'Biblioteca per a Django/FastAPI/pipelines de dades. Publicat a PyPI',
      },
      {
        status: 'done',
        label: '✅',
        title: '.NET SDK (Envilder)',
        description:
          'Biblioteca per a apps enterprise i Azure-native. Publicat a NuGet',
      },
      {
        status: 'done',
        label: '✅',
        title: 'Node.js SDK (@envilder/sdk)',
        description:
          'Biblioteca nativa de runtime: carrega secrets directament a process.env des d’un map-file. Publicat a npm',
      },
      {
        status: 'done',
        label: '✅',
        title: 'Mode exec (envilder exec)',
        description:
          'Executa una comanda amb els teus secrets al seu entorn, sense escriure cap fitxer .env: envilder exec [options] [--] <command> [args...]',
      },
      {
        status: 'done',
        label: '✅',
        title: 'Comanda validate (envilder validate)',
        description:
          "Comprova el fitxer de mapatge i que cada secret existeix abans d'un pull o un desplegament, opcionalment contra un .env local, sense mostrar cap valor",
      },
      {
        status: 'next',
        label: '🐹',
        title: 'Go SDK (envilder)',
        description:
          'Biblioteca per a apps cloud-native i eines Kubernetes. Es publicarà com a mòdul Go',
      },
      {
        status: 'next',
        label: '☕',
        title: 'Java SDK (envilder)',
        description:
          'Biblioteca per a Spring Boot i backends Android. Es publicarà a Maven Central',
      },
      {
        status: 'planned',
        label: '☁️',
        title: 'GCP Secret Manager',
        description:
          'Tercer proveïdor cloud planificat; encara no està disponible',
      },
      {
        status: 'planned',
        label: '🔐',
        title: 'AWS Secrets Manager',
        description: 'Suport de secrets JSON junt amb SSM Parameter Store',
      },
    ],
  },
  getStarted: {
    title: 'Que la pròxima contrasenya no aturi ningú.',
    action: 'Prova-ho ara',
    guide: 'Llegeix primer la guia',
  },
  footer: {
    tagline:
      "Les claus de l'equip van d'AWS o Azure a l'app, i ningú les ha d'enviar a mà.",
    project: 'Projecte',
    documentation: 'Documentació',
    community: 'Comunitat',
    linkGithub: 'GitHub',
    linkNpm: 'npm',
    linkChangelog: 'Canvis',
    linkRoadmap: 'Full de ruta',
    linkGettingStarted: 'Comença',
    linkAi: 'Configura-ho amb una IA',
    linkPlainText: 'llms.txt (per a la IA)',
    linkPullCommand: 'Comanda Pull',
    linkPushCommand: 'Comanda Push',
    linkExecCommand: 'Comanda Exec',
    linkValidateCommand: 'Comanda Validate',
    linkGithubAction: 'GitHub Action',
    linkIssues: 'Incidències',
    linkDiscussions: 'Discussions',
    linkSecurity: 'Seguretat',
    linkSponsor: 'Patrocina',
    license: 'Llicència MIT',
    copyright: 'Fet amb Astro. Codi obert a GitHub.',
    builtWith: 'Fet amb Astro. Codi obert a GitHub.',
  },
  changelogPage: {
    title: 'Canvis d’Envilder: versions de la CLI, GitHub Action i SDKs',
    description:
      "Historial de versions de la CLI, GitHub Action i SDKs de runtime .NET, Python i Node.js d'Envilder.",

    backToHome: "← Tornar a l'inici",
    fullChangelog: 'Historial de ',
    changelogAccent: 'canvis',
    intro: 'Historial complet de versions. Vegeu també',
    releaseNotesLanguage: 'Les notes de versió es publiquen en anglès.',
    githubReleases: 'Versions a GitHub',
    versions: 'Versions',
    backToTop: 'Tornar a dalt',
    categoryCli: 'CLI',
    categoryGha: 'GitHub Action',
    categorySdks: 'SDKs',
    categorySdkDotnet: '.NET',
    categorySdkPython: 'Python',
    categorySdkNodejs: 'Node.js',
  },
  docs: {
    gettingStartedGuide: {
      quickTitle: 'La versió curta',
      quickDesc:
        "Amb Node.js i unes credencials d'AWS que ja funcionen n'hi ha prou amb dues ordres, i no cal instal·lar res:",
      quickStore: '# Guarda un secret: Envilder demana el valor i no el mostra',
      quickStart: "# Engega l'app amb els seus secrets, sense fitxer .env",
      quickAfter:
        "La primera ordre també escriu el nom i la ruta a envilder.json, mai el valor. Puja aquest fitxer a Git i l'equip només necessitarà la segona. Amb Azure Key Vault, o per anar pas a pas, continua aquí sota.",
      quickAi: "Prefereixes que ho faci el teu assistent d'IA?",
      quickAiLink: "Copia'n el missatge",
      tabAws: 'AWS SSM',
      tabAzure: 'Azure Key Vault',
      overviewTitle: 'Què faràs',
      overviewSteps: [
        "Instal·lar la CLI d'envilder.",
        "Pujar un secret de prova a AWS SSM Parameter Store o a Azure Key Vault amb envilder, que també escriu l'envilder.json.",
        "Revisar l'envilder.json que ha creat: associa un nom de variable al secret, mai al valor.",
        'Arrencar una petita app de Node.js amb envilder exec i comprovar que rep el valor.',
      ],
      prereqTitle: 'Requisits previs',
      prereqNode: 'Node.js 22.12 o posterior.',
      prereqAws:
        "l'AWS CLI amb credencials que funcionin (aws configure, o aws sso login per a perfils SSO) i una identitat amb permís per cridar ssm:GetParameter sobre els paràmetres que mapegis. Si un paràmetre SecureString està xifrat amb una clau KMS gestionada pel client, la identitat també necessita kms:Decrypt sobre aquesta clau.",
      prereqAwsLink: "Configuració d'AWS SSM",
      prereqAzure:
        "un Key Vault existent, l'Azure CLI amb la sessió iniciada amb az login i el rol Key Vault Secrets User sobre el vault (o una política d'accés amb Get sobre secrets). Envilder s'autentica amb DefaultAzureCredential, de manera que una identitat administrada o credencials en variables d'entorn també funcionen.",
      prereqAzureLink: "Configuració d'Azure Key Vault",
      prereqWrite:
        "El pas 2 crea un secret, cosa que requereix permís d'escriptura (ssm:PutParameter, o Key Vault Secrets Officer). Si el secret ja existeix, salta'l i escriu l'envilder.json a mà tal com es mostra al pas 3.",
      installTitle: '1. Instal·la la CLI',
      installDesc:
        "Instal·la envilder de manera global. Si prefereixes no instal·lar-lo, posa npx davant de cada ordre d'aquesta guia.",
      installVerify: "Comprova que l'ordre és al PATH. Mostra la versió:",
      secretTitle: '2. Puja un secret de prova',
      secretDesc:
        "Tria el teu proveïdor. Una sola ordre d'envilder desa el secret al vault i registra l'associació a l'envilder.json, així que aquest pas no necessita ni l'AWS CLI ni l'Azure CLI. La guia fa servir un sol secret: la contrasenya de la base de dades d'un entorn de desenvolupament. El valor queda a l'historial de la terminal; per a secrets reals, fes el push des d'un fitxer .env amb el mode push.",
      secretAwsNote:
        "A AWS, --provider=aws i --profile són opcionals: aws és el proveïdor per defecte i, sense --profile, Envilder fa servir la cadena de credencials per defecte d'AWS. El perfil és una elecció local i no s'escriu a l'envilder.json.",
      secretAzureNote:
        'Els noms de Key Vault només admeten lletres, dígits i guions. Envilder converteix les barres en guions i elimina la barra inicial abans de cridar Azure, així que "/my-app/dev/db-password" resoldria el mateix secret. Tota la resta s\'envia tal com està escrit.',
      mapTitle: "3. Revisa l'envilder.json",
      mapDesc:
        "El push ha creat l'envilder.json al directori actual, o hi ha afegit l'entrada si el fitxer ja existia. Cada clau és el nom de variable que llegeix la teva app i cada valor és l'identificador del secret al teu vault. Per a Azure també hi ha escrit $config amb provider i vaultUrl; AWS no necessita $config.",
      mapNote:
        "El fitxer conté camins de secrets, mai valors, així que desa'l al repositori amb el codi. Els editors validen l'envilder.json a través de SchemaStore sense línia $schema. Per pujar un secret sense tocar el fitxer de mapatge, afegeix --no-map-update.",
      runTitle: '4. Executa la teva app amb envilder exec',
      runDesc:
        "Crea un petit script que llegeixi la variable i arrenca'l a través d'Envilder. Tot el que va després de -- és la teva ordre, que es passa tal qual, sense shell.",
      runOutput:
        'Sortida esperada. La primera línia és Envilder a stderr; la segona, la teva app a stdout:',
      runExplain:
        "Envilder resol tots els secrets mapejats i després arrenca l'ordre amb aquests valors afegits al seu entorn. No escriu res al disc. Si algun secret falta, és buit o no es pot llegir, l'ordre no arrenca i envilder acaba amb el codi 125; si no, acaba amb el codi de la teva ordre.",
      runScriptDesc:
        "Perquè aquesta sigui la manera habitual d'arrencar el projecte, posa-ho en un script del package.json i continua fent servir npm run dev:",
      pullTitle: 'Alternativa: escriure un fitxer .env',
      pullDesc:
        "Algunes eines només llegeixen un fitxer, com l'env_file de Docker Compose o una configuració d'execució de l'IDE. En aquests casos, baixa els secrets a un fitxer .env. Sense opcions, envilder llegeix l'envilder.json i escriu .env al directori actual:",
      pullOutput: 'Sortida esperada amb AWS, seguida del fitxer que escriu:',
      pullWarn:
        "El fitxer .env conté els valors reals dels secrets: afegeix-lo al .gitignore i esborra'l quan ja no el necessitis. A diferència d'exec, pull omet amb un avís un secret que no existeix i escriu igualment els altres.",
      errorsTitle: 'Errors habituals en la primera execució',
      errorsIntro:
        'Cada bloc mostra el text que imprimeix envilder. Amb exec, tots acaben amb el codi 125 i la teva ordre no arriba a arrencar.',
      errNoMapTitle: 'No es troba el fitxer de mapatge',
      errNoMapFix:
        "envilder busca l'envilder.json al directori actual. Executa'l des de l'arrel del projecte o passa --map=camí/a/envilder.json.",
      errCredsTitle: "Sense credencials d'AWS",
      errCredsFix:
        'L\'SDK d\'AWS no ha trobat credencials. Executa aws configure, o aws sso login per a un perfil SSO. Per fer servir un perfil amb nom, passa --profile=nom o defineix "profile" a $config.',
      errDeniedTitle: 'Accés denegat per AWS',
      errDeniedFix:
        "Les credencials funcionen, però la identitat no pot llegir aquest paràmetre. Permet ssm:GetParameter sobre l'ARN del paràmetre, i kms:Decrypt si el paràmetre fa servir una clau gestionada pel client.",
      errNotFoundTitle: 'Secret no trobat',
      errNotFoundFix:
        "L'identificador o la regió no són correctes. A AWS, Envilder pren la regió d'AWS_REGION, després d'AWS_DEFAULT_REGION, després del perfil, i com a últim recurs fa servir us-east-1. Compara-ho amb aws ssm get-parameter --name /my-app/dev/db-password amb el mateix perfil. A Azure, revisa el nom del secret al vault.",
      errVaultTitle: 'Azure sense URL del vault',
      errVaultFix:
        'Afegeix "vaultUrl": "https://<nom-del-vault>.vault.azure.net" a $config, o passa --vault-url.',
      errOrderTitle: "Opcions abans d'exec",
      errOrderFix:
        "Les opcions escrites abans d'exec es rebutgen en lloc d'ignorar-se. Mou-les darrere d'exec, com indica el missatge.",
      errEnvfileTitle: '--envfile amb exec',
      errEnvfileFix:
        'exec mai escriu cap fitxer. Treu --envfile, o fes servir pull (envilder --envfile=.env) quan necessitis el fitxer.',
      nextTitle: 'Següents passos',
      starNote: 'Ha funcionat?',
      starLink:
        'Una estrella a GitHub ajuda altres persones a trobar Envilder.',
      nextMap:
        'Referència del fitxer de mapatge: $config, perfils, regles de validació i diversos entorns',
      nextExec: 'envilder exec: codis de sortida, senyals i ús a CI',
      nextPull: 'Mode pull: totes les opcions per generar fitxers .env',
    },
    mapFileReference: {
      prereqTitle: 'Requisits previs',
      prereqDesc:
        "Aquesta pàgina descriu el fitxer de mapatge tal com el llegeixen la CLI d'envilder (0.16) i la GitHub Action. Els SDK de runtime llegeixen el mateix fitxer. Si encara no has resolt cap secret, comença per la guia d'inici.",
      structureTitle: 'Estructura',
      structureDesc:
        "Un fitxer de mapatge és un únic objecte JSON. Les claus que comencen per $ estan reservades; qualsevol altra clau declara una variable d'entorn i el seu valor és l'identificador del secret que l'omple.",
      thKey: 'Clau',
      thMeaning: 'Significat',
      keySchema:
        'URL opcional del JSON Schema. Els editors la fan servir per autocompletar i validar; envilder la ignora.',
      keyConfig:
        'Objecte opcional que selecciona el proveïdor i la seva configuració. Consulta els camps més avall.',
      keyOtherDollar:
        "envilder omet qualsevol altra clau que comenci per $. L'schema la rebutja, així que no la facis servir per a metadades.",
      keyVariable:
        'Nom de variable (clau) i identificador del secret (valor de tipus string). El valor és opac: el seu format depèn del proveïdor.',
      configTitle: 'Camps de $config',
      configDesc:
        "Tots els camps són opcionals. Un fitxer sense $config fa servir AWS SSM amb la cadena de credencials per defecte d'AWS.",
      thField: 'Camp',
      thValues: 'Valors',
      thDefault: 'Per defecte',
      thBehaviour: 'Comportament',
      fieldProvider:
        "Backend de secrets. No distingeix majúscules de minúscules. Qualsevol valor diferent d'aws o azure atura l'execució.",
      valueProfileName: "Nom de perfil de l'AWS CLI",
      defaultProfile: "Cadena per defecte d'AWS",
      fieldProfile:
        "Perfil amb nom de ~/.aws/config o ~/.aws/credentials. Només AWS: amb azure s'ignora i es mostra un avís.",
      fieldVaultUrl:
        'URL del Key Vault, per exemple https://my-vault.vault.azure.net. Obligatòria per a azure. aws la ignora.',
      configSdkNote:
        "Els SDK de runtime llegeixen els mateixos camps, però poden rebutjar combinacions de les quals la CLI només avisa, com profile amb azure. Cada pàgina d'SDK llista els seus propis errors.",
      providersTitle: 'Identificadors de secrets per proveïdor',
      awsTitle: 'AWS SSM Parameter Store',
      awsDesc:
        "El valor és el nom del paràmetre tal com està desat a SSM, normalment un camí jeràrquic. Envilder crida GetParameter amb desxifratge, així que funcionen tant els paràmetres String com els SecureString. La regió surt d'AWS_REGION, després d'AWS_DEFAULT_REGION, després del perfil, amb us-east-1 com a últim recurs.",
      azureTitle: 'Azure Key Vault',
      azureDesc:
        "El valor és el nom del secret. Envilder converteix les barres en guions abans de cridar Key Vault, així que pots compartir el mateix estil de camins amb un fitxer d'AWS:",
      azureRules: [
        'S\'eliminen les barres inicials i la resta de barres passen a ser guions: "/my-app/prod/stripe-api-key" llegeix my-app-prod-stripe-api-key. El CLI, la GitHub Action i tots els SDKs apliquen la mateixa regla.',
        "Tota la resta s'envia tal com està escrit. Un nom que Key Vault rebutgi (per exemple amb _ o .) falla amb l'error del mateix Key Vault.",
        'Al CLI i a la GitHub Action, dos valors diferents que resolen al mateix nom dins un fitxer són un error.',
        'Envilder sempre llegeix la versió més recent del secret.',
      ],
      priorityTitle: 'Precedència entre $config i les opcions',
      priorityDesc:
        'Cada paràmetre es resol per separat, a partir de la primera font que el defineix:',
      priority1:
        'Opcions de la CLI (--provider, --vault-url, --profile) o inputs de la GitHub Action',
      priority2: '$config al fitxer de mapatge',
      priority3:
        "Valors per defecte: provider aws, cadena de credencials per defecte d'AWS",
      priorityExplain:
        "Una opció només substitueix el camp que anomena; la resta de camps de $config continuen aplicant-se. Les mateixes regles valen per a pull, push i exec. Si s'omet --map, envilder fa servir l'envilder.json del directori actual; pull i push també fan servir .env com a valor per defecte de --envfile.",
      priorityGhaNote:
        "La GitHub Action accepta els inputs provider i vault-url, però no té input de perfil: a CI les credencials venen del workflow (per exemple, OIDC), no d'un perfil amb nom.",
      validationTitle: 'Regles de validació',
      validationDesc:
        'envilder comprova el fitxer abans de contactar cap proveïdor, de manera que un fitxer no vàlid mai resol només una part dels seus secrets:',
      validationRules: [
        "El fitxer ha de ser JSON vàlid. No s'hi permeten comentaris ni comes finals.",
        'Els noms de variable han de complir ^[A-Za-z0-9_./-]+$: lletres, dígits, guió baix, punt, guió i barra. Són els noms que un fitxer .env pot desar i tornar a llegir sense canvis. Es rebutgen espais, =, #, lletres accentuades i salts de línia.',
        'Un nom amb / (Database/Password) funciona a tot arreu: els SDKs i exec el passen tal qual, i el SDK de .NET el converteix en una secció de configuració. En escriure un fitxer .env, el CLI el manté i avisa, perquè python-dotenv carrega aquesta línia però dotenv per a Node.js, Docker Compose i bash no; fes servir exec o un nom amb __ (Database__Password) si la teva aplicació llegeix el fitxer amb un d’aquests.',
        'Es rebutja un nom buit.',
        "__proto__ no es pot fer servir com a nom de variable: l'schema el rebutja i envilder mai el resol, perquè els parsers de .env no el poden tornar a llegir.",
        "La regla de noms s'aplica a totes les claus, encara que el valor no sigui un string. Una clau amb un valor que no és string (número, objecte, null) s'omet i no es resol.",
        'Amb exec a Windows es rebutgen dos noms que només es diferencien en majúscules i minúscules, perquè Windows els tracta com una única variable.',
        "L'schema recomana noms POSIX (^[a-zA-Z_][a-zA-Z0-9_]*$). Els noms amb punts i guions s'accepten, però algunes shells i eines no els poden llegir com a variables.",
      ],
      multiEnvTitle: 'Exemple amb diversos entorns',
      multiEnvDesc:
        "Mantén un fitxer per entorn amb les mateixes claus, així el codi de l'aplicació no canvia mai. Només canvien els camins i el perfil:",
      multiEnvRun:
        "Tria el fitxer amb --map. En local, executa l'app amb el fitxer de desenvolupament; per a un artefacte de producció, genera un .env a partir del fitxer de producció:",
      multiEnvGha: "En un workflow, apunta l'action al fitxer d'aquell entorn:",
      multiEnvNaming:
        "SchemaStore reconeix els noms envilder.json i envilder.*.json, així que la majoria d'editors els validen fins i tot sense la línia $schema.",
      errorsTitle: 'Errors habituals',
      thMessage: 'Missatge',
      thFix: 'Solució',
      errInvalidNameFix:
        'Canvia el nom de la clau perquè només faci servir lletres, dígits, guió baix, punt, guió i barra.',
      errInvalidJsonFix:
        'Corregeix la sintaxi JSON: una coma final, un comentari o unes cometes que falten solen ser la causa.',
      errProviderFix:
        'Fes servir aws o azure a $config.provider o a --provider.',
      errVaultMissingFix:
        'Defineix $config.vaultUrl, o passa --vault-url, quan el proveïdor sigui azure.',
      errProfileAzureFix:
        'És un avís, no un error. Treu profile de $config, o no passis --profile, quan facis servir azure.',
      errCaseFix:
        "Canvia el nom d'una de les claus; exec a Windows rebutja noms que només es diferencien en majúscules i minúscules.",
      relatedTitle: 'Guies relacionades',
      relatedStart: "Primers passos: d'un secret a una app en marxa",
      relatedExec: "Referència d'envilder exec",
      relatedAzure: "Configuració d'Azure Key Vault",
    },
    pullReference: {
      tabAws: 'AWS SSM',
      tabAzure: 'Azure Key Vault',
      prereqTitle: 'Requisits previs',
      prereqItems: [
        "La CLI d'envilder.",
        'Un fitxer de mapatge, envilder.json per defecte, que associa cada variable a un identificador de secret.',
        'Accés de lectura a tots els secrets mapats: ssm:GetParameter a AWS (més kms:Decrypt quan un paràmetre fa servir una clau gestionada pel client), o el permís Get de secrets a Azure Key Vault, per exemple amb el rol Key Vault Secrets User.',
        "Credencials que l'SDK del proveïdor pugui trobar: un perfil AWS, una sessió SSO o variables d'entorn, o un inici de sessió d'Azure com az login o una identitat gestionada.",
      ],
      synopsisTitle: 'Sinopsi',
      synopsisDesc:
        'Pull és el mode per defecte: no hi ha cap subcomanda pull. Executa envilder sense opcions per llegir envilder.json i escriure .env al directori actual. Afegir --push, o --key, --value i --secret-path, canvia al mode push, i envilder exec és una subcomanda a part.',
      optionsTitle: 'Opcions',
      thOption: 'Opció',
      thDefault: 'Per defecte',
      thDescription: 'Descripció',
      optMapDefault: 'envilder.json al directori actual',
      optMap:
        "Fitxer de mapatge que es llegeix. L'execució s'atura si el fitxer no existeix o el valor és buit.",
      optEnvfile:
        "Fitxer que s'escriu. Es crea si no existeix i s'actualitza al seu lloc si existeix. El seu directori ha d'existir.",
      optProviderDefault: '$config.provider i, si no, aws',
      optProvider:
        "aws o azure, en majúscules o minúscules. Qualsevol altre valor atura l'execució abans de llegir cap secret.",
      optVault:
        'URL de Key Vault, per exemple https://my-vault.vault.azure.net. Obligatòria amb azure.',
      optProfileDefault:
        "$config.profile i, si no, la cadena de credencials per defecte d'AWS",
      optProfile:
        "Perfil d'AWS amb nom. Amb azure s'ignora i es mostra un avís.",
      optionsNote:
        "Una opció que rep una ruta o un nom no accepta mai un valor que comenci per -. A envilder --map --envfile=.env, --map no té valor, així que l'execució s'atura amb error: option '--map <path>' argument missing en lloc de llegir --envfile=.env com a ruta. envilder --help llista totes les opcions.",
      configTitle: 'Com es combinen $config i les opcions',
      configDesc:
        "Cada paràmetre surt de la primera font que el defineix: l'opció, després $config al fitxer de mapatge i després el valor per defecte. Una opció substitueix només el camp que anomena, així que la resta de camps de $config continuen aplicant-se. Pren aquest fitxer de producció:",
      configRun:
        'La primera comanda fa servir la configuració del fitxer. La segona en substitueix un camp i manté la resta:',
      configAwsNote:
        'La segona comanda llegeix els mateixos paràmetres amb el perfil ci-readonly. El proveïdor continua sortint de $config.',
      configAzureNote:
        "La segona comanda llegeix els mateixos noms de secret d'un altre vault. El proveïdor continua sortint de $config.",
      configLink:
        'Regles de precedència completes a la referència del fitxer de mapatge',
      exampleTitle: 'Exemple: actualitzar un .env existent',
      exampleDesc:
        'El fitxer de mapatge declara quatre variables. Al vault, SENTRY_DSN no existeix i FEATURE_FLAG és buit. El projecte ja té un fitxer .env:',
      exampleRun:
        "Executa envilder des de l'arrel del projecte. Sortida esperada amb AWS:",
      exampleOutputNote:
        "Amb Azure no es mostra la línia d'identitat d'AWS; la resta és igual. Els valors van emmascarats: un de més de 10 caràcters mostra els 3 últims, un de més curt s'amaga sencer, i les rutes mostren els 3 últims caràcters. Les línies omeses són avisos a stderr; la resta va a stdout.",
      exampleResult: 'El fitxer .env després:',
      envTitle: "Com s'actualitza un .env existent",
      envRules: [
        'Una variable mapada que ja és al fitxer es substitueix al seu lloc: la mateixa línia, el mateix comentari en línia i les mateixes cometes quan encara representen el valor nou.',
        'Una línia que ja té el valor correcte no es reescriu, així que una execució sense res de nou deixa el fitxer idèntic byte a byte.',
        "Es conserven les línies que el fitxer de mapatge no declara (LOG_LEVEL a l'exemple), els comentaris, les línies en blanc, l'ordre i els salts de línia.",
        "Les variables que encara no són al fitxer s'afegeixen al final. Un fitxer nou acaba amb un salt de línia.",
        "Un secret omès conserva el valor que el fitxer ja tenia (SENTRY_DSN a l'exemple). Envilder no elimina mai cap línia.",
        "Abans d'escriure, Envilder torna a llegir el resultat com ho fa dotenv. Si es perdés o canviés algun valor, no escriu res i s'atura amb un error que anomena les variables, mai els valors.",
      ],
      envNote:
        "Les cometes, els valors multilínia i l'únic valor que un fitxer .env no pot contenir es descriuen a",
      envNoteLink: 'què pot contenir un secret',
      envWarn:
        "El fitxer .env conté els valors reals dels secrets. Afegeix-lo a .gitignore i esborra'l quan ja no el necessitis, o fes servir envilder exec per evitar el fitxer.",
      missingTitle: 'Secrets que falten, buits o que fallen',
      missingDesc:
        "Un secret que no existeix (ParameterNotFound a AWS SSM, 404 a Key Vault) o que té el valor buit s'omet amb un avís. Els altres secrets s'escriuen igualment, el resum compta només els resolts (2/4 a l'exemple) i el codi de sortida és 0.",
      failDesc:
        "Qualsevol altra fallada, com un accés denegat, credencials que falten o un error de xarxa, atura l'execució. Envilder llista cada variable afectada amb la ruta emmascarada i el motiu, no toca el fitxer .env i surt amb 1:",
      ssoDesc:
        "Quan una sessió SSO d'AWS ha caducat i stdin i stdout són un terminal, Envilder pregunta Run 'aws sso login --profile dev' now? [y/N]. Si acceptes i l'inici de sessió funciona, ho torna a provar una vegada. A la CI, o si ho rebutges, mostra la comanda que cal executar i surt amb 1. Si un secret que falta també ha d'aturar l'execució, fes servir envilder exec: mai inicia una comanda amb un conjunt de secrets incomplet.",
      errorsTitle: 'Errors habituals',
      thMessage: 'Missatge',
      thFix: 'Solució',
      errNoMapFix:
        'Executa envilder des del directori que conté envilder.json, o passa --map=ruta/al/fitxer.json.',
      errReadMapFix:
        'El fitxer indicat amb --map no existeix o no es pot llegir. Les rutes relatives parteixen del directori actual.',
      errJsonFix:
        "Corregeix la sintaxi JSON del fitxer de mapatge. Una coma final o un comentari n'és la causa habitual.",
      errCredsFix:
        "L'SDK d'AWS no ha trobat credencials. Executa aws configure o aws sso login, o passa --profile amb un perfil configurat.",
      errDeniedFix:
        'Les credencials funcionen però no poden llegir aquest paràmetre. Permet ssm:GetParameter sobre el seu ARN, més kms:Decrypt per a una clau gestionada pel client.',
      errVaultFix:
        'Afegeix "vaultUrl": "https://<nom-del-vault>.vault.azure.net" a $config, o passa --vault-url.',
      errSsoFix:
        "Executa aws sso login --profile dev i torna a executar envilder. En un terminal, Envilder s'ofereix a fer l'inici de sessió per tu.",
      errRepresentFix:
        "El valor no es pot escriure en un fitxer .env sense canviar-lo, i no s'ha escrit res. Llegeix aquest secret amb envilder exec o un SDK, o desa'l codificat (per exemple en base64).",
      relatedTitle: 'Pàgines relacionades',
      relatedMap:
        'Referència del fitxer de mapatge: camps de $config, regles de validació i precedència de les opcions',
      relatedExec:
        'envilder exec: executa una comanda amb els mateixos secrets i sense fitxer .env',
      relatedPush: 'Mode push: puja un fitxer .env o un sol secret',
      relatedGuide:
        "Guia: carrega paràmetres d'AWS SSM en un fitxer .env, pas a pas",
    },
    guideSsmToEnv: {
      prereqTitle: 'Requisits previs',
      prereqItems: [
        'Node.js 22.12 o superior. Executa la CLI amb npx envilder o instal·la-la amb npm install -g envilder.',
        "Credencials d'AWS que l'SDK pugui trobar: un perfil amb nom, variables d'entorn o una sessió SSO iniciada amb aws sso login --profile <nom>.",
        'Accés de lectura a cada paràmetre que mapis. La CLI crida GetParameter una vegada per variable, amb el desxifrat activat.',
      ],
      prereqPolicyDesc:
        'La política IAM mínima permet ssm:GetParameter sobre els ARN dels paràmetres del teu fitxer de mapa. Un comodí sobre el prefix de la ruta cobreix una aplicació i un entorn:',
      prereqPolicyNote:
        "La segona sentència només cal per als paràmetres xifrats amb una clau KMS gestionada pel client; substitueix <key-id> per l'ID d'aquesta clau.",
      prereqPushNote:
        "Les ordres push de l'exemple de sota necessiten un permís més, ssm:PutParameter, sobre els mateixos ARN. El push fa servir la clau KMS predeterminada del compte, així que no cal cap sentència kms:Encrypt. Concedeix-lo només a qui crea paràmetres: per fer pull n'hi ha prou amb la política de lectura de dalt.",
      regionTitle: "Quina regió s'utilitza",
      regionDesc:
        'Envilder tria la regió en aquest ordre i la mostra a la primera línia de cada execució (region=eu-west-1 a la sortida de sota):',
      regionItems: [
        "La variable d'entorn AWS_REGION.",
        "La variable d'entorn AWS_DEFAULT_REGION.",
        "La regió que l'SDK d'AWS troba per al perfil seleccionat (--profile, després $config.profile i després el predeterminat), per exemple region a ~/.aws/config.",
        'us-east-1, si no hi ha cap de les anteriors.',
      ],
      regionNote:
        "Els paràmetres guardats en una altra regió es publiquen com a no trobats, així que mira primer aquesta línia quan s'ometi un paràmetre que saps que existeix.",
      exampleTitle: 'Exemple: de paràmetres SSM a un fitxer .env',
      exampleParamsDesc:
        'Partim de zero i creem tres paràmetres sota /my-app/dev/, cadascun llegit en una variable:',
      thParameter: 'Paràmetre SSM',
      thVariable: 'Variable al .env',
      exampleMapDesc:
        "Fes push de cada valor una sola vegada. Un push d'un sol secret desa el valor com a paràmetre SecureString i, en el mateix pas, crea envilder.json o hi afegeix l'entrada (CLI 0.16 o superior). La primera ordre crea el fitxer:",
      pushOutputDesc:
        "Línies de resultat de cada ordre (s'ometen la capçalera i la línia d'identitat). Els valors i les rutes estan emmascarats:",
      pushResultDesc:
        'envilder.json ja mapeja les tres variables. Només conté noms i rutes, mai valors:',
      pushWarn:
        "El push sempre escriu el valor (PutParameter amb sobreescriptura), així que un paràmetre existent en rep una versió nova. --value es queda a l'historial del shell: fes-lo servir per a valors de prova. Per a secrets reals, no el posis i Envilder et demana el valor sense mostrar-lo (CLI 0.23 o posterior), o fes-ne push des d'un .env amb envilder --push.",
      pushNote:
        'Si els paràmetres ja existeixen, no els tornis a pujar: escriu envilder.json a mà amb la mateixa forma, un nom de variable per cada nom de paràmetre. Si una variable ja apunta a una altra ruta, el push surt amb 1 i no puja res; --no-map-update ometeix el fitxer de mapa.',
      pushLink:
        'Referència del mode push: totes les opcions i les regles del fitxer de mapa',
      exampleRunDesc:
        'Executa envilder sense opcions. Pull és el mode per defecte: llegeix envilder.json i escriu .env al directori actual.',
      exampleOutputDesc:
        "Els valors s'emmascaren: d'un valor de més de 10 caràcters només es mostren els tres últims, i les rutes s'emmascaren igual.",
      exampleResultDesc:
        "El .env resultant. Envilder cita DATABASE_URL perquè conté un espai i un #, i rellegeix el resultat com ho fa dotenv abans d'escriure:",
      exampleRerunDesc:
        "Si l'executes de nou no canvia res: una línia que ja té el valor correcte no es reescriu, i les línies que el fitxer de mapa no declara es conserven.",
      exampleGitignore:
        'El fitxer .env conté els valors reals. Afegeix .env i .env.prod (que fem servir més avall) a .gitignore: el patró .env no coincideix amb .env.prod. envilder.json només conté noms i rutes, així que es pot commitejar sense problema.',
      envsTitle: 'Diversos entorns',
      envsDesc:
        "Tingues un fitxer de mapa per entorn i tria'l amb --map. Els noms dels fitxers són teus. Aquest envilder.prod.json mapeja les mateixes variables als paràmetres de /my-app/prod/:",
      envsRunDesc:
        "Passa --envfile pel fitxer que s'ha d'escriure i --profile pel perfil d'AWS que pot llegir aquests paràmetres:",
      envsNote:
        '--profile substitueix $config.profile del fitxer de mapa, i AWS_REGION continua guanyant a la regió del perfil.',
      execTitle: 'O prescindeix del fitxer amb envilder exec',
      execDesc:
        'Si només necessites els valors per arrencar un procés, envilder exec resol el mateix fitxer de mapa i arrenca la teva ordre amb els paràmetres afegits al seu entorn, sense escriure res al disc:',
      execOutputDesc:
        "El resum va a stderr, així que no es barreja amb la sortida de la teva ordre. L'ordre llegeix els valors com a variables d'entorn normals.",
      whenTitle: 'Quin triar',
      whenItems: [
        "Fes servir envilder exec quan arrenques tu el procés: scripts d'npm, tests, migracions. No queda cap fitxer amb secrets al disc, i un paràmetre inexistent o il·legible atura l'ordre abans d'arrencar (codi de sortida 125).",
        "Fes servir un fitxer .env quan una eina llegeix el fitxer per ruta o no pots embolcallar-ne l'ordre d'arrencada: env_file de Docker Compose, una configuració d'execució de l'IDE, un framework que carrega .env per si sol. En aquest mode un paràmetre inexistent només és un avís, així que mira el resum (2/3 en lloc de 3/3).",
      ],
      handTitle: 'Comparat amb un script',
      handDesc:
        "L'alternativa habitual és un script de shell al voltant de get-parameters-by-path. Per a una exportació ràpida funciona:",
      handIntro: 'On es queda curt quan el fitxer el comparteix un equip:',
      handPoints: [
        "És fàcil oblidar --with-decryption. Sense aquesta opció un SecureString torna xifrat i l'script n'escriu el text xifrat.",
        "L'API retorna com a màxim 10 paràmetres per pàgina. La AWS CLI segueix les pàgines per tu, però un script basat en un SDK o en una crida HTTP directa ha de seguir NextToken pel seu compte.",
        "Els valors s'escriuen sense cometes: dotenv rellegeix DATABASE_URL=postgres://app:p@ss w0rd#1@db.internal:5432/app com postgres://app:p@ss w0rd, perquè el # comença un comentari.",
        "> .env substitueix tot el fitxer, així que una línia com LOG_LEVEL=debug es perd, i els noms de les variables surten de l'últim segment de la ruta, de manera que reanomenar un paràmetre reanomena la variable sense avisar.",
        "Res a Git diu quins paràmetres necessita l'aplicació. Amb envilder.json el contracte es revisa en una pull request, i una variable sense paràmetre surt com a avís.",
      ],
      handFair:
        "L'script no necessita Node.js, fa una crida per pàgina de resultats en lloc d'una per variable, i exporta tot el que hi ha sota una ruta sense mapa. Envilder només llegeix els noms del fitxer de mapa, amb una crida GetParameter cadascun, així que necessita ssm:GetParameter, no ssm:GetParametersByPath.",
      errorsTitle: 'Errors habituals',
      thMessage: 'Missatge',
      thFix: 'Solució',
      errCredsFix:
        "L'SDK d'AWS no ha trobat cap credencial. Executa aws sso login --profile <nom>, exporta credencials o passa --profile per a un perfil amb nom. Codi de sortida 1, cap .env escrit.",
      errDeniedFix:
        'Les credencials funcionen però no poden llegir aquest paràmetre. Permet ssm:GetParameter sobre el seu ARN, i kms:Decrypt per a una clau gestionada pel client. El fitxer .env no es toca.',
      errNotFoundFix:
        "El paràmetre no existeix a la regió de la primera línia de la sortida. Comprova la ruta i la regió. El codi de sortida continua sent 0, així que mira l'1/2 del resum.",
      errNameFix:
        "Reanomena la clau a envilder.json. L'execució s'atura abans de llegir cap paràmetre.",
      errNoMapFix:
        'Executa envilder des del directori que conté envilder.json, o passa --map=ruta/al/fitxer.json.',
      errorsMore:
        'Tots els missatges del mode pull són a la referència del mode pull.',
      ciTitle: 'A GitHub Actions',
      ciDesc:
        "A la CI, inicia la sessió del job a AWS amb OIDC i fes servir l'Action d'Envilder. Configura Node.js ella mateixa i, amb env-file, escriu el fitxer. Sense env-file exporta els valors als passos següents del job.",
      ciNote:
        "El fitxer va al directori temporal del runner, fora de l'espai de treball, perquè els passos posteriors de build, cache o artifacts no el recullin. Per evitar el fitxer, fes servir l'input command de l'Action o envilder exec.",
      relatedTitle: 'Pàgines relacionades',
      relatedPull: 'Referència del mode pull',
      relatedExec: "Referència d'envilder exec",
      relatedMap: 'Referència del fitxer de mapa',
      relatedAws: 'Configuració del proveïdor AWS SSM',
      relatedGha: 'Guia de la GitHub Action',
    },
    guideAzureKeyVaultToEnv: {
      whyTitle: 'Per què llegir Key Vault directament',
      whyItems: [
        'Els secrets es queden al teu Key Vault. No hi ha un segon magatzem per mantenir sincronitzat ni cap servei addicional que guardi els teus valors.',
        "Azure RBAC i els registres de diagnòstic de Key Vault continuen funcionant com ara: Envilder inicia sessió com a desenvolupador, així que l'accés es concedeix per persona.",
        "Ningú enganxa un fitxer .env en un xat o en un correu. Una persona nova a l'equip rep un rol al vault i executa una sola ordre.",
        'envilder.json només conté noms de variable i noms de secret, així que es pot versionar sense risc i el contracte es revisa en una pull request.',
      ],
      prereqTitle: 'Requisits previs',
      prereqItems: [
        'Node.js 22.12 o superior. Executa la CLI amb npx envilder o instal·la-la amb npm install -g envilder.',
        'Un Key Vault existent i la seva URL, amb la forma https://<nom-del-vault>.vault.azure.net.',
        "L'Azure CLI amb la sessió iniciada amb az login. Envilder s'autentica amb DefaultAzureCredential de l'SDK d'Azure, que prova diverses fonts per ordre (variables d'entorn, workload identity, managed identity, l'Azure CLI, Azure PowerShell i l'Azure Developer CLI). En una màquina de desenvolupament, la sessió iniciada de l'Azure CLI és l'habitual.",
        "Un rol al vault que et permeti llegir secrets i, si també fas push, un que et permeti escriure'ls.",
      ],
      rolesDesc:
        'Pull i exec només llegeixen secrets. Push els escriu. Això és el mínim que necessites per a cada operació:',
      thOperation: 'Operació',
      thRbacRole: "Rol d'Azure RBAC",
      thAccessPolicy: "Permís de política d'accés",
      rolePull: 'Pull i exec',
      rolePush: 'Push',
      roleCommandDesc:
        "Amb Azure RBAC, assigna el rol sobre el vault. Dona el rol de lectura a tothom qui executa l'aplicació i el d'escriptura només a qui crea secrets:",
      roleReadComment: 'Pull i exec: llegir secrets',
      roleWriteComment: 'Push: escriure secrets',
      roleNote:
        "Quin dels dos models fa servir el teu vault i les ordres de la política d'accés s'expliquen a la pàgina del proveïdor Azure Key Vault. Una assignació de rol pot trigar uns minuts a aplicar-se.",
      namingTitle: 'Com una entrada del fitxer de mapa esdevé un nom de secret',
      namingDesc:
        'Envilder aplica una sola regla a cada referència del fitxer de mapa: se suprimeix la barra inicial i cada una de les altres / passa a ser un guionet. No es canvia res més:',
      thReference: 'Referència a envilder.json',
      thSecretName: 'Secret llegit del vault',
      namingNote:
        "Key Vault només accepta lletres, dígits i guionets en el nom d'un secret, i compara els noms sense distingir majúscules. Una referència que Key Vault rebutja, per exemple una amb _ o ., falla amb l'error del mateix Key Vault. Dues referències que resolen al mateix nom en una execució s'aturen amb un error de col·lisió. El nom de variable de l'esquerra de l'entrada és lliure: DB_PASSWORD és correcte tot i que el secret no pot contenir un guió baix.",
      exampleTitle: 'Exemple: de secrets de Key Vault a un fitxer .env',
      exampleDesc:
        "Partim d'una carpeta sense envilder.json i d'un vault buit, i creem tres secrets. Cadascun es llegeix en una variable. Si el projecte ja té un envilder.json per a un altre magatzem, passa --map amb un fitxer separat a cada ordre de push, pull i exec:",
      thVaultSecret: 'Secret a Key Vault',
      thVariable: 'Variable al .env',
      pushDesc:
        "Fes push de cada valor una sola vegada. Un push d'un sol secret escriu el valor al vault i, en el mateix pas, crea envilder.json o hi afegeix l'entrada (CLI 0.16 o superior). Cada push indica el proveïdor i el vault, així que el secret va a Key Vault digui el que digui el fitxer de mapatge. El primer crea envilder.json amb aquests valors a $config, així que pull i exec no necessiten cap opció:",
      pushOutputDesc:
        "Línies de resultat de cada ordre (s'ometen les línies de capçalera). Els valors i les rutes estan emmascarats:",
      pushResultDesc:
        'envilder.json ja mapeja les tres variables. Només conté noms i referències de secret, mai valors:',
      pushWarn:
        "El push sempre escriu el valor: un secret existent en rep una versió nova. --value es queda a l'historial del shell, així que fes-lo servir per a valors de prova. Per a secrets reals, no el posis i Envilder et demana el valor sense mostrar-lo (CLI 0.23 o posterior), o posa'ls en un fitxer .env i executa envilder --push.",
      pushNote:
        'Si els secrets ja existeixen al vault, no els tornis a pujar: escriu envilder.json a mà amb la mateixa forma, un nom de variable per cada secret. Si una variable ja apunta a una altra referència, el push surt amb 1 i no puja res.',
      pushLink:
        'Referència del mode push: totes les opcions i les regles del fitxer de mapa',
      pullDesc:
        'Executa envilder sense opcions. El pull és el mode per defecte: llegeix envilder.json i escriu .env al directori actual. La URL del vault ve de $config, així que no cal cap opció:',
      pullOutputDesc:
        "Azure no mostra cap línia d'identitat. Els valors estan emmascarats: d'un valor de més de 10 caràcters només es veuen els tres últims.",
      pullResultDesc:
        "El .env resultant. Envilder posa DATABASE_URL entre cometes perquè conté un espai i un #, i llegeix el resultat com ho fa dotenv abans d'escriure:",
      pullGitignore:
        'El fitxer .env conté els valors reals. Afegeix-lo a .gitignore. envilder.json només conté noms, així que es pot versionar. Si tornes a executar envilder i els valors no han canviat, no canvia res.',
      execTitle: 'O prescindeix del fitxer amb envilder exec',
      execDesc:
        'Si només necessites els valors per iniciar un procés, envilder exec resol el mateix fitxer de mapa i inicia la teva ordre amb els secrets afegits al seu entorn, sense escriure res al disc:',
      execOutputDesc:
        "El resum va a stderr, així que mai es barreja amb la sortida de la teva ordre, que llegeix els valors com a variables d'entorn normals.",
      whenTitle: 'Quin fer servir',
      whenItems: [
        "Fes servir envilder exec quan inicies tu el procés: scripts npm, tests, migracions. No escriu cap fitxer; si ja havies fet pull d'un .env, esborra'l quan canviïs. Un secret que falta o no es pot llegir atura l'ordre abans que comenci (codi de sortida 125).",
        "Fes servir un fitxer .env quan una eina llegeix el fitxer per ruta o no pots embolcallar-ne l'ordre d'inici: env_file de Docker Compose, una configuració d'execució de l'IDE, un framework que carrega .env ell mateix. Un secret que falta només és un avís en aquest mode, així que mira el resum (2/3 en comptes de 3/3).",
      ],
      errorsTitle: 'Errors habituals',
      thMessage: 'Missatge',
      thFix: 'Solució',
      errVaultFix:
        'Afegeix "vaultUrl": "https://<nom-del-vault>.vault.azure.net" a $config d\'envilder.json, o passa --vault-url. Amb --no-map-update al push, passa també --provider=azure.',
      errCollisionFix:
        'Dues referències del fitxer de mapa resolen al mateix secret de Key Vault. Fes servir una referència per secret.',
      errNotFoundFix:
        "El secret no existeix en aquell vault. Revisa el nom amb la regla de dalt. El pull l'omet i surt igualment amb 0, així que mira el 2/3 del resum; exec s'atura amb 125.",
      errNoMapFix:
        'Executa envilder des del directori que conté envilder.json, o passa --map=ruta/al/fitxer.json.',
      errorsOther:
        "Qualsevol altre error, com unes credencials d'Azure que falten o un accés denegat al vault, atura l'execució. El pull llista cada variable afectada amb la seva referència emmascarada i el motiu, deixa intacte el fitxer .env i surt amb 1. Exec surt amb 125 sense iniciar la teva ordre. Torna a executar az login o revisa el teu rol al vault.",
      errorsMore:
        'Tots els missatges del mode pull són a la referència del mode pull.',
      saasTitle: 'Quan un gestor de secrets SaaS encaixa millor',
      saasDesc:
        "Aquesta guia encaixa amb un equip que ja guarda els secrets a Azure Key Vault i els vol en desenvolupament local sense afegir cap producte. La CLI d'Envilder llegeix i escriu Key Vault i AWS SSM, res més, i no té panell ni rotació pròpia. Un gestor allotjat com Doppler o Infisical pot anar millor quan:",
      saasItems: [
        'Els teus secrets encara no són a Key Vault i vols un sol lloc per gestionar-los, amb una interfície web per a qui no fa servir el terminal.',
        'Necessites fluxos al voltant dels secrets mateixos, com aprovacions, sincronització per entorn amb moltes plataformes o rotació, i prefereixes un producte que els ofereixi.',
        "No vols gestionar el control d'accés d'Azure per a cada desenvolupador que necessita un .env local.",
      ],
      saasFair:
        'Aquests productes són bones eines per a aquestes tasques. Si Key Vault ja és la teva font de veritat, Envilder la manté així.',
      relatedTitle: 'Pàgines relacionades',
      relatedAzure:
        "Configuració del proveïdor Azure Key Vault: models d'accés i rols",
      relatedPull: 'Referència del mode pull',
      relatedPush: 'Referència del mode push',
      relatedExec: "Referència d'envilder exec",
      relatedMap: 'Referència del fitxer de mapa',
    },
    alternatives: {
      whatTitle: 'Què és Envilder i què no és',
      whatItems: [
        "Un fitxer de mapatge, envilder.json, que llista cada variable i el paràmetre d'AWS SSM o el secret d'Azure Key Vault del qual surt. Es versiona a Git sense cap valor.",
        'Una CLI, una GitHub Action i uns SDK per a .NET, Python i Node.js que llegeixen aquests valors de la teva caixa forta i els passen a la teva comanda, al teu job o al teu procés.',
        'No és una caixa forta. Els valors es queden a AWS SSM Parameter Store o a Azure Key Vault, i AWS o Azure continuen decidint qui els pot llegir.',
        'No és un servei allotjat, un tauler, un motor de rotació ni un operador de Kubernetes.',
      ],
      tableTitle: "D'un cop d'ull",
      tableDesc:
        'On guarda cada eina els valors dels secrets, i com es relaciona amb AWS SSM Parameter Store i Azure Key Vault.',
      thTool: 'Eina',
      thKind: 'Què és',
      thValues: 'On viuen els valors',
      thSsm: 'AWS SSM Parameter Store',
      thKeyVault: 'Azure Key Vault',
      rows: [
        {
          tool: 'Envilder',
          kind: 'Capa de mapatge i resolució: CLI, GitHub Action i SDK',
          values: 'Al teu AWS SSM o Azure Key Vault',
          ssm: 'Llegeix i escriu directament',
          keyVault: 'Llegeix i escriu directament',
        },
        {
          tool: 'Doppler',
          kind: 'Gestor de secrets allotjat, amb tauler i CLI',
          values: 'A Doppler',
          ssm: 'Destinació de sincronització: Doppler hi escriu una còpia',
          keyVault: 'Destinació de sincronització: Doppler hi escriu una còpia',
        },
        {
          tool: 'Infisical',
          kind: 'Plataforma de codi obert, a Infisical Cloud o autoallotjada',
          values: 'A Infisical',
          ssm: 'Destinació de sincronització: Infisical hi escriu una còpia',
          keyVault:
            'Destinació de sincronització: Infisical hi escriu una còpia',
        },
        {
          tool: 'chamber',
          kind: 'CLI per a AWS',
          values: 'A AWS SSM Parameter Store per defecte',
          ssm: 'Llegeix i escriu directament (backend per defecte)',
          keyVault: 'No apareix com a backend',
        },
        {
          tool: 'SOPS',
          kind: 'Editor de fitxers xifrats',
          values: 'Als fitxers xifrats',
          ssm: 'No aplica',
          keyVault: 'Un dels backends de xifratge compatibles',
        },
        {
          tool: 'dotenvx',
          kind: 'Xifra fitxers .env',
          values: 'Al fitxer .env xifrat, amb la clau a part',
          ssm: 'No aplica',
          keyVault: 'No aplica',
        },
        {
          tool: 'varlock',
          kind: 'Comprova un esquema de les variables i carrega els valors amb connectors',
          values: "A l'origen que triïs, com 1Password, AWS o Azure",
          ssm: "El llegeix amb el connector d'AWS",
          keyVault: "El llegeix amb el connector d'Azure",
        },
        {
          tool: '1Password CLI',
          kind: 'Gestor de contrasenyes amb una CLI',
          values: 'A 1Password',
          ssm: 'No aplicable',
          keyVault: 'No aplicable',
        },
      ],
      tableNote:
        "Una destinació de sincronització és un magatzem que rep una còpia de valors guardats a l'eina. No aplica vol dir que l'eina no treballa amb aquest tipus de magatzem.",
      toolsTitle: 'Quan triar una altra eina',
      tools: [
        {
          title: 'Doppler',
          desc: "Doppler és un gestor de secrets allotjat. Els secrets viuen a projectes i configuracions de Doppler, i la seva CLI els injecta amb doppler run. Les seves integracions els poden sincronitzar a AWS Parameter Store i Azure Key Vault, de manera que aquests magatzems en reben una còpia mentre Doppler continua sent el lloc on s'editen. Envilder no té magatzem propi: llegeix directament el d'AWS o Azure.",
          chooseTitle: "Tria Doppler en comptes d'Envilder quan:",
          choose: [
            'Vols un tauler web on la gent gestioni els secrets per projecte i entorn.',
            "Necessites rotació de secrets. Doppler documenta secrets rotats per a serveis com usuaris IAM d'AWS i bases de dades.",
            "Vols peticions de canvi, registres d'activitat, inici de sessió únic SAML o aprovisionament SCIM dins del producte.",
            'Vols un sol lloc que alimenti moltes plataformes, no només AWS i Azure.',
          ],
        },
        {
          title: 'Infisical',
          desc: "Infisical es descriu com una plataforma de codi obert d'infraestructura de seguretat. El seu repositori té llicència MIT excepte els directoris ee, que contenen funcions que requereixen una llicència d'Infisical. Guarda ell mateix els secrets, a Infisical Cloud o autoallotjat, i les seves Secret Syncs els envien a destinacions com AWS Parameter Store i Azure Key Vault.",
          chooseTitle: "Tria Infisical en comptes d'Envilder quan:",
          choose: [
            'Vols una caixa forta de codi obert amb tauler que puguis allotjar tu mateix.',
            "Necessites rotació de secrets, secrets dinàmics, versions de secrets amb recuperació en un punt del temps o fluxos d'aprovació.",
            'Vols un operador de Kubernetes, o un agent que injecti secrets sense canviar el codi.',
            'Vols escaneig de secrets, certificats o accés privilegiat a la mateixa plataforma.',
          ],
        },
        {
          title: 'chamber',
          desc: "chamber, de Segment, és una CLI que guarda secrets a AWS SSM Parameter Store, amb AWS Secrets Manager i S3 com a altres backends (el seu README marca S3 com a experimental). chamber exec carrega tots els secrets d'un o més serveis a l'entorn d'una comanda. És l'eina més propera a Envilder per a AWS: cap magatzem addicional. Només funciona amb AWS i tria els secrets per nom de servei, mentre que Envilder llista cada variable i la seva ruta en un fitxer de mapatge revisable i també admet Azure Key Vault.",
          chooseTitle: "Tria chamber en comptes d'Envilder quan:",
          choose: [
            "Només uses AWS i vols carregar tots els secrets d'un servei sense llistar-los un per un.",
            'Vols AWS Secrets Manager com a backend. Envilder no el suporta.',
            'Vols les seves ordres list, history, tag i find per inspeccionar el magatzem des del terminal.',
          ],
        },
        {
          title: 'SOPS',
          desc: "SOPS és un editor de fitxers xifrats en formats YAML, JSON, ENV, INI i binari. Xifra amb AWS KMS, GCP KMS, Azure Key Vault, HuaweiCloud KMS, age o PGP, i és un projecte sandbox de la CNCF amb llicència Mozilla Public License 2.0. Els valors viuen al mateix fitxer xifrat, així que no hi ha cap magatzem de secrets a part d'on llegir. Amb Envilder el repositori guarda noms i rutes, mai valors, ni tan sols xifrats.",
          chooseTitle: "Tria SOPS en comptes d'Envilder quan:",
          choose: [
            'Vols secrets versionats a Git en forma xifrada, junt amb el codi.',
            'Necessites xifrar fitxers de configuració sencers en formats com YAML o JSON, no només variables.',
            'Ja treballes amb claus age o PGP, o amb un servei de claus com AWS KMS o Azure Key Vault, i no vols cap magatzem de secrets.',
          ],
        },
        {
          title: 'dotenvx',
          desc: "dotenvx xifra els valors dels fitxers .env perquè el fitxer xifrat es pugui versionar a Git. Una clau privada, guardada a .env.keys o a la variable d'entorn DOTENV_PRIVATE_KEY, els desxifra quan dotenvx run arrenca la teva comanda. El seu README no llista AWS SSM ni Azure Key Vault com a fonts.",
          chooseTitle: "Tria dotenvx en comptes d'Envilder quan:",
          choose: [
            "Vols que els secrets viatgin amb el codi a Git i els desbloquegi una sola clau privada en temps d'execució.",
            "No tens, o no vols fer servir, un compte d'AWS o Azure per als secrets.",
            'Vols mantenir un flux de treball amb .env que funcioni amb qualsevol llenguatge.',
          ],
        },
        {
          title: 'varlock',
          desc: "varlock descriu les variables en un fitxer .env.schema, amb tipus, validació i quines són sensibles. varlock run engega l'ordre amb els valors, que els connectors poden llegir d'1Password, Infisical, AWS Secrets Manager, AWS SSM Parameter Store, Azure Key Vault, Google Cloud, HashiCorp Vault i altres. Coincideix amb Envilder a llegir d'AWS i Azure. Envilder guarda la llista en JSON, també escriu secrets al magatzem i té SDKs per a .NET i Python.",
          chooseTitle: "Tria varlock en comptes d'Envilder quan:",
          choose: [
            "Vols comprovar el tipus i el format de cada variable abans d'engegar l'app.",
            'Els valors són en un origen que Envilder no llegeix, com AWS Secrets Manager, Google Cloud o HashiCorp Vault.',
            'Vols que busqui valors filtrats als fitxers o que els amagui als registres.',
          ],
        },
        {
          title: '1Password CLI',
          desc: "La CLI d'1Password llegeix secrets del teu compte d'1Password. op run engega una ordre amb els valors als quals apunta un fitxer d'entorn, i els comptes de servei cobreixen la CI. Els valors són a 1Password, així que no cal AWS ni Azure.",
          chooseTitle: "Tria 1Password en comptes d'Envilder quan:",
          choose: [
            "L'equip ja fa servir 1Password i no té compte d'AWS ni d'Azure.",
            'Vols que les persones gestionin els secrets de les aplicacions a la mateixa app que les seves contrasenyes.',
          ],
        },
      ],
      notTitle: 'Quan no triar Envilder',
      notDesc:
        "Envilder encaixa quan AWS SSM Parameter Store o Azure Key Vault ja guarden els teus secrets i vols un únic mapa revisable per damunt. No és l'eina adequada quan:",
      notItems: [
        "Necessites un tauler on la gent que no fa servir un terminal gestioni els secrets. Envilder no té interfície: els valors es canvien a la consola d'AWS o Azure, o amb envilder --push.",
        'Necessites rotació de secrets o secrets dinàmics. Envilder llegeix i escriu valors; no els rota.',
        "Necessites una caixa forta allotjada, o no tens compte d'AWS ni d'Azure. Envilder només llegeix caixes fortes que ja tens.",
        'Vols secrets versionats a Git en forma xifrada. Envilder només versiona noms i rutes, així que SOPS o dotenvx hi encaixen millor.',
        'Necessites un controlador que sincronitzi secrets a objectes Secret natius de Kubernetes. Envilder resol els valors en un job o un procés i no inclou cap operador.',
        "Necessites un backend diferent d'AWS SSM Parameter Store o Azure Key Vault. AWS Secrets Manager i Google Cloud Secret Manager no estan disponibles.",
        "Necessites fluxos d'aprovació, historial de canvis o registres d'auditoria dins de l'eina. Envilder no n'afegeix cap: fes servir el que ofereixen AWS o Azure.",
      ],
      modesTitle: "Tria el mode: on s'han de resoldre els secrets?",
      modesDesc:
        "El mateix envilder.json funciona en tots els modes, així que l'elecció depèn d'on calen els valors, no del fitxer de mapatge.",
      thScenario: 'Escenari',
      thUse: 'Usa',
      thWhy: 'Per què',
      modeRows: [
        {
          scenario: 'Desenvolupament local',
          use: 'envilder exec',
          why: "Arrenca la teva comanda amb els valors a l'entorn i no escriu cap fitxer .env. Baixa els valors a un fitxer .env només quan una eina el necessiti.",
        },
        {
          scenario: 'CI/CD a GitHub',
          use: 'La GitHub Action',
          why: "Després d'un pas d'inici de sessió OIDC separat (configure-aws-credentials o azure/login), exporta els valors, amb emmascarament als logs, als passos següents del job.",
        },
        {
          scenario:
            'AWS Lambda, Azure Functions, Container Apps, ECS/Fargate i App Service',
          use: 'Els SDK per a .NET, Python i Node.js',
          why: "Resolen els valors dins de l'aplicació en arrencar, amb la identitat que li dona la plataforma, com un rol IAM o una identitat gestionada. Sense fitxer ni procés addicional.",
        },
      ],
      modesNote:
        'Els equips que despleguen a funcions serverless o contenidors gestionats sense equip de plataforma poden fer servir els SDK tal com són: no cal instal·lar res al host.',
      commentLocal:
        "# Desenvolupament local: valors només a l'entorn de la comanda",
      commentFile: '# Quan una eina necessita un fitxer .env',
      sourcesTitle: 'Fonts',
      sourcesDesc:
        "Les afirmacions sobre altres eines surten de la seva documentació oficial, llegida el novembre de 2026 (varlock i la CLI d'1Password, el gener de 2027). Els productes canvien, així que consulta les seves pàgines per veure'n l'estat actual.",
      sources: [
        {
          label: 'Doppler: guia de la CLI',
          href: 'https://docs.doppler.com/docs/cli',
        },
        {
          label: 'Doppler: AWS Parameter Store',
          href: 'https://docs.doppler.com/docs/aws-parameter-store',
        },
        {
          label: 'Doppler: Azure Key Vault',
          href: 'https://docs.doppler.com/docs/azure-key-vault',
        },
        {
          label: 'Doppler: índex de la documentació',
          href: 'https://docs.doppler.com/llms.txt',
        },
        {
          label: 'Infisical: README',
          href: 'https://github.com/Infisical/infisical#readme',
        },
        {
          label: 'Infisical: sincronització amb AWS Parameter Store',
          href: 'https://infisical.com/docs/integrations/secret-syncs/aws-parameter-store',
        },
        {
          label: 'Infisical: sincronització amb Azure Key Vault',
          href: 'https://infisical.com/docs/integrations/secret-syncs/azure-key-vault',
        },
        {
          label: 'chamber: README',
          href: 'https://github.com/segmentio/chamber#readme',
        },
        {
          label: 'SOPS: documentació',
          href: 'https://getsops.io/docs/',
        },
        {
          label: 'dotenvx: README',
          href: 'https://github.com/dotenvx/dotenvx#readme',
        },
        {
          label: 'varlock: README',
          href: 'https://github.com/dmno-dev/varlock#readme',
        },
        {
          label: 'varlock: connectors',
          href: 'https://varlock.dev/plugins/overview/',
        },
        {
          label: "CLI d'1Password: variables d'entorn",
          href: 'https://www.1password.dev/cli/secrets-environment-variables',
        },
      ],
      relatedTitle: 'Relacionat',
      related: [
        {
          path: '/docs/getting-started/',
          label: 'Comença amb Envilder',
        },
        {
          path: '/docs/guides/ssm-to-env/',
          label: "Carrega paràmetres d'AWS SSM en un fitxer .env",
        },
        {
          path: '/docs/guides/azure-key-vault-to-env/',
          label: "Sincronitza secrets d'Azure Key Vault en un fitxer .env",
        },
        {
          path: '/docs/guides/github-actions-ssm/',
          label: "Carrega paràmetres d'AWS SSM a GitHub Actions",
        },
        {
          path: '/docs/cli/exec/',
          label: 'Referència de envilder exec',
        },
        {
          path: '/docs/github-action/',
          label: 'Referència de la GitHub Action',
        },
        {
          path: '/docs/sdks/dotnet/',
          label: 'SDK de .NET',
        },
        {
          path: '/docs/sdks/python/',
          label: 'SDK de Python',
        },
        {
          path: '/docs/sdks/nodejs/',
          label: 'SDK de Node.js',
        },
      ],
    },
    guideGithubActionsSsm: {
      flowTitle: 'Com funciona',
      flowItems: [
        "El job demana un token OIDC a GitHub. aws-actions/configure-aws-credentials l'intercanvia per credencials de curta durada d'un rol IAM que només confia en el teu repositori i branca. No es desa cap clau d'accés d'AWS a GitHub.",
        "L'Envilder Action llegeix envilder.json i crida ssm:GetParameter, amb desxifrat, un cop per variable, amb aquestes credencials. No inicia sessió a AWS per si mateixa.",
        "Cada valor es registra per a l'emmascarament de logs de GitHub i després s'exporta a l'entorn de tots els passos següents del mateix job.",
      ],
      prereqTitle: 'Requisits previs',
      prereqItems: [
        "Paràmetres a SSM Parameter Store, en un sol compte i regió. Els paràmetres SecureString funcionen: l'acció els llegeix amb desxifrat.",
        "Un proveïdor d'identitat OpenID Connect d'IAM per a token.actions.githubusercontent.com en aquest compte, amb audience sts.amazonaws.com. Es crea un sol cop per compte.",
      ],
      prereqMapDesc:
        'Un envilder.json al repositori, amb una entrada per variable, cadascuna apuntant al nom d’un paràmetre:',
      prereqMapNote:
        'Per crear els paràmetres i aquest fitxer des de zero, segueix la',
      prereqMapLink: 'guia SSM a .env',
      iamTitle: 'Crea el rol IAM',
      iamTrustDesc:
        "La política de confiança deixa que GitHub assumeixi el rol per a l'audience sts.amazonaws.com i per a un sol subject: la branca main d'aquest repositori. Substitueix l'ID del compte, l'organització i el repositori:",
      iamTrustNote:
        'Un job que apunta a un entorn de GitHub, una etiqueta o una pull request envia un sub diferent, igual que els repositoris que usen subject claims immutables. La referència de GitHub Action llista cada forma.',
      iamTrustLink: 'Referència de GitHub Action: entorns i subjects OIDC',
      iamPolicyDesc:
        "Adjunta una política de permisos que permeti només el que crida Envilder: ssm:GetParameter, un cop per variable, sobre els paràmetres d'aquesta aplicació. Mai llista, escriu ni elimina paràmetres.",
      iamPolicyNote:
        "Els paràmetres xifrats amb la clau per defecte aws/ssm no necessiten res més. Afegeix kms:Decrypt sobre la clau només si usen una clau KMS gestionada pel client. L'ARN ha de dur la regió dels paràmetres.",
      workflowTitle: 'Afegeix Envilder al workflow',
      workflowDesc:
        "Inicia sessió primer amb configure-aws-credentials i després executa l'acció. El job necessita id-token: write per demanar el token OIDC. Tots els passos següents llegeixen DB_PASSWORD i API_TOKEN com a variables d'entorn normals:",
      commentOidc: 'Permet que el job demani un token OIDC',
      commentUse: 'DB_PASSWORD i API_TOKEN estan definides en aquest pas',
      workflowOutputDesc:
        'El log del pas llista cada variable amb el valor emmascarat i acaba amb aquesta línia:',
      workflowProviderNote:
        "provider: aws s'escriu expressament. Sense això, el proveïdor surt de $config.provider al fitxer de mapa i per defecte és aws. L'input preval sobre el fitxer de mapa, així que aquest job llegeix SSM encara que el fitxer nomeni un altre proveïdor.",
      workflowRegionNote:
        "La regió ve d'aws-region al pas de credencials, que exporta AWS_REGION i AWS_DEFAULT_REGION. Envilder llegeix primer AWS_REGION, després AWS_DEFAULT_REGION, i acaba a us-east-1 si no en troba cap. Un paràmetre desat en una altra regió es reporta com a no trobat.",
      workflowScopeNote:
        "Els valors arriben als passos següents a través del fitxer GITHUB_ENV del runner, així que tots els passos següents d'aquest job els poden llegir, incloses les accions de tercers. Els altres jobs no reben res: executa l'acció a cada job que necessiti els valors.",
      inputsNote:
        'Aquest workflow només defineix map-file i provider. Els altres inputs i la sortida estan descrits a la',
      inputsLink: 'referència de GitHub Action',
      modesTitle: 'Quan només un pas necessita els secrets',
      modesDesc:
        'El mode per defecte comparteix els valors amb la resta del job. Dos inputs ho redueixen.',
      modeCommandTitle: 'Executa una sola ordre',
      modeCommandDesc:
        "Amb command, l'acció l'executa amb bash, i els secrets només existeixen per a aquesta ordre i els processos que inicia. Els passos següents no els veuen, i el pas acaba amb el codi de sortida de l'ordre. Si falta un paràmetre o és buit, l'ordre no s'inicia.",
      modeCliDesc:
        'El mateix amb la CLI en un pas run necessita Node.js 22.12 o superior, així que primer configura’l:',
      modeCliNote:
        "La CLI resol el mateix fitxer de mapa i surt amb 125, sense iniciar l'ordre, quan no es pot llegir un paràmetre. Deixa el seu stderr al log del pas: porta els registres de màscares. L'Action no necessita cap pas previ i executa la versió empaquetada amb la seva etiqueta, mentre que npx envilder baixa l'última CLI publicada tret que n'ancoris una amb npx envilder@<version>.",
      modeFileTitle: 'Escriu un fitxer per a una eina que el necessita',
      modeFileDesc:
        "Algunes eines llegeixen un fitxer en lloc de l'entorn, per exemple docker compose --env-file. Usa env-file i posa'l sota runner.temp, fora de l'espai de treball. La sortida env-file-path retorna la ruta que has passat:",
      modeFileNote:
        'Aquest mode escriu els valors en text pla al runner: no pugis mai aquest fitxer com a artifact ni el posis a la memòria cau. Un paràmetre que falta només és un avís aquí, així que comprova que el resum compti totes les variables. env-file i command no es poden combinar.',
      modesMore: 'Referència de GitHub Action: triar un mode',
      maskTitle: 'Què s’emmascara als logs',
      maskDesc:
        "GitHub amaga un valor al log només després que alguna cosa el registri. Això és el que fan l'acció i la CLI:",
      maskItems: [
        "L'Action registra cada valor que llegeix amb una ordre de workflow ::add-mask::, en els tres modes. En els modes per defecte i command espera que els registres s'hagin escrit abans d'exportar els valors o iniciar l'ordre, i s'atura sense exportar res si un registre falla.",
        'Envilder imprimeix cada variable amb el valor amb asteriscs: un valor de més de 10 caràcters conserva els tres últims, un de més curt va tot amb asteriscs. Les rutes de paràmetre també conserven els tres últims caràcters.',
        "L'emmascarament compara el text exacte. Una còpia transformada d'un valor, per exemple codificada en base64, no es reconeix i s'imprimeix en clar. L'emmascarament només afecta el log: no protegeix un fitxer, un artifact ni una memòria cau.",
        "Els errors que vénen d'AWS s'imprimeixen tal com els retorna AWS i poden contenir l'ARN complet del paràmetre.",
      ],
      maskCliNote:
        "Si executes la CLI tu mateix en lloc de l'Action, envilder exec registra les màscares quan GITHUB_ACTIONS és true. Envilder sense subordre, que escriu un fitxer .env, no registra cap màscara en un workflow i imprimeix els tres últims caràcters dels valors llargs. A CI, prefereix l'Action o envilder exec.",
      errorsTitle: 'Errors habituals',
      thMessage: 'Missatge',
      thFix: 'Solució',
      errAssumeFix:
        "El mostra configure-aws-credentials, abans que s'executi Envilder. El sub o l'aud de la política de confiança no coincideix amb el token, o falta el proveïdor d'identitat en aquest compte. El sub canvia amb la branca, etiqueta, pull request o entorn de l'execució.",
      errIdTokenLabel: 'El pas de credencials falla en obtenir un ID token',
      errIdTokenFix:
        "Al job li falta id-token: write, així que GitHub no li dona cap token OIDC. Afegeix-lo a nivell de workflow o de job, juntament amb contents: read. El text exacte depèn de la versió de l'acció, així que busca un missatge sobre l'ID token.",
      errRegionFix:
        'configure-aws-credentials sempre requereix aws-region. Defineix-la en aquest pas: també fixa la regió que usa Envilder.',
      errNoCredsFix:
        "Es mostra sota WHY? al log d'Envilder. Cap credencial ha arribat a Envilder: falta el pas de credencials, va després del pas d'Envilder o és en un altre job. Les credencials no passen d'un job a un altre.",
      errDeniedFix:
        "El rol s'ha assumit però la seva política no cobreix aquest paràmetre. Compara l'ARN de Resource, regió inclosa, amb el paràmetre del missatge. Un missatge semblant sobre kms:Decrypt vol dir que al rol o a la política de la clau li falta aquest permís.",
      errNotFoundFix:
        "El motiu que es mostra sota WHY? quan GetParameter no troba el paràmetre. Revisa el nom i compara la regió de la línia d'identitat amb la regió del paràmetre. El pas falla en els modes per defecte i command, i només avisa amb env-file.",
      errBothFix: 'Defineix només un dels dos inputs.',
      errBlockedFix:
        'Una variable del mapa és un dels noms que el runner no deixa definir a GITHUB_ENV. Canvia-li el nom, o usa command o env-file.',
      errorsMore: 'Hi ha més casos, com credencials caducades i Azure, a la',
      altTitle: 'Comparat amb altres maneres de llegir SSM en un workflow',
      altDesc:
        "L'alternativa simple és un pas run amb l'AWS CLI, que ve preinstal·lada als runners Ubuntu allotjats per GitHub, després del pas de credencials. Per a un o dos paràmetres funciona:",
      altComment:
        'Emmascara cada línia del valor abans que res la pugui imprimir',
      altPoints: [
        "Cada paràmetre necessita la seva ordre, i els noms viuen al workflow en lloc d'un fitxer de mapa que els desenvolupadors també usen en local amb la CLI.",
        "Has d'emmascarar el valor abans d'escriure'l, i un valor amb salt de línia no pot usar la forma NAME=value: GITHUB_ENV necessita la seva sintaxi de delimitador multilínia.",
        "--with-decryption és fàcil d'oblidar: sense això un SecureString torna com a text xifrat.",
      ],
      altFair:
        "Per a un o dos paràmetres l'script és més curt i no necessita cap acció addicional. Envilder comença a compensar amb diverses variables, un fitxer de mapa compartit amb el desenvolupament local i un pas que falla si falta qualsevol paràmetre.",
      altMarketplace:
        "Altres accions del GitHub Marketplace també llegeixen paràmetres SSM. Abans d'escollir-ne una, comprova què emmascara, quines accions IAM necessita (GetParameter o GetParametersByPath), si un paràmetre que falta fa fallar el pas, i com es versiona i es manté. Per a Envilder les respostes són cada valor, només ssm:GetParameter, i sí en els modes per defecte i command. Aquesta guia no compara altres accions una per una.",
      relatedTitle: 'Pàgines relacionades',
      relatedGha:
        'Referència de GitHub Action: cada input, els tres modes i Azure',
      relatedAws: 'Configuració del proveïdor AWS SSM',
      relatedSsm: 'Guia SSM a .env: crea els paràmetres i el fitxer de mapa',
      relatedExec: 'Referència de envilder exec',
      relatedMap: 'Referència del fitxer de mapa',
    },
    guideDotnetParameterStore: {
      paramsTitle: 'Crea els paràmetres',
      paramsDesc:
        "Tots dos enfocaments llegeixen els mateixos dos paràmetres. Crea'ls amb la CLI d'AWS a la regió que farà servir l'aplicació (els valors són de prova; Api/Token és un String simple i Database/Password un SecureString):",
      paramsNote:
        "Els noms estan triats perquè tots dos enfocaments donin les mateixes claus de configuració: /my-app/dev/Database/Password esdevé Database:Password en qualsevol dels dos, així que el codi que llegeix els valors no canvia quan canvies d'enfocament.",
      officialTitle: "Opció 1: el proveïdor d'AWS",
      officialInstallDesc:
        "Amazon.Extensions.Configuration.SystemsManager és el proveïdor de Systems Manager que AWS publica al repositori aws/aws-dotnet-extensions-configuration. També cobreix AppConfig. Els fragments d'aquesta secció compilen amb la versió 7.1.1, que té com a destinació netstandard2.0 i net8.0.",
      officialProgramDesc:
        'Passa el prefix de ruta a AddSystemsManager. El proveïdor carrega tots els paràmetres que hi ha per sota:',
      officialProgramComment:
        'Carrega tots els paràmetres sota el prefix i el treu de les claus',
      officialKeysDesc:
        'El prefix se suprimeix del nom del paràmetre i cada / passa a ser un : a la clau de configuració:',
      thParameter: 'Nom del paràmetre',
      thKey: 'Clau de configuració',
      officialKeysNote:
        'Com que les claus no porten el prefix, passar de /my-app/dev/ a /my-app/prod/ canvia una sola cadena i res més.',
      officialOptionsDesc:
        "Els altres paràmetres es passen amb altres sobrecàrregues d'AddSystemsManager. Aquest bloc fixa el perfil i la regió d'AWS al codi i recarrega cada cinc minuts, i després carrega només una llista de noms:",
      officialOptionsCommentReload:
        'Perfil i regió al codi, recàrrega cada cinc minuts',
      officialOptionsCommentNames:
        'Només aquests paràmetres, llegits amb GetParameters en lloc de GetParametersByPath',
      officialOptionsItems: [
        'reloadAfter és un TimeSpan passat el qual el proveïdor recarrega en una tasca en segon pla. Sense aquest paràmetre el proveïdor no recarrega.',
        'La sobrecàrrega que rep una llista de noms crida GetParameters, en lots de deu, en lloc de GetParametersByPath. El README diu que això pot reduir el throttling.',
        "La configuració del client d'AWS també pot venir d'AWSOptions a la secció AWS de la configuració (Profile, Region), tal com descriu el README.",
        "L'objecte d'opcions, SystemsManagerConfigurationSource, té també un indicador Optional i una callback OnLoadException. Decideixen què passa quan una càrrega falla, així que llegeix el repositori abans de dependre'n.",
      ],
      officialIamDesc:
        "El README concedeix ssm:GetParametersByPath sobre l'ARN del paràmetre amb el prefix seguit d'un *. El proveïdor demana els valors amb desxifrat, així que un SecureString també necessita kms:Decrypt sobre la seva clau:",
      officialIamNotes: [
        "Si carregues per nom amb la sobrecàrrega de dalt, la crida és GetParameters, que l'exemple de política del README no inclou. Concedeix-hi ssm:GetParameters sobre el mateix ARN.",
        "Adapta la regió, l'ID del compte i l'ID de la clau als teus.",
      ],
      envilderTitle: "Opció 2: l'SDK .NET d'Envilder",
      envilderInstallDesc:
        "Envilder és un paquet NuGet que llegeix un fitxer de mapa JSON i n'exposa els valors com a claus d'IConfiguration. Té com a destinació netstandard2.0, així que funciona amb qualsevol versió de .NET amb suport.",
      envilderMapDesc:
        'Llista cada variable amb el nom complet del seu paràmetre. Una / en una clau passa a ser un : a la clau de configuració, i el proveïdor és aws tret que el fitxer digui el contrari:',
      envilderProgramDesc:
        'Després afegeix el fitxer de mapa al constructor de configuració:',
      envilderProgramComment: 'Carrega les variables llistades a envilder.json',
      envilderBehaviourTitle: 'Com es comporta',
      envilderBehaviourItems: [
        'El fitxer de mapa es llegeix quan crides AddEnvilder: si no existeix llança FileNotFoundException, i una clau amb caràcters fora de lletres, dígits, _ . - i / llança FormatException.',
        'Els valors es llegeixen una sola vegada, quan es construeix la configuració, amb una crida GetParameter per variable i amb desxifrat, així que els SecureString arriben en text pla. No hi ha recàrrega.',
        "Un paràmetre que no existeix s'omet sense error. La clau no apareix a IConfiguration, i un valor d'appsettings per a la mateixa clau continua vigent, així que comprova les claus de les quals depens.",
        'Qualsevol altre error atura la construcció amb una excepció: un endpoint inaccessible, accés denegat, una sessió SSO caducada (SsoSessionExpiredException) o credencials caducades (ExpiredCredentialsException).',
        "El mateix envilder.json funciona amb la CLI d'Envilder, amb envilder exec i amb la GitHub Action, així que els scripts i els pipelines llegeixen la mateixa llista de variables.",
      ],
      envilderProviderNote:
        'El fitxer de mapa tria el proveïdor. Amb "provider": "azure" i un "vaultUrl" a $config, el mateix C# llegeix secrets d\'Azure Key Vault i s\'autentica amb DefaultAzureCredential. "profile" tria un perfil amb nom d\'AWS. Un vaultUrl amb el proveïdor AWS, o un profile amb Azure, llança InvalidOperationException.',
      envilderRegionNote:
        'Defineix tu mateix AWS_REGION en lloc de confiar en un valor per defecte. Amb un perfil, Envilder fa servir primer la regió del perfil, després AWS_REGION o AWS_DEFAULT_REGION, i acaba a us-east-1 si no en troba cap.',
      envilderIamDesc:
        "Envilder crida ssm:GetParameter amb desxifrat una vegada per paràmetre del mapa, així que necessita la política de sota, la mateixa que a la guia d'SSM a .env:",
      envilderIamNote:
        'No necessita cap permís de llistat, i només concedeix els paràmetres que pots anomenar.',
      layerTitle: 'Deixa els paràmetres no secrets a appsettings.json',
      layerDesc:
        "Tots dos proveïdors són fonts de configuració normals, així que l'ordre decideix qui guanya. Afegeix els secrets després d'appsettings.json i deixa al fitxer només valors per defecte que no siguin secrets:",
      layerInstallDesc:
        "AddJsonFile ve en un paquet propi. Un projecte de consola l'ha d'instal·lar (ASP.NET Core ja l'inclou):",
      layerComment:
        'Primer els valors per defecte no secrets, a sobre els paràmetres',
      layerNote:
        "Una font afegida més tard sobreescriu les anteriors. Amb Envilder, una clau el paràmetre de la qual no existeix no afegeix res, així que es manté el valor d'appsettings.",
      compareTitle: 'Comparativa',
      compareDesc:
        "El que fa cadascun, segons el README i el codi font del proveïdor oficial i segons el codi font de l'SDK d'Envilder:",
      thAspect: 'Aspecte',
      thOfficial: 'AddSystemsManager',
      thEnvilder: 'AddEnvilder',
      compareRows: [
        {
          label: 'Paquet',
          official:
            'Amazon.Extensions.Configuration.SystemsManager (Apache 2.0)',
          envilder: 'Envilder (MIT)',
        },
        {
          label: 'Què llistes',
          official: 'Un prefix de ruta, opcionalment amb noms per sota',
          envilder: 'Una entrada per variable amb el nom complet del paràmetre',
        },
        {
          label: 'Noms de les claus',
          official: 'El nom del paràmetre sense el prefix, amb : per /',
          envilder: 'La clau del fitxer de mapa, amb : per /',
        },
        {
          label: 'Crides a AWS',
          official:
            'GetParametersByPath (recursiva, paginada) o GetParameters en lots de deu',
          envilder: 'GetParameter una vegada per variable',
        },
        {
          label: 'Accions IAM',
          official:
            'ssm:GetParametersByPath (ssm:GetParameters per noms), kms:Decrypt per a SecureString',
          envilder: 'ssm:GetParameter, kms:Decrypt per a SecureString',
        },
        {
          label: 'SecureString',
          official: 'Desxifrat en carregar',
          envilder: 'Desxifrat en carregar',
        },
        {
          label: "Recàrrega mentre s'executa",
          official: 'Sí, amb reloadAfter',
          envilder: 'No, es llegeix una vegada en construir',
        },
        {
          label: 'Paràmetre nou sota el prefix',
          official: 'Es recull sense canviar el codi',
          envilder: 'Cal una línia nova al fitxer de mapa',
        },
        {
          label: "Altres fonts d'AWS",
          official: 'AppConfig, i Secrets Manager mitjançant rutes reservades',
          envilder: 'Cap',
        },
        {
          label: 'Azure Key Vault',
          official: 'No',
          envilder: 'Sí, amb provider azure al fitxer de mapa',
        },
        {
          label: 'Mateix fitxer per a la CLI i la GitHub Action',
          official: 'No',
          envilder: 'Sí',
        },
      ],
      chooseTitle: 'Quan triar cadascun',
      chooseOfficialTitle: "El proveïdor d'AWS encaixa quan",
      chooseOfficialItems: [
        "L'aplicació només s'executa a AWS i carrega tot un prefix de ruta. El prefix és el contracte, i un paràmetre nou a sota apareix sense tocar el codi.",
        "Els valors han de canviar mentre l'aplicació s'executa i vols que reloadAfter els reculli.",
        'Ja fas servir AppConfig, o Secrets Manager mitjançant les rutes reservades de Parameter Store, i vols un sol paquet per a tot.',
        "Prefereixes un paquet d'AWS i cap eina addicional.",
      ],
      chooseEnvilderTitle: 'Envilder encaixa quan',
      chooseEnvilderItems: [
        "El mateix fitxer de mapa ha de dirigir també el desenvolupament local (envilder exec o un fitxer .env) i el CI (la GitHub Action), de manera que l'aplicació, els scripts i els pipelines llegeixin una sola llista.",
        'Mapes variable per variable, amb noms que no comparteixen un prefix, i vols aquesta llista a Git.',
        'També fas servir Azure Key Vault i vols canviar el proveïdor al fitxer de mapa en lloc del C#.',
      ],
      chooseNote:
        "Si només treballes a AWS i només necessites la configuració dins del procés .NET, el proveïdor oficial és menys per adoptar. Envilder compensa quan el fitxer de mapa es comparteix més enllà de l'aplicació.",
      localTitle: 'Prova-ho en local amb LocalStack',
      localDesc:
        "Pots executar tots dos programes sense compte d'AWS. LocalStack emula Parameter Store, i AWS_ENDPOINT_URL fa que l'SDK d'AWS per a .NET hi enviï les crides. La sortida de sota es va produir amb localstack/localstack:4.14.0, que arrenca sense token d'autenticació. Les imatges més noves necessiten LOCALSTACK_AUTH_TOKEN.",
      localWarn:
        "Defineix les cinc variables al mateix shell (l'AWS CLI v1 llegeix AWS_DEFAULT_REGION, no AWS_REGION), i executa-hi les ordres aws ssm put-parameter de la primera secció. Sense AWS_ENDPOINT_URL, tots dos proveïdors criden l'AWS real amb les credencials fictícies i fallen.",
      statusSet: 'definit',
      statusMissing: 'absent',
      localOutputDesc:
        'Cada programa imprimeix només si un valor està definit, així cap secret arriba a la consola. Tots dos imprimeixen el mateix:',
      localMissingNote:
        'Es diferencien quan falta un paràmetre. Amb l\'entrada del fitxer de mapa "Stripe/Key": "/my-app/dev/Stripe/Key" per a un paràmetre que no existeix, Envilder l\'omet i la clau es llegeix com a absent, mentre que l\'enfocament del prefix senzillament no té aquesta clau. En tots dos casos, si no es pot arribar a AWS es llança una excepció.',
      relatedTitle: 'Pàgines relacionades',
      relatedSdk: "Referència de l'SDK .NET",
      relatedSsm: 'Carrega paràmetres SSM en un fitxer .env',
      relatedGha: 'Carrega paràmetres SSM a GitHub Actions',
      localTestsDesc:
        'Per executar tota una suite de tests així, amb dotnet test llançat a través de envilder exec, consulta',
      relatedLocalstack:
        'Executa tests d’integració contra LocalStack sense fitxer .env',
      relatedAlternatives: 'Envilder i les seves alternatives',
      relatedAws: 'Configuració del proveïdor AWS SSM',
      relatedMap: 'Referència del fitxer de mapa',
    },
    guideLocalstackIntegrationTests: {
      flowTitle: 'Com funciona',
      flowItems: [
        "LocalStack executa un emulador d'AWS Systems Manager Parameter Store (SSM) en un contenidor Docker, amb la passarel·la al port 4566.",
        "Envilder llegeix un fitxer de mapa i crida ssm:GetParameter, amb desxifrat, un cop per variable. L'SDK d'AWS dins d'Envilder envia aquestes crides a LocalStack perquè AWS_ENDPOINT_URL hi apunta.",
        "Envilder inicia l'ordre dels tests amb els valors a l'entorn. Si falta un paràmetre, és buit o no es pot llegir, l'ordre no s'inicia i Envilder surt amb 125.",
        'En aquest mode Envilder no llegeix ni escriu cap fitxer .env.',
      ],
      prereqTitle: 'Requisits previs',
      prereqItems: [
        'Docker, per executar LocalStack.',
        "Node.js 22.12 o superior, perquè la CLI d'Envilder és un paquet de Node.js. Val també per a projectes .NET i Python: només l'ordre dels tests és teva. Instal·la la CLI amb npm install -g envilder, o posa npx davant de les ordres envilder d'aquesta guia.",
        "Una ordre de tests que llegeixi la configuració de variables d'entorn, com npm test, dotnet test o pytest.",
      ],
      startTitle: 'Inicia LocalStack',
      startDesc:
        "Inicia el contenidor i publica el port de la passarel·la. El token d'autenticació passa des del teu shell sense escriure'l a l'ordre:",
      startComposeDesc: 'El mateix amb Docker Compose:',
      startTokenNote:
        "Les imatges recents de LocalStack no arrenquen sense un token d'autenticació. Quan es va escriure aquesta guia, localstack/localstack i localstack/localstack:stable (versió 2026.10.7) sortien en arrencar amb License activation failed. LocalStack va anunciar el canvi amb la versió 2026.03.0, i les execucions de CI necessiten un token d'autenticació de CI. Consulta la pàgina de preus de LocalStack per veure quin pla s'adapta al teu ús.",
      startOldNote:
        "Les versions publicades abans d'aquest canvi encara arrenquen sense token. La sortida d'aquesta pàgina s'ha obtingut amb localstack/localstack:4.14.0, iniciada amb docker run i sense token. És anterior al canvi, així que considera-la una solució provisional i no una opció per defecte.",
      startHealthNote:
        'LocalStack respon a http://127.0.0.1:4566/_localstack/health quan està a punt.',
      pointTitle: 'Apunta Envilder a LocalStack',
      pointDesc:
        "Envilder no té cap opció per a LocalStack, i el fitxer de mapa no té cap camp d'endpoint: $config només accepta provider, vaultUrl i profile. Envilder no passa cap endpoint al seu client d'AWS, així que l'SDK d'AWS per a JavaScript que usa la CLI aplica la seva pròpia resolució, i aquesta llegeix AWS_ENDPOINT_URL de l'entorn. Defineix quatre variables al shell que executa Envilder:",
      pointItems: [
        'AWS_ENDPOINT_URL: la passarel·la de LocalStack, http://127.0.0.1:4566.',
        'AWS_REGION: qualsevol regió. Cal sembrar i llegir amb la mateixa, perquè els paràmetres es desen per regió. Envilder llegeix primer AWS_REGION, després AWS_DEFAULT_REGION, i acaba a us-east-1 si no troba cap. Els exemples també fixen AWS_DEFAULT_REGION amb el mateix valor, perquè alguns SDK que fan servir els teus tests (com boto3) només llegeixen aquesta.',
        "AWS_ACCESS_KEY_ID i AWS_SECRET_ACCESS_KEY: valors fictis com test. LocalStack accepta qualsevol credencial, però l'SDK en necessita alguna.",
      ],
      pointBashDesc: 'A bash o zsh:',
      pointPowershellDesc: 'A PowerShell:',
      pointRealAwsWarn:
        "Defineix les quatre al mateix shell. Sense AWS_ENDPOINT_URL, Envilder crida l'AWS real amb les credencials fictícies i falla amb The security token included in the request is invalid. Mantén igualment les credencials fictícies: així una errada a l'endpoint mai no pot arribar a un compte real.",
      pointGitBashNote:
        'A Git Bash a Windows, un argument que comença per / com --secret-path=/my-app/test/db-password es reescriu com una ruta de Windows abans que Envilder el vegi, i el push fa servir un nom equivocat: C:/Program Files/Git/.... Defineix abans MSYS_NO_PATHCONV=1, o usa PowerShell.',
      seedTitle: 'Sembra els paràmetres de prova',
      seedDesc:
        "Escriu els valors que llegirà Envilder. Un push per variable crea el paràmetre a LocalStack i desa la relació al fitxer de mapa, així que no l'has d'escriure a mà. --push s'escriu expressament tot i que un push amb --key, --value i --secret-path no el necessita:",
      seedOutputDesc:
        'Cada push imprimeix el valor i la ruta amb asteriscs i només en conserva els tres últims caràcters:',
      seedMapDesc: 'El fitxer de mapa ara conté les dues relacions:',
      seedMapNote:
        "--map=envilder.test.json i --provider=aws s'escriuen expressament. Amb un --map explícit, un push crea aquest fitxer i mai no toca un envilder.json que el teu projecte ja tingui. Fer push d'una variable que ja és al mapa deixa el fitxer tal com està.",
      seedCommitNote:
        "El fitxer de mapa conté noms de paràmetres, no valors: fes-ne commit, perquè el teu equip i el CI usin el mateix. Els valors només existeixen dins del contenidor, així que desapareixen quan l'elimines. Torna a sembrar a l'inici de cada execució.",
      runTitle: 'Executa els tests amb envilder exec',
      runDesc:
        "Posa envilder exec davant de l'ordre dels tests, amb el mateix --map i --provider. Tot el que ve després de -- és la teva ordre:",
      runCheckDesc:
        "Per veure què rep una ordre, executa'n una que imprimeixi quines variables estan definides, mai els valors:",
      runCheckOutputDesc:
        'La primera línia és Envilder a stderr, la resta és la teva ordre. Executa el mateix script sense Envilder i les dues variables surten com a absents: el shell mai no les ha tingut.',
      runInheritNote:
        "La teva ordre hereta tot l'entorn del shell, incloent AWS_ENDPOINT_URL i les credencials fictícies. Un test que crea el seu propi client d'AWS al mateix procés també parla amb LocalStack, sempre que el seu SDK llegeixi AWS_ENDPOINT_URL. Els tests d'acceptació dels SDK de .NET i Python d'aquest repositori usen la mateixa variable.",
      runProviderNote:
        '--provider=aws té prioritat sobre $config.provider i --map tria el fitxer, així que un envilder.json oblidat a la carpeta, o un fitxer de mapa que anomeni Azure, no poden canviar què llegeix aquesta ordre.',
      runExitDesc:
        "Envilder surt amb el codi de sortida de la teva ordre, així que un test que falla fa fallar el pas o l'script que l'ha cridat. El codi 125 és d'Envilder mateix: no ha pogut iniciar la teva ordre.",
      runMissingTitle: 'Un secret que falta atura l’execució',
      runMissingDesc:
        "El mode exec falla en tancat. Si el fitxer de mapa llista un paràmetre que mai no s'ha sembrat, aquí STRIPE_KEY, l'ordre no s'inicia:",
      runMissingOutputDesc:
        "El codi de sortida és 125. Els teus tests mai no s'executen amb un entorn a mig configurar, que és l'error que altrament apareix com una referència nul·la o una clau absent confusa dins d'un test.",
      runDiskNote:
        "En mode exec Envilder no llegeix ni escriu cap fitxer .env: els valors es resolen un cop, a memòria, i es lliuren a la teva ordre a través de l'entorn. Això només cobreix Envilder. Els teus tests, o una eina que iniciïn, poden escriure els valors allà on vulguin.",
      ciTitle: 'Executa-ho a GitHub Actions',
      ciDesc:
        "Un contenidor de servei inicia LocalStack al costat del job. Les variables es defineixen a nivell de job, així que tots els passos, tests inclosos, les veuen. Les credencials d'AWS són valors fictis: no hi intervé cap rol OIDC, perquè res no arriba a un compte real:",
      commentWait: 'Espera que LocalStack respongui',
      commentSeed: 'Sembra els paràmetres de prova',
      commentRun: "Executa els tests amb els secrets a l'entorn",
      ciNotes: [
        "El servei llegeix LOCALSTACK_AUTH_TOKEN d'un secret del repositori. Usa un token d'autenticació de CI, i fixa l'etiqueta de la imatge al teu workflow perquè una nova versió de LocalStack no pugui canviar el teu pipeline.",
        "Aquest workflow s'ha escrit a partir de la documentació de GitHub Actions i de LocalStack i de les ordres anteriors. A diferència del flux local, no s'ha executat en un runner allotjat mentre s'escrivia aquesta guia.",
        'npx envilder baixa l’última CLI publicada tret que n’ancoris una amb npx envilder@<version>.',
      ],
      ciMore:
        'Per a tests que llegeixin paràmetres SSM reals en un pipeline, amb OIDC en lloc de credencials fictícies, consulta la',
      ciMoreLink: 'guia de GitHub Actions',
      altTitle: "L'alternativa al mateix procés: Testcontainers i els SDK",
      altDesc:
        "Si el teu codi crida l'SDK d'Envilder en lloc de llegir variables d'entorn, inicia LocalStack des dels mateixos tests. El repositori macalbert/envilder-examples té un exemple per a cada runtime, cadascun amb tests d'AWS SSM contra LocalStack i d'Azure Key Vault contra LocalStack for Azure:",
      altDotnet: '.NET: xUnit v3 i Testcontainers',
      altPython: 'Python: pytest, Testcontainers i uv',
      altTypescript: 'TypeScript: Vitest i Testcontainers',
      altPoints: [
        "Testcontainers inicia i atura els emuladors des de l'execució dels tests, així que no hi ha cap pas docker run ni cap ordre de sembra.",
        "Els tests construeixen ells mateixos el client del núvol, apuntat a l'emulador, i el lliuren al client d'Envilder. Tot el que ve després d'aquesta línia és el codi que executa la teva aplicació.",
        "Els exemples obtenen el token d'autenticació de LocalStack amb Envilder del teu propi compte d'AWS i el passen als contenidors, així que cap token no queda en un fitxer .env ni al pipeline.",
      ],
      altChoose:
        "Usa envilder exec quan la teva aplicació llegeix variables d'entorn i no vols cap canvi al codi dels tests. Usa l'SDK i Testcontainers quan l'aplicació mateixa resol un fitxer de mapa i vols que els tests siguin propietaris del cicle de vida de l'emulador.",
      errorsTitle: 'Errors habituals',
      thMessage: 'Missatge',
      thFix: 'Solució',
      errTokenFix:
        "La petició ha arribat a l'AWS real. AWS_ENDPOINT_URL no està definida al shell que executa Envilder, o està definida en un altre terminal.",
      errRefusedFix:
        "Res no escolta en aquesta adreça. LocalStack no s'executa, encara està arrencant o publica un altre port. Revisa docker ps i la URL d'estat.",
      errCredsFix:
        'Cap credencial no ha arribat a Envilder. Defineix AWS_ACCESS_KEY_ID i AWS_SECRET_ACCESS_KEY, encara que siguin valors fictis.',
      errNotFoundFix:
        "El paràmetre no s'ha sembrat en aquest LocalStack, o s'ha sembrat en una altra regió. Torna a sembrar-lo i compara la ruta i AWS_REGION amb el push.",
      errorsMore: 'La llista completa de codis de sortida i missatges és a la',
      errorsMoreLink: 'referència de envilder exec',
      relatedTitle: 'Pàgines relacionades',
      relatedExec:
        'Referència de envilder exec: opcions, codis de sortida i entorn',
      relatedGha:
        'Guia de GitHub Actions: OIDC i paràmetres SSM reals en un workflow',
      relatedSsm: 'Guia SSM a .env: crea els paràmetres i el fitxer de mapa',
      relatedPush: 'Referència de envilder push: push d’un sol secret',
      relatedAws: 'Configuració del proveïdor AWS SSM',
      relatedMap: 'Referència del fitxer de mapa',
    },
    pushReference: {
      tabAws: 'AWS SSM',
      tabAzure: 'Azure Key Vault',
      prereqTitle: 'Requisits previs',
      prereqItems: [
        "La CLI d'envilder. El push d'un sol secret registra el mapatge des de la 0.16.",
        "Accés d'escriptura al destí: ssm:PutParameter a AWS, o el permís Set de secrets a Azure Key Vault, per exemple amb el rol Key Vault Secrets Officer.",
        "Per a --push, un fitxer de mapatge i un fitxer .env amb els valors. El push d'un sol secret no necessita cap dels dos: crea el fitxer de mapatge si no existeix.",
      ],
      synopsisTitle: 'Sinopsi',
      synopsisDesc:
        "Push té dues formes. --push puja valors d'un fitxer .env. --key i --secret-path junts pugen un sol secret, amb el valor que escrius quan Envilder te'l demana o que passes amb --value; amb ells, --push és opcional, i la documentació l'escriu per claredat. No hi ha cap subcomanda push. --ssm-path és un àlies obsolet de --secret-path i mostra un avís.",
      thOption: 'Opció',
      thDefault: 'Per defecte',
      thDescription: 'Descripció',
      envTitle: 'Pujar un fitxer .env',
      envDesc:
        "Per a cada variable que declara el fitxer de mapatge, Envilder llegeix el seu valor del fitxer .env i l'escriu a la ruta mapada. Les variables del fitxer .env que el fitxer de mapatge no declara s'ignoren.",
      optPush: 'Selecciona el mode push. Obligatòria en aquesta forma.',
      optEnvfile: "Fitxer d'on es llegeixen els valors.",
      optMap:
        'Fitxer de mapatge amb les variables que es pugen i les seves rutes.',
      optShared:
        'Igual que al mode pull: cada opció substitueix un camp de $config, i el proveïdor per defecte és aws.',
      envExample:
        "Amb aquest fitxer de mapatge i aquest .env, envilder --push escriu dos secrets i ignora LOG_LEVEL. Sortida esperada amb AWS (Azure mostra les mateixes línies sense la d'identitat):",
      envRules: [
        "Una variable mapada que no és al fitxer .env s'omet amb un avís. Que el fitxer .env no existeixi tampoc és un error: s'ometen totes les variables i l'execució surt amb 0.",
        "Diverses variables poden apuntar a la mateixa ruta només si tenen el mateix valor. Si no, Envilder s'atura abans d'escriure res.",
        "Els secrets s'escriuen en paral·lel. Els errors de limitació (throttling) es reintenten fins a 5 vegades amb espera creixent. Qualsevol altre error atura l'execució amb codi 1, i els secrets ja escrits es queden escrits.",
      ],
      singleTitle: 'Pujar un sol secret',
      singleDesc:
        'Passa el nom de la variable i la ruta del secret, i escriu el valor quan Envilder te\'l demani. Envilder escriu el secret i registra "NOM": "<ruta>" al fitxer de mapatge, perquè el següent envilder o envilder exec el resolgui. El valor no s\'escriu mai al fitxer de mapatge.',
      optKey:
        'Nom de la variable, que es registra com a clau al fitxer de mapatge.',
      optValue:
        "Valor que es desa. No pot ser buit. Si no el poses, Envilder te'l demana.",
      askValue:
        "Sense --value, Envilder demana el valor al terminal i no mostra el que escrius, així que no arriba mai a l'historial del shell (CLI 0.23 o posterior). Una resposta buida o Ctrl+C no puja res. No pregunta si no hi ha un terminal interactiu o si la variable CI està definida: l'ordre falla en lloc d'esperar. Un valor enganxat amb diverses línies, com una clau PEM, es rebutja: afegeix el mapatge a envilder.json, posa el valor en un fitxer .env i executa envilder --push.",
      optSecretPath:
        "Nom del paràmetre a AWS SSM, o la referència del secret per a Key Vault. Es registra tal com s'escriu.",
      optMapSingle:
        "Fitxer de mapatge que registra el mapatge i aporta $config. Es crea si no existeix; el seu directori ha d'existir.",
      optNoMapUpdate:
        'Puja sense llegir, crear ni actualitzar cap fitxer de mapatge. El proveïdor i el vault surten només de les opcions.',
      singleExample:
        'En un directori sense fitxer de mapatge, puja un secret. La comanda, la sortida esperada i el fitxer de mapatge que crea:',
      singleAwsNote:
        "aws és el proveïdor per defecte, així que no s'escriu $config. Tampoc s'escriu mai --profile: el perfil és una tria local de credencials.",
      singleAzureNote:
        'Per a Azure el fitxer nou registra $config amb provider i vaultUrl, així que les execucions següents no necessiten opcions. Al vault, el secret es diu my-app-dev-api-key.',
      mapRulesTitle: "Com s'actualitza el fitxer de mapatge",
      mapRules: [
        'Sense fitxer: Envilder el crea. Un fitxer anomenat envilder.json o envilder.*.json no rep la línia $schema, perquè els editors ja el reconeixen via SchemaStore; qualsevol altre nom la rep.',
        "La variable no és al fitxer: s'hi afegeix l'entrada, mantenint el sagnat i els salts de línia del fitxer (✓ Added API_KEY to envilder.json).",
        'La variable ja apunta a la mateixa ruta: el fitxer no es toca (✓ API_KEY already mapped in envilder.json, no changes).',
        'La variable apunta a una altra ruta: no es puja res i Envilder surt amb 1.',
        'El fitxer apunta a un altre proveïdor o vault que el push: el secret es puja, el fitxer es queda com està i un avís anomena els dos destins.',
        "El fitxer de mapatge s'escriu abans que el secret. Si el push falla, Envilder restaura el fitxer anterior, o esborra el que ha creat, de manera que el fitxer mai llista un secret que no s'ha pujat.",
      ],
      historyTitle: "--value acaba a l'historial del shell.",
      historyDesc:
        "És un argument de la línia de comandes: el shell el desa, i és visible a la llista de processos mentre la comanda s'executa. Fes-lo servir per a valors de prova. Per a secrets reals, no el posis i escriu el valor quan Envilder te'l demani, o puja des d'un fitxer .env amb --push i esborra el fitxer després.",
      storeTitle: 'Com es desen els valors',
      storeAws:
        "Cada valor s'escriu amb PutParameter com a SecureString, amb la sobreescriptura activada: es crea un paràmetre nou o l'existent rep una versió nova. Envilder no passa cap clau KMS, així que SSM fa servir la clau per defecte del compte.",
      storeAzure:
        "Cada valor s'escriu amb Set Secret, que crea el secret o hi afegeix una versió nova. El nom del secret és la ruta sense les barres inicials i amb la resta de barres convertides en guions: /my-app/dev/api-key passa a ser my-app-dev-api-key. No canvia res més, així que un nom que Key Vault no accepta, per exemple un amb _ o ., falla amb l'error propi de Key Vault. Dues referències que donen el mateix nom en una mateixa execució són un error.",
      errorsTitle: 'Errors habituals',
      thMessage: 'Missatge',
      thFix: 'Solució',
      errPartialFix:
        'Passa --key i --secret-path amb un valor no buit, i --value quan no hi ha un terminal interactiu on preguntar. Per pujar un fitxer .env, fes servir només --push.',
      errConflictFix:
        'Fes servir la ruta que el fitxer de mapatge ja registra, edita el fitxer a mà, o afegeix --no-map-update.',
      errTargetFix:
        "És un avís: el secret s'ha pujat però no s'ha registrat. Passa --map amb un fitxer de mapatge per a aquest destí, o fes coincidir --provider i --vault-url amb el fitxer.",
      errValuesFix:
        "Dona el mateix valor a les dues variables al fitxer .env, o mapa-les a rutes diferents. No s'ha pujat res.",
      errMissingVarFix:
        'És un avís: afegeix la variable al fitxer .env, o passa --envfile amb el fitxer correcte.',
      errMapDirFix:
        "Crea el directori, o passa una ruta --map dins d'un que existeixi. No s'ha pujat res.",
      errCollisionFix:
        'Fes servir una sola referència per secret de Key Vault al fitxer de mapatge.',
      errDeniedFix:
        'Les credencials funcionen però no poden escriure aquest paràmetre. Permet ssm:PutParameter sobre el seu ARN.',
      errVaultFix:
        'Amb --no-map-update no es llegeix cap fitxer de mapatge: passa --provider=azure juntament amb --vault-url.',
      relatedTitle: 'Pàgines relacionades',
      relatedMap:
        'Referència del fitxer de mapatge: camps de $config i regles de validació',
      relatedPull: 'Mode pull: escriu els secrets pujats a un fitxer .env',
      relatedAzure:
        "Configuració d'Azure Key Vault: rols i polítiques d'accés per llegir i escriure secrets",
    },
    execReference: {
      tabAws: 'AWS SSM',
      tabAzure: 'Azure Key Vault',
      prereqTitle: 'Requisits previs',
      prereqItems: [
        "La CLI d'envilder.",
        'Un fitxer de mapatge i accés de lectura a tots els secrets mapats, igual que al mode pull.',
        'La comanda que vols executar, al PATH o indicada amb la seva ruta.',
      ],
      synopsisTitle: 'Sinopsi',
      separatorTitle: 'On comença la teva comanda: la regla del --',
      separatorDesc:
        "Les opcions d'Envilder van primer. La teva comanda comença al primer argument que no és una opció d'Envilder, o just després de --. Tot el que ve després es passa a la comanda tal qual, encara que sembli una opció d'Envilder. Només necessites -- quan la comanda mateixa comença per -.",
      sepComment1: "# Tot és d'npm",
      sepComment2: "# --map és d'Envilder, la resta és d'npm",
      sepComment3: "# --map=x és d'npm: va després de la comanda",
      sepComment4: '# El mateix que abans, amb un separador explícit',
      optionsTitle: 'Opcions',
      thOption: 'Opció',
      thDescription: 'Descripció',
      thMessage: 'Missatge',
      optMap: 'Ruta al fitxer de mapatge (per defecte: envilder.json)',
      optProfile: "Perfil d'AWS CLI. Substitueix $config.profile",
      optProvider: 'aws o azure. Substitueix $config.provider',
      optVault: "URL d'Azure Key Vault. Substitueix $config.vaultUrl",
      optionsOrderDesc:
        "Les opcions d'Envilder van després d'exec, mai abans. Una opció escrita abans d'exec es rebutja amb el codi de sortida 125, i Envilder mostra la comanda corregida:",
      rejectedDesc:
        'El mode exec no llegeix ni escriu mai cap fitxer .env ni puja res, així que aquestes opcions es rebutgen amb el codi 125 abans de cap crida al proveïdor. Una opció desconeguda abans de la comanda també és un error, perquè un error tipogràfic com --mapp no arribi mai a la comanda.',
      exampleTitle: 'Exemple',
      exampleDesc:
        "El fitxer de mapatge declara DB_PASSWORD i API_TOKEN, i el shell ja exporta una DB_PASSWORD pròpia. Inicia l'aplicació a través d'Envilder:",
      outputDesc:
        "Tota la sortida d'Envilder va a stderr, així que stdout és de la teva comanda: envilder exec -- node print.js > out.json només n'escriu la sortida. El resum anomena la comanda només pel nom del programa, perquè els arguments poden contenir secrets. Amb un perfil diu (aws, profile=dev).",
      exitTitle: 'Codis de sortida',
      exitDesc:
        "Els codis de sortida segueixen GNU env i docker run, de manera que pots distingir una fallada d'Envilder del codi de sortida de la teva comanda:",
      thCode: 'Codi',
      thMeaning: 'Significat',
      exitChild: 'La teva comanda ha sortit amb el codi n',
      exitSignal:
        'La teva comanda ha estat aturada pel senyal n (per exemple, 137 per a SIGKILL)',
      exit125:
        "Envilder ha fallat abans d'iniciar la comanda: opcions incorrectes, comanda que falta, cap fitxer de mapatge, secrets no resolts o credencials caducades",
      exit126:
        "La comanda existeix però el sistema operatiu no l'ha deixat executar (per exemple, Permission denied)",
      exit127: "No s'ha trobat la comanda",
      exitNote: 'Els modes pull i push surten amb 1 quan fallen.',
      failTitle: 'Resolució fail-closed',
      failDesc:
        "Si algun secret falta, és buit o no es pot llegir (per exemple, accés denegat), la comanda no s'inicia: Envilder llista les variables afectades amb les rutes emmascarades i surt amb 125. El mode pull, en canvi, omet un secret que falta. Sortida quan un secret no existeix i un altre és buit:",
      failRules: [
        "Es rebutja un valor de secret que conté un byte NUL, perquè una variable d'entorn no en pot contenir cap.",
        'A Windows, es rebutja un fitxer de mapatge que declara dos noms que només es diferencien per majúscules (API_KEY i api_key) abans de cap crida al proveïdor, perquè Windows els tracta com una sola variable. A Linux i macOS es mantenen tots dos.',
        "Un fitxer de mapatge sense variables no és un error: Envilder mostra Map file declares no variables. i inicia la comanda amb l'entorn heretat.",
        "Els valors es resolen una sola vegada, abans que s'iniciï la comanda. Un canvi posterior al vault no arriba a una comanda en execució.",
      ],
      envTitle: 'Entorn',
      envDesc:
        "La teva comanda hereta tot l'entorn del shell que executa Envilder, més totes les variables del fitxer de mapatge. El fitxer de mapatge guanya: quan una variable heretada té el mateix nom que una de mapada, la comanda veu el valor del proveïdor, i Envilder mostra els noms (mai els valors) a stderr:",
      envWindows:
        'A Windows els noms es comparen sense distingir majúscules: un Path heretat i un PATH mapat són la mateixa variable, guanya el valor mapat i la comanda en rep una sola entrada. Els valors es passen byte a byte, sense cometes, escapament ni expansió.',
      noShellDesc:
        "No hi intervé cap shell: els arguments arriben a la comanda com una llista. El teu propi shell continua interpretant la línia primer, així que un $DB_PASSWORD sense cometes s'expandeix al valor del teu shell, no al secret, i un && sense cometes s'executa fora d'envilder exec. Per a funcions del shell, inicia un shell explícitament:",
      ssoTitle: "Sessions SSO d'AWS caducades",
      ssoDesc:
        "Quan la sessió SSO d'AWS ha caducat i stdin i stderr són un terminal, Envilder s'ofereix a executar aws sso login i després torna a provar només la resolució dels secrets: la comanda s'inicia com a molt una vegada. Si ho rebutges, l'inici de sessió falla o no hi ha terminal (a la CI, per exemple), el codi de sortida és 125. Un error després que la comanda s'hagi iniciat no es reintenta mai.",
      signalsTitle: 'Senyals',
      signalsDesc:
        "stdin, stdout i stderr s'hereten i el TTY es conserva, així que els REPL i les preguntes interactives funcionen. Ctrl+C en un terminal arriba directament a la comanda. SIGTERM i SIGHUP (de docker stop o Kubernetes, per exemple) es reenvien, i Envilder espera que la comanda acabi sense cap temps límit propi. Només els rep el fill directe: un llançador com npm ha d'aturar els seus propis fills.",
      ciTitle: 'CI i GitHub Actions',
      ciDesc:
        "A la CI, dona primer credencials del núvol al job (per exemple amb OIDC) i després executa la CLI en un pas run. Només aquest pas veu els secrets. L'Action d'Envilder ofereix el mateix comportament amb el seu input command.",
      ghaDesc:
        "Quan GITHUB_ACTIONS=true, Envilder registra cada valor resolt amb l'emmascarament de logs de GitHub (::add-mask::) a stderr abans d'iniciar la comanda, així que els valors que imprimeixi surten emmascarats al log del job.",
      ghaNote:
        "No redirigeixis l'stderr d'envilder exec fora del log del pas (2>/dev/null, per exemple): el runner hi llegeix les màscares.",
      scriptsTitle: 'Scripts de package.json',
      scriptsDesc:
        "Posa exec als teus scripts perquè tothom iniciï el projecte de la mateixa manera amb npm run dev. Afegeix envilder com a dependència de desenvolupament (npm install --save-dev envilder) perquè l'script el trobi a node_modules/.bin:",
      usesTitle: 'Altres usos habituals',
      usesDesc:
        "Qualsevol eina que llegeixi la configuració de l'entorn funciona igual. Cada línia següent s'executa amb els secrets d'envilder.json:",
      usesComment1: "# Contenidors: -e NOM sense valor el copia de l'entorn",
      usesComment2: "# Tests d'integració que llegeixen tokens de l'entorn",
      usesComment3:
        '# Migracions i scripts puntuals que necessiten DATABASE_URL',
      usesComment4:
        "# Terraform llegeix TF_VAR_<nom> com la variable d'entrada <nom>",
      usesComment5: '# Diverses comandes amb els mateixos secrets',
      usesNote:
        "Docker Compose llegeix les referències a variables de compose.yaml del seu entorn, així que no cal cap fitxer .env; Docker conserva l'entorn d'un contenidor a les seves metadades fins que s'elimina. Marca com a sensitive les variables de Terraform que contenen secrets.",
      sandboxTitle: 'No és un sandbox.',
      sandboxDesc:
        "El mode exec deixa intacte un fitxer .env existent: esborra'l tu mateix quan deixis el mode pull. La teva comanda i tots els processos que inicia poden llegir els secrets, inclosa qualsevol eina o agent d'IA que hi executi env. Executa només comandes de confiança.",
      examplesDesc:
        "Inicia LocalStack amb el token d'autenticació resolt des d'AWS SSM, o segueix push, pull i exec amb npx envilder:",
      errorsTitle: 'Errors habituals',
      thFix: 'Solució',
      errMissingFix: "Afegeix la comanda després d'exec, o després de --.",
      errUnknownFix:
        "Corregeix el nom de l'opció. Tot el que hi ha abans de la comanda ha de ser una opció d'Envilder; posa les opcions pròpies després de la comanda.",
      errNoMapFix:
        "Executa envilder des del directori que conté envilder.json, o passa --map després d'exec.",
      errNotFoundFix:
        'Codi de sortida 127. Comprova el nom del programa i el PATH. A Windows, cmd.exe mostra primer la seva pròpia línia de comanda no reconeguda.',
      errPermissionFix:
        "Codi de sortida 126. Fes el fitxer executable (chmod +x run.sh) o executa'l amb el seu intèrpret (sh ./run.sh).",
      errCaseFix: 'Només a Windows. Canvia el nom d’una de les dues variables.',
      errNulFix:
        'Treu el byte NUL del secret, o llegeix-lo dins del procés amb un SDK.',
      relatedTitle: 'Pàgines relacionades',
      relatedStart:
        'Primers passos: puja un secret i executa una aplicació amb envilder exec',
      relatedMap:
        'Referència del fitxer de mapatge: camps de $config i regles de validació',
      relatedPull:
        'Mode pull: escriu els mateixos secrets a un fitxer .env quan una eina en necessita un',
      guideLink:
        "Guia completa d'exec a GitHub: detalls de Windows i tots els missatges d'error",
    },
    customProviderGuide: {
      whenTitle: 'Quan fer-lo servir',
      whenDesc:
        "Un proveïdor propi substitueix el client d'AWS o Azure que l'SDK construiria a partir de $config. Dos motius habituals:",
      whenUnsupported:
        'Els teus secrets són en un magatzem que Envilder encara no suporta (HashiCorp Vault, 1Password, una base de dades, una API interna).',
      whenTests:
        "Vols provar el codi d'arrencada amb un fake en memòria: sense compte al núvol, sense emulador i sense variables d'entorn.",
      whenCliNote:
        'Només els SDKs (1.2+) accepten un proveïdor propi. El CLI i la GitHub Action suporten AWS SSM i Azure Key Vault.',
      howTitle: 'Com funciona',
      howDesc:
        'Un proveïdor implementa una interfície i, opcionalment, una segona per a la validació del contracte:',
      howInterface: 'Interfície',
      howMethod: 'Mètode (Node.js · Python · .NET)',
      howUsedFor: 'Per a què serveix',
      howResolve:
        "Resoldre els valors que s'injecten. Els secrets que falten s'ometen, no llancen cap error.",
      howCheck:
        'Opcional. Validació del contracte: respondre exists o missing per a cada clau sense llegir cap valor.',
      howMapFile:
        "Passa la instància amb withSecretProvider() (with_secret_provider() a Python, WithSecretProvider() a .NET). L'SDK ja no construeix cap proveïdor a partir de $config, però continua validant el fitxer de mapatge, així que un error al fitxer que l'app fa servir a producció també falla als tests que fan servir un fake.",
      codeTitle: 'Exemple',
      codeDesc:
        'Un proveïdor en memòria que implementa les dues interfícies, connectat a una càrrega amb validació del contracte:',
      validationTitle: 'Validació del contracte amb un proveïdor propi',
      validationWith:
        'Si el proveïdor implementa ISecretExistenceChecker, validateContract() i withContractValidation() hi comproven cada clau, com amb els proveïdors inclosos.',
      validationWithout:
        'Si no, totes les claus surten com a provider_error ("The provider cannot check whether a secret exists."), i una càrrega amb validació del contracte falla en lloc de passar en silenci.',
      validationProviderField:
        "El camp provider de cada clau manté el tipus configurat: l'override de withProvider(), després $config.provider i, si no, aws.",
      validationLink:
        "Consulta la referència d'envilder validate per a tots els estats →",
      examplesTitle: 'Exemples executables',
      examplesDesc:
        "envilder-examples té un exemple per SDK: un proveïdor sobre un fitxer local xifrat amb AES-256-GCM, amb tests de càrrega, de fallada a l'arrencada quan falta un secret i de validació del contracte sense desxifrar res.",
    },
    validateReference: {
      tabAws: 'AWS SSM',
      tabAzure: 'Azure Key Vault',
      tabRbac: 'Azure RBAC',
      tabPolicy: "Polítiques d'accés",
      prereqTitle: 'Requisits previs',
      prereqItems: [
        "La CLI d'envilder. --offline està disponible des de la versió 0.18 i la comprovació d'existència dels secrets des de la 0.20. --envfile i --format json estan disponibles des de la 0.21, i --envfile compara els valors sense cap flag addicional des de la 0.22.",
        "Un fitxer de mapatge. Sense --offline, credencials del proveïdor i els permisos que es detallen a l'apartat Permisos.",
      ],
      synopsisTitle: 'Sinopsi',
      synopsisDesc:
        "Per defecte, validate comprova el fitxer de mapatge i després pregunta al proveïdor si existeix cada secret declarat. Amb --envfile també compara les claus d'un fitxer env local amb el fitxer de mapatge, i els seus valors amb els remots. Amb --offline només es llegeixen fitxers locals: no es crida cap proveïdor i no calen credencials del núvol. No mostra mai cap valor de secret.",
      optionsTitle: 'Opcions',
      thOption: 'Opció',
      thDescription: 'Descripció',
      optOffline:
        'Valida el fitxer de mapatge en local sense cridar el proveïdor',
      optEnvfile:
        "Compara les claus d'aquest fitxer env amb el fitxer de mapatge i, sense --offline, cada valor declarat amb el seu valor remot. No es llegeix si no s'indica",
      optFormat:
        'text (per defecte) per a una sortida llegible, o json per a un únic document JSON a stdout',
      optMap: 'Fitxer de mapatge a comprovar (per defecte: envilder.json)',
      optProvider: 'aws o azure. Substitueix $config.provider',
      optProfile: "Perfil d'AWS CLI. Substitueix $config.profile",
      optVault: "URL d'Azure Key Vault. Substitueix $config.vaultUrl",
      optionsNote:
        "Les opcions tenen els mateixos noms, valors per defecte i precedència que pull i exec: les opcions guanyen a $config, i una opció buida s'ignora. Posa-les després de validate; les que s'escriuen abans es rebutgen. Com a push, un valor buit de --envfile és un error.",
      optionsRejected:
        'Un --format que no sigui text ni json es rebutja abans de llegir cap fitxer o cridar cap proveïdor.',
      checksTitle: 'Què es comprova',
      mapTitle: 'El fitxer de mapatge (sempre)',
      mapDesc:
        "El fitxer de mapatge es comprova primer, amb els mateixos missatges que fan servir pull, push i exec. S'informa de cada problema, no només del primer, amb la clau que el causa ($config.profile, --vault-url, DB_URL...). Els missatges anomenen claus i tipus, mai valors mapats.",
      mapRules: [
        "El fitxer s'analitza com a JSON. Un error d'anàlisi indica la ruta i, quan l'analitzador la dona, la línia i la columna, però mai cita el text del voltant, perquè pot ser un secret enganxat al fitxer.",
        "El document compleix l'esquema publicat del fitxer de mapatge (map-file.v1.json): camps de $config coneguts, noms de variable vàlids i mapatges de tipus string.",
        'La configuració del proveïdor és coherent un cop aplicades les opcions: aws o azure, profile només amb aws, vaultUrl només amb azure, i azure té un vaultUrl.',
      ],
      mapNote:
        "Quan el fitxer de mapatge no és vàlid, validate s'atura aquí: no es crida cap proveïdor, amb --offline o sense.",
      remoteTitle: 'Les claus remotes (sense --offline)',
      remoteDesc:
        'Cada ruta de secret declarada al fitxer de mapatge es comprova al proveïdor. Envilder no fa servir ni mostra mai cap valor: a AWS, els paràmetres String poden arribar a la resposta, i es descarten. Una ruta a la qual apunten diverses variables es comprova una sola vegada. Cada variable rep un estat:',
      thStatus: 'Estat',
      thMeaning: 'Significat',
      statusExists: 'El secret existeix i la identitat el pot veure',
      statusMissing: 'El proveïdor ha respost que aquest secret no existeix',
      statusDenied:
        "La identitat no té permís per comprovar el secret, així que no se sap si existeix. Mai s'informa com a missing",
      statusAuth:
        "El proveïdor ha rebutjat les credencials, o no se n'ha trobat cap",
      statusError:
        'Qualsevol altra cosa, per exemple un proveïdor inaccessible o un nom de secret no vàlid',
      remoteSsoNote:
        "Les credencials d'AWS i les sessions SSO caducades s'informen amb el mateix missatge que pull i exec. En un terminal interactiu, una sessió SSO caducada ofereix executar aws sso login i després torna a provar.",
      envfileTitle: 'Les claus del fitxer env (amb --envfile)',
      envfileDesc:
        'Disponible des de la versió 0.21. El fitxer env es llegeix amb el mateix analitzador que fan servir pull i push, així que els comentaris, export, les cometes i els valors multilínia es comporten igual. Les seves claus es comparen amb les variables que declara el fitxer de mapatge, pel nom exacte, distingint majúscules i minúscules:',
      thFinding: 'Troballa',
      thEffect: 'Efecte',
      envMissing: 'Una variable declarada no és al fitxer env. Falla',
      envDuplicated: "Una clau s'assigna més d'una vegada. Falla",
      envUndeclared:
        'Una clau només és al fitxer env. Un avís que no canvia el codi de sortida',
      envfileNote:
        "KEY= amb un valor buit compta com a present, i un fitxer env inexistent falla amb Env file not found. Aquesta comprovació només llegeix fitxers locals, així que s'executa abans de cap crida al proveïdor i també amb --offline. Els valors no es comparen ni es mostren.",
      valuesTitle: 'Els valors del fitxer env (amb --envfile, sense --offline)',
      valuesDesc:
        "Per a cada variable declarada que és al fitxer env i existeix al proveïdor, el valor remot es llegeix com ho fa pull i es compara amb el local. Quan una clau es repeteix, es compara l'última assignació, tal com la carrega dotenv:",
      valMatches: 'Els dos valors són idèntics',
      valDiffers: 'Els dos valors no són idèntics. Falla',
      valUnreadable:
        "El secret existeix però el seu valor no s'ha pogut llegir, amb el motiu del proveïdor. Falla",
      valuesNote:
        "Cap dels dos valors es mostra mai, i cada valor remot es descarta just després de la comparació. Les variables que ja s'han informat com a absents no es llegeixen. Sense --envfile, o amb --offline, no es llegeix cap valor.",
      permTitle: 'Permisos',
      permDesc:
        "La comprovació d'existència fa servir una crida al proveïdor que pull no fa, així que la identitat necessita un permís més que per a un pull. --offline no necessita cap credencial.",
      permAwsDesc:
        "Les rutes es comproven amb GetParameters, deu per crida, amb WithDecryption: false: els paràmetres SecureString no es desxifren mai. És una acció d'IAM diferent de la ssm:GetParameter que fa servir pull, així que afegeix-la a la política, limitada a les mateixes rutes:",
      permAwsNote:
        "La comprovació d'existència no necessita el permís kms:Decrypt. --envfile llegeix els valors com pull, així que necessita el mateix accés a KMS que pull: kms:Decrypt sobre la clau de cada paràmetre SecureString xifrat amb una clau gestionada pel client. Amb kms:Decrypt, ssm:GetParameters també pot llegir valors desxifrats, així que limita'l a les mateixes rutes que ssm:GetParameter. Quan es denega una crida, cada ruta s'hi comprova per separat, així que access denied només s'informa per a les rutes que la identitat no pot llegir.",
      permAzureDesc:
        "Els noms dels secrets del vault es llisten una vegada (només metadades) i cada nom declarat, després de la conversió habitual de / a -, es compara amb aquesta llista sense distingir majúscules. Un secret desactivat s'informa com a missing, perquè pull no el pot llegir. Llistar requereix:",
      permAzureItems: [
        'Azure RBAC: Microsoft.KeyVault/vaults/secrets/readMetadata/action sobre el vault, inclòs als rols integrats Key Vault Secrets User i Key Vault Reader.',
        "Polítiques d'accés: el permís de secret List, a més de Get.",
      ],
      permAzureNote:
        'La llista cobreix tot el vault, així que una identitat sense aquest permís rep access denied per a cada clau, amb el motiu que retorna Key Vault.',
      permValuesNote:
        "--envfile també llegeix valors, així que necessita els mateixos permisos que un pull a més d'aquests.",
      outputTitle: 'Sortida',
      outputOkDesc: 'Tots els secrets existeixen (codi de sortida 0):',
      outputFailDesc:
        'Alguns secrets falten o no es poden comprovar (codi de sortida 1; el resum va a stderr):',
      outputOfflineDesc: 'Amb --offline:',
      outputEnvfileDesc: 'Amb --envfile=.env (codi de sortida 1):',
      outputEnvfileNote:
        'Quan totes les variables declarades són al fitxer env, el seu bloc acaba amb ✓ All 3 declared variables are in .env, i quan tots els valors comparats coincideixen, el bloc de valors acaba amb ✓ All 2 values match.',
      outputInvalidDesc: 'Un fitxer de mapatge no vàlid, a stderr:',
      jsonTitle: 'Sortida JSON (--format json)',
      jsonDesc:
        "Disponible des de la versió 0.21. Amb --format=json, validate escriu exactament un document JSON a stdout i res més, sigui quin sigui el resultat. Els logs, el bàner d'identitat d'AWS, els avisos, els errors i la sol·licitud d'inici de sessió SSO van a stderr, així que stdout es pot passar a jq o desar com a artefacte de CI. Els codis de sortida són els mateixos que amb la sortida de text. Els errors d'opcions com --format=yaml s'informen a stderr abans d'executar res, sense document.",
      thField: 'Camp',
      fieldValid: 'true exactament quan el codi de sortida és 0',
      fieldOffline: 'true amb --offline',
      fieldMapFile:
        "path, valid i errors (un { key, message } per problema, amb els mateixos missatges que la sortida de text). S'omet quan el fitxer de mapatge no s'ha pogut llegir",
      fieldKeys:
        "Una entrada per variable declarada, en l'ordre del fitxer de mapatge: name, provider, path, status i, quan el proveïdor en dona un, reason. status és exists, missing, access_denied, authentication_failed o provider_error. S'omet quan no s'han comprovat els secrets",
      fieldEnvFile:
        "S'omet sense --envfile. Si no, path, valid, keys (cada variable declarada amb status present o missing, i value matches, differs o unreadable sense --offline), duplicates ({ name, count }) i undeclared",
      fieldError:
        "{ message }, només quan l'execució s'ha aturat abans d'acabar totes les comprovacions (credencials caducades, un fitxer env inexistent, un inici de sessió SSO rebutjat). Les seccions completades abans continuen plenes",
      jsonNote:
        "El document no conté mai cap valor de secret, ni local ni remot, i cap camp és mai null: una secció que no aplica s'omet. Una secció pot guanyar camps en versions futures; els camps existents mantenen el seu significat.",
      exitTitle: 'Codis de sortida',
      thCode: 'Codi',
      exit0:
        'El fitxer de mapatge és vàlid; sense --offline, cada secret declarat existeix; amb --envfile, cada variable declarada és al fitxer env exactament una vegada i, sense --offline, coincideix amb el seu valor remot. Les claus que només són al fitxer env no el canvien',
      exit1:
        'Qualsevol altra cosa: fitxer de mapatge absent o no vàlid, opcions no vàlides, un secret que falta o no es pot comprovar, credencials absents o caducades, o un fitxer env que no existeix, no té una variable declarada, repeteix una clau o té un valor que difereix o no es pot comparar',
      ciTitle: 'A CI',
      ciDesc:
        "Executa la comprovació offline a cada pull request, també des de forks, perquè no necessita credencials del núvol. Executa la comprovació d'existència on el job tingui les mateixes credencials que un pull, més els permisos d'aquesta pàgina:",
      ciEnvExample:
        'Des de la versió 0.21, per comprovar sense credencials que un .env.example versionat declara cada variable, afegeix --offline --envfile=.env.example al primer pas.',
      ciJsonDesc:
        'Des de la versió 0.21, per conservar el resultat per a passos posteriors o altres eines, fes servir la sortida JSON. El pas continua fallant quan la validació falla:',
      ciNote:
        "validate surt amb 1 davant de qualsevol error, així que pot bloquejar un pas de desplegament abans que s'executi pull o envilder exec.",
      sdkTitle: 'Des dels SDK',
      sdkDesc:
        "Els SDK de .NET, Python i Node.js (versió 1.1 o posterior) executen la mateixa comprovació del fitxer de mapatge i d'existència de claus des del codi de l'aplicació, amb els mateixos estats, sense la comparació del fitxer env:",
      thSdk: 'SDK',
      thCheck: 'Comprovació que retorna un resultat',
      thLoad: 'Fer fallar la càrrega si no passa',
      sdkNote:
        'La validació del contracte és diferent de la validació de secrets: comprova el fitxer de mapatge i que cada secret existeix abans de carregar, mentre que la validació de secrets comprova que els valors ja resolts no siguin buits.',
      limitsTitle: 'Què no fa validate',
      limitsItems: [
        'No mostra mai valors de secrets, i només els llegeix amb --envfile, sense --offline.',
        'Amb --offline no comprova que els secrets existeixin ni que les credencials els puguin llegir.',
        'No corregeix el fitxer env: informa del que cal canviar.',
        'No comprova la forma dels valors (tipus, URL, longitud).',
      ],
      relatedTitle: 'Pàgines relacionades',
      relatedMap:
        'Referència del fitxer de mapatge: camps de $config i regles de validació',
      relatedPull: 'Mode pull: escriu els secrets en un fitxer .env',
      relatedExec:
        'Mode exec: executa una comanda amb els secrets al seu entorn',
      relatedGha: 'GitHub Action: carrega els secrets en un workflow amb OIDC',
      guideLink:
        'Guia completa de validate a GitHub: cada comprovació, missatge i camp JSON',
    },
    title: 'Docs Envilder: secrets amb AWS SSM i Azure Key Vault',
    description:
      "Aprèn a resoldre variables d'entorn des d'AWS SSM Parameter Store i Azure Key Vault amb la CLI, GitHub Action i SDKs de runtime d'Envilder.",

    backToHome: "← Tornar a l'inici",
    pageTitle: 'Documentació d’Envilder per a AWS SSM i Azure Key Vault',
    intro: 'Tot el que necessites per començar amb Envilder.',
    pages: {
      hub: {
        title: "Envilder docs: secrets d'AWS SSM i Key Vault a .env",
        description:
          "Guies per utilitzar Envilder amb AWS SSM Parameter Store, Azure Key Vault, la CLI, GitHub Action i SDKs de temps d'execució.",
        heading:
          "Envilder docs: carrega secrets d'AWS SSM i Azure Key Vault a .env, CI i apps",
        intro:
          "Tria una guia per configurar Envilder, resoldre secrets o carregar-los en temps d'execució.",
        breadcrumb: 'Documentació',
        navLabel: 'Documentació',
        cardTitle: "Documentació d'Envilder",
        cardSummary:
          'Troba guies de configuració, proveïdors, CLI, GitHub Action i SDKs.',
      },
      'ai-assistants': {
        title:
          "Configura Envilder amb un assistent d'IA: un missatge per enganxar",
        description:
          'Enganxa un missatge a Claude, ChatGPT, Copilot, Cursor, Gemini o un model obert: mapeja els secrets a envilder.json i els valors els poses tu.',
        heading: "Configura Envilder amb el teu assistent d'IA",
        intro:
          "Com fas que un assistent d'IA tregui els secrets del teu projecte? Enganxa el missatge d'aquesta pàgina al que ja fas servir, tant si és un assistent comercial com un model obert al teu ordinador. Ha de poder llegir una pàgina web, editar fitxers i executar una ordre. Fa la llista dels noms dels secrets, escriu envilder.json, el comprova amb Envilder i et dona les ordres que guarden els valors, perquè els escriguis tu i no a la conversa.",
        breadcrumb: "Assistents d'IA",
        navLabel: 'Configura-ho amb una IA',
        cardTitle: "Configura-ho amb el teu assistent d'IA",
        cardSummary:
          'Un missatge per enganxar a qualsevol assistent, què fa i què queda a les teves mans.',
      },
      'getting-started': {
        title:
          "Comença: d'AWS SSM o Azure Key Vault a una app en marxa en 5 minuts",
        description:
          "Instal·la la CLI d'Envilder, mapeja secrets a envilder.json i executa la teva app amb envilder exec: valors d'AWS SSM o Azure Key Vault, sense .env al disc.",
        heading: 'Comença en 5 minuts',
        intro:
          "Com fas arribar un secret d'AWS SSM Parameter Store o Azure Key Vault a una app en marxa? Instal·la la CLI d'Envilder, associa el secret a un nom de variable a l'envilder.json i arrenca l'app amb envilder exec, que passa el valor al procés sense escriure cap fitxer .env. Tot plegat porta uns cinc minuts quan les teves credencials del núvol ja funcionen.",
        breadcrumb: 'Comença',
        navLabel: 'Comença',
        cardTitle: 'Comença amb Envilder',
        cardSummary:
          'Instal·la la CLI, mapeja un secret i executa la teva app amb envilder exec, per a AWS SSM o Azure Key Vault.',
      },
      alternatives: {
        title: 'Envilder vs Doppler, Infisical, chamber, SOPS i dotenvx',
        description:
          "Compara Envilder amb Doppler, Infisical, chamber, SOPS i dotenvx: on viuen els valors dels secrets, el suport d'AWS SSM i Azure Key Vault, i quan encaixa cada eina.",
        heading:
          "Envilder comparat amb Doppler, Infisical, chamber, SOPS, dotenvx, varlock i la CLI d'1Password",
        intro:
          "Hi ha una alternativa de codi obert a Doppler o Infisical que usi AWS SSM o Azure Key Vault directament? Envilder és una CLI, una GitHub Action i uns SDK amb llicència MIT que llegeixen els secrets directament d'AWS SSM Parameter Store o d'Azure Key Vault, amb un fitxer de mapatge a Git que guarda noms i rutes, no valors. No és una caixa forta: Doppler i Infisical guarden ells mateixos els secrets i hi afegeixen un tauler, rotació i sincronitzacions, mentre que Envilder mapeja i resol els secrets que ja tens a la caixa forta que fas servir. Aquesta pàgina el compara amb ells i amb chamber, SOPS, dotenvx, varlock i la CLI d'1Password, i diu quan no triar Envilder.",
        breadcrumb: 'Alternatives',
        navLabel: 'Alternatives',
        cardTitle: 'Envilder i les seves alternatives',
        cardSummary:
          "Una comparació honesta amb Doppler, Infisical, chamber, SOPS, dotenvx, varlock i la CLI d'1Password, i quan no triar Envilder.",
      },
      'guide-ssm-to-env': {
        title: "Carrega paràmetres d'AWS SSM Parameter Store en un fitxer .env",
        description:
          "Utilitza AWS SSM Parameter Store com a cambra forta de secrets i carrega'l en un fitxer .env amb la CLI d'Envilder: política IAM, mapa envilder.json, entorns, mode exec i CI.",
        heading:
          "Carrega paràmetres d'AWS SSM Parameter Store en un fitxer .env",
        intro:
          "Com portes els paràmetres d'AWS SSM Parameter Store a un fitxer .env local sense escriure cap script a mà? Llista una sola vegada cada variable i la ruta del seu paràmetre a envilder.json i executa envilder: llegeix cada paràmetre, desxifra els valors SecureString i escriu un .env que, un cop llegit de nou, dona els mateixos valors.",
        breadcrumb: 'SSM a .env',
        navLabel: 'SSM a .env',
        cardTitle: 'Carrega paràmetres SSM en un .env',
        cardSummary:
          "Relaciona rutes d'SSM Parameter Store amb variables i escriu un .env, o prescindeix del fitxer amb envilder exec.",
      },
      'guide-azure-key-vault-to-env': {
        title: "Sincronitza secrets d'Azure Key Vault amb un fitxer .env local",
        description:
          "Envilder sincronitza secrets d'Azure Key Vault amb un fitxer .env local per a desenvolupament, o amb una ordre via envilder exec: az login, rols RBAC, noms de secret i envilder.json.",
        heading:
          "Sincronitza secrets d'Azure Key Vault amb un fitxer .env local",
        intro:
          "Quina eina pot sincronitzar secrets d'Azure Key Vault amb un fitxer .env local per a desenvolupament? Envilder, una CLI de codi obert: llista una sola vegada cada variable i el nom del seu secret de Key Vault a envilder.json, inicia sessió amb az login i executa envilder. Llegeix cada secret i escriu un .env que, un cop llegit de nou, dona els mateixos valors; o, amb envilder exec, inicia la teva ordre amb els secrets al seu entorn sense escriure cap fitxer. Els secrets es queden al teu vault: cap SaaS addicional, i Azure RBAC continua decidint qui els pot llegir.",
        breadcrumb: 'Key Vault a .env',
        navLabel: 'Key Vault a .env',
        cardTitle: 'Carrega secrets de Key Vault en un .env',
        cardSummary:
          "Relaciona secrets d'Azure Key Vault amb variables i escriu un .env, o prescindeix del fitxer amb envilder exec.",
      },
      'guide-github-actions-ssm': {
        title:
          "Carrega paràmetres d'AWS SSM com a variables d'entorn a GitHub Actions",
        description:
          "Injecta paràmetres d'AWS SSM Parameter Store com a variables d'entorn a GitHub Actions amb OIDC i l'Envilder Action: rol IAM, workflow, emmascarament als logs i errors habituals.",
        heading:
          "Carrega paràmetres d'AWS SSM com a variables d'entorn a GitHub Actions",
        intro:
          "Com injecto paràmetres d'AWS SSM com a variables d'entorn a GitHub Actions? Inicia la sessió del job a AWS amb OIDC de GitHub i executa l'Envilder Action després d'aquest pas amb la ruta del teu fitxer de mapa: llegeix cada paràmetre d'AWS SSM Parameter Store llistat a envilder.json, registra cada valor perquè s'emmascari als logs i els defineix com a variables d'entorn per a tots els passos següents del job. No cal desar cap clau d'accés d'AWS a GitHub, i Envilder no escriu cap fitxer .env en aquest mode.",
        breadcrumb: 'SSM a GitHub Actions',
        navLabel: 'SSM a GitHub Actions',
        cardTitle: 'Carrega paràmetres SSM a GitHub Actions',
        cardSummary:
          "Inicia sessió a AWS amb OIDC i exporta paràmetres SSM com a variables d'entorn als passos d'un job d'un workflow.",
      },
      'guide-dotnet-parameter-store': {
        title:
          "Carrega valors d'AWS SSM Parameter Store a la configuració de .NET",
        description:
          "Carrega valors d'AWS SSM Parameter Store a IConfiguration de .NET amb AddSystemsManager o l'SDK d'Envilder: configuració, política IAM, claus, recàrrega i quan triar cadascun.",
        heading:
          "Carrega valors d'AWS SSM Parameter Store a la configuració de .NET",
        intro:
          'Com carrego valors d\'AWS SSM Parameter Store a la configuració de .NET (IConfiguration)? Crida AddSystemsManager("/my-app/dev/") del paquet Amazon.Extensions.Configuration.SystemsManager per carregar tots els paràmetres sota un prefix de ruta, o llista cada variable i el nom del seu paràmetre a envilder.json i crida AddEnvilder del paquet NuGet Envilder. Tots dos posen els valors a IConfiguration, així que els llegeixes com config["Database:Password"]. Aquesta guia mostra tots dos i quan triar cadascun.',
        breadcrumb: '.NET i Parameter Store',
        navLabel: '.NET i Parameter Store',
        cardTitle: 'Carrega paràmetres SSM a la configuració de .NET',
        cardSummary:
          "Compara el proveïdor d'AWS (AddSystemsManager) amb l'SDK .NET d'Envilder per carregar valors de Parameter Store a IConfiguration.",
      },
      'guide-localstack-integration-tests': {
        title: 'Executa tests d’integració contra LocalStack sense fitxer .env',
        description:
          "Carrega paràmetres d'AWS SSM en tests d'integració sense fitxer .env: inicia LocalStack, sembra els paràmetres amb Envilder i executa npm test, dotnet test o pytest amb envilder exec, també al CI.",
        heading:
          'Executa tests d’integració contra LocalStack sense fitxer .env',
        intro:
          "Com puc carregar secrets d'AWS Parameter Store en tests d'integració sense fitxer .env? Executa l'ordre dels tests amb envilder exec contra LocalStack. Inicia LocalStack, sembra els paràmetres amb envilder --push, apunta-hi l'SDK d'AWS amb AWS_ENDPOINT_URL i credencials fictícies, i executa envilder exec -- seguit de npm test, dotnet test o pytest. Envilder llegeix cada paràmetre llistat en un fitxer de mapa del Parameter Store emulat per LocalStack i inicia els teus tests amb aquests valors com a variables d'entorn. No escriu cap fitxer .env, i si falta un paràmetre surt amb 125 sense executar ni un sol test.",
        breadcrumb: 'Tests amb LocalStack',
        navLabel: 'Tests amb LocalStack',
        cardTitle: 'Prova contra LocalStack sense .env',
        cardSummary:
          "Sembra paràmetres SSM a LocalStack i executa els tests d'integració amb envilder exec, en local i a GitHub Actions.",
      },
      'aws-ssm': {
        title: 'Utilitza Envilder amb AWS SSM Parameter Store',
        description:
          "AWS SSM Parameter Store pot fer de cambra forta de secrets i Envilder hi carrega. Configura les credencials AWS i els permisos IAM per a la CLI, l'Action i els SDKs.",
        heading: 'AWS SSM',
        intro:
          'Configura credencials, permisos IAM i un paràmetre de prova per a AWS SSM Parameter Store.',
        breadcrumb: 'AWS SSM',
        navLabel: 'AWS SSM',
        cardTitle: "Configuració d'AWS SSM",
        cardSummary:
          'Configura les credencials AWS i els permisos que necessita Envilder.',
      },
      'azure-key-vault': {
        title: 'Utilitza Envilder amb Azure Key Vault',
        description:
          "Configura l'autenticació Azure i l'accés a Key Vault per a Envilder.",
        heading: 'Azure Key Vault',
        intro:
          "Configura l'autenticació Azure, l'accés al vault i un secret de prova per a Azure Key Vault.",
        breadcrumb: 'Azure Key Vault',
        navLabel: 'Azure Key Vault',
        cardTitle: "Configuració d'Azure Key Vault",
        cardSummary:
          "Configura l'autenticació Azure i els permisos de Key Vault.",
      },
      'custom-provider': {
        title:
          "Proveïdor de secrets propi: connecta qualsevol magatzem o un fake de tests als SDKs d'Envilder",
        description:
          "Fes servir withSecretProvider als SDKs d'Envilder per a .NET, Python i Node.js per resoldre un fitxer de mapatge des del teu propi magatzem de secrets o un fake en memòria, amb validació del fitxer i del contracte.",
        heading: 'Proveïdor de secrets propi',
        intro:
          "Com pots fer servir Envilder amb un magatzem de secrets que no suporta, o provar el codi d'arrencada sense compte al núvol? Als SDKs, passa el teu propi proveïdor al builder. El fitxer de mapatge, la validació del contracte i la injecció funcionen igual que amb AWS SSM o Azure Key Vault.",
        breadcrumb: 'Proveïdor propi',
        navLabel: 'Proveïdor propi',
        cardTitle: 'Proveïdor propi (SDKs)',
        cardSummary:
          'Connecta el teu magatzem de secrets o un fake en memòria als SDKs.',
      },
      'map-file': {
        title:
          "Referència d'envilder.json: variables d'entorn i secrets al núvol",
        description:
          "Referència d'envilder.json: $config, proveïdors, perfils, URL del vault, precedència de les opcions, validació de noms i exemple amb diversos entorns.",
        heading: 'Referència del fitxer de mapatge',
        intro:
          "Què pot contenir l'envilder.json i com el llegeix Envilder? És un únic objecte JSON que associa noms de variables d'entorn a identificadors de secrets, amb un bloc $config opcional per al proveïdor, el perfil i la URL del vault. Les opcions de la CLI substitueixen $config camp a camp, i un nom o un proveïdor no vàlid atura l'execució abans de llegir cap secret.",
        breadcrumb: 'Fitxer de mapatge',
        navLabel: 'Fitxer de mapatge',
        cardTitle: 'Referència del fitxer de mapatge',
        cardSummary:
          'Tots els camps del fitxer, regles per proveïdor, precedència de les opcions i validació de noms.',
      },
      'cli-pull': {
        title:
          "Mode pull: escriu secrets d'AWS SSM o Azure Key Vault a un .env",
        description:
          "Referència del mode pull: opcions i valors per defecte, precedència de $config, sortida, secrets que falten, actualització d'un .env i errors habituals.",
        heading: 'Referència del mode pull',
        intro:
          "Què fa envilder quan l'executes sense --push ni exec? Llegeix envilder.json, obté cada secret mapat d'AWS SSM Parameter Store o Azure Key Vault i n'escriu els valors a .env. Un fitxer existent s'actualitza al seu lloc, les claus que el fitxer de mapatge no declara es queden com estan, i un secret que no existeix s'omet amb un avís.",
        breadcrumb: 'CLI pull',
        navLabel: 'CLI pull',
        cardTitle: 'Comanda CLI pull',
        cardSummary:
          'Genera un fitxer .env a partir dels secrets definits al fitxer de mapatge.',
      },
      'cli-push': {
        title:
          "Mode push: puja valors d'un .env o un secret a AWS SSM o Key Vault",
        description:
          "Referència del mode push: puja un .env o un sol secret amb --key, com s'actualitza envilder.json, SecureString, noms a Key Vault i errors habituals.",
        heading: 'Referència del mode push',
        intro:
          "Com deses secrets a AWS SSM Parameter Store o Azure Key Vault amb Envilder? envilder --push puja el valor del .env de cada variable que declara el fitxer de mapatge, i --key i --secret-path pugen un sol secret sense fitxer .env: Envilder demana el valor sense mostrar-lo. El push d'un sol secret també registra el mapatge a envilder.json, perquè envilder i envilder exec el puguin llegir de seguida.",
        breadcrumb: 'CLI push',
        navLabel: 'CLI push',
        cardTitle: 'Comanda CLI push',
        cardSummary: 'Puja un fitxer .env mapat o un secret al proveïdor.',
      },
      'cli-exec': {
        title:
          "envilder exec: executa una comanda amb secrets d'AWS SSM o Key Vault",
        description:
          "Referència d'envilder exec: el separador --, opcions rebutjades, codi de sortida 125, entorn i Windows, recuperació d'SSO, senyals i ús a la CI.",
        heading: "Referència d'envilder exec",
        intro:
          "Com executes una comanda amb secrets d'AWS SSM o Azure Key Vault sense escriure cap fitxer .env? envilder exec resol tots els secrets del fitxer de mapatge i inicia la comanda amb aquests valors afegits al seu entorn. Si algun secret no es pot resoldre, la comanda no s'inicia i Envilder surt amb 125; si no, surt amb el codi de la teva comanda.",
        breadcrumb: 'CLI exec',
        navLabel: 'CLI exec',
        cardTitle: 'Comanda CLI exec',
        cardSummary:
          'Inicia una comanda amb els secrets mapats en memòria, sense fitxer .env.',
      },
      'cli-validate': {
        title:
          "envilder validate: comprova un fitxer de mapatge i els seus secrets d'AWS SSM o Azure Key Vault",
        description:
          "Referència d'envilder validate: comprovacions del fitxer de mapatge, --offline, estats de les claus remotes, --envfile, sortida JSON, codis de sortida i els permisos d'IAM i Key Vault que necessita.",
        heading: "Referència d'envilder validate",
        intro:
          "Com saps que un fitxer de mapatge funcionarà abans d'un pull, un desplegament o envilder exec? envilder validate comprova que el fitxer de mapatge és vàlid i que cada secret declarat existeix a AWS SSM o Azure Key Vault, i pot comparar-hi un fitxer .env local. No mostra mai cap valor de secret i surt amb 1 quan alguna cosa falla, així que encaixa com a pas de CI.",
        breadcrumb: 'CLI validate',
        navLabel: 'CLI validate',
        cardTitle: 'Comanda validate de la CLI',
        cardSummary:
          'Comprova el fitxer de mapatge i que cada secret existeix, sense mostrar valors.',
      },
      'github-action': {
        title: "Carrega secrets d'AWS SSM i Azure Key Vault a GitHub Actions",
        description:
          "Carrega secrets d'AWS SSM Parameter Store o Azure Key Vault als jobs de GitHub Actions amb OIDC, sense fitxer .env: permisos IAM i RBAC mínims, workflows complets i errors de credencials.",
        heading: "Carrega secrets d'AWS SSM i Azure Key Vault a GitHub Actions",
        intro:
          "Com fas servir secrets d'AWS SSM Parameter Store o Azure Key Vault en un job de GitHub Actions sense copiar-los a GitHub Secrets? Autentica el job amb OIDC i deixa que l'Action d'Envilder llegeixi el teu envilder.json versionat i exporti els secrets als passos següents.",
        breadcrumb: 'GitHub Action',
        navLabel: 'GitHub Action',
        cardTitle: 'Guia de GitHub Action',
        cardSummary: "Configura l'acció per a AWS, Azure i diversos entorns.",
      },
      'sdk-dotnet': {
        title: "SDK .NET d'Envilder",
        description:
          "SDK .NET d'Envilder: carrega secrets d'AWS SSM o Azure Key Vault a IConfiguration o DI d'ASP.NET Core, amb IAM i RBAC mínims, precedència d'appsettings i errors.",
        heading: 'SDK .NET',
        intro:
          'Carrega secrets directament en una aplicació .NET en iniciar-se.',
        breadcrumb: 'SDK .NET',
        navLabel: 'SDK .NET',
        cardTitle: "Guia de l'SDK .NET",
        cardSummary: "Instal·la i utilitza l'SDK de temps d'execució .NET.",
      },
      'sdk-python': {
        title: "SDK Python d'Envilder",
        description:
          "Carrega secrets de fitxers de mapatge d'Envilder en aplicacions Python.",
        heading: 'SDK Python',
        intro:
          'Carrega secrets directament en una aplicació Python en iniciar-se.',
        breadcrumb: 'SDK Python',
        navLabel: 'SDK Python',
        cardTitle: "Guia de l'SDK Python",
        cardSummary: "Instal·la i utilitza l'SDK de temps d'execució Python.",
      },
      'sdk-nodejs': {
        title: "SDK Node.js d'Envilder",
        description:
          "Carrega secrets de fitxers de mapatge d'Envilder en aplicacions Node.js.",
        heading: 'SDK Node.js',
        intro:
          'Carrega secrets directament en una aplicació Node.js en iniciar-se.',
        breadcrumb: 'SDK Node.js',
        navLabel: 'SDK Node.js',
        cardTitle: "Guia de l'SDK Node.js",
        cardSummary: "Instal·la i utilitza l'SDK de temps d'execució Node.js.",
      },
      'guide-ai-coding-agents-env': {
        title:
          'Evita que els agents de programació amb IA llegeixin el teu .env | Envilder',
        description:
          "Qualsevol agent de programació amb IA del teu repositori pot llegir un fitxer .env. Executa l'aplicació amb envilder exec perquè els secrets només existeixin al procés fill, i afegeix regles de denegació a cada agent.",
        heading:
          'Com evitar que els agents de programació amb IA llegeixin el teu .env',
        intro:
          "Com evito que un agent de programació amb IA llegeixi els meus secrets? No els guardis en un fitxer .env: executa l'aplicació amb envilder exec -- <ordre>, perquè Envilder llegeixi els valors d'AWS SSM Parameter Store o d'Azure Key Vault i els passi només a l'entorn del procés que inicia. Després afegeix una regla de denegació per als fitxers .env a cada agent que facis servir. Això redueix l'exposició accidental; no és un sandbox, perquè un agent amb accés a la shell i a les teves credencials del núvol encara pot obtenir els secrets pel seu compte.",
        breadcrumb: 'Agents de programació amb IA i .env',
        navLabel: 'Agents amb IA i .env',
        cardTitle: 'Mantén els agents amb IA lluny del .env',
        cardSummary:
          'Executa les aplicacions amb envilder exec perquè no quedi cap fitxer de secrets al disc, i afegeix regles de denegació per a Claude Code, Gemini CLI i GitHub Copilot.',
      },
      security: {
        title:
          'Seguretat a Envilder: gestió de secrets, permisos i notificació',
        description:
          "Com gestiona Envilder els secrets: sense servidor propi, els valors van d'AWS SSM o Azure Key Vault al teu procés, què escriu pull al disc, permisos mínims i com notificar una vulnerabilitat.",
        heading: 'Seguretat',
        intro:
          "Com gestiona Envilder els meus secrets? Envilder s'executa a la teva màquina o al runner de CI i no té cap servidor propi: els valors viatgen d'AWS SSM Parameter Store o Azure Key Vault a través de l'SDK oficial del proveïdor fins al teu procés, o a un fitxer .env si fas servir pull. Aquesta pàgina explica què s'escriu al disc, quins permisos necessita Envilder, de què no et protegeix i com notificar una vulnerabilitat en privat.",
        breadcrumb: 'Seguretat',
        navLabel: 'Seguretat',
        cardTitle: 'Model de seguretat',
        cardSummary:
          "On van els valors dels secrets, què s'escriu al disc, permisos mínims d'IAM i Key Vault, i com notificar una vulnerabilitat.",
      },
      'troubleshoot-sso-session-expired': {
        title:
          "SsoSessionExpired: soluciona una sessió d'AWS SSO caducada a Envilder",
        description:
          "Envilder s'atura amb SsoSessionExpired quan la sessió d'AWS SSO del teu perfil ha caducat. Executa aws sso login amb aquest perfil i torna a executar l'ordre. Missatges exactes, causes i notes per a CI.",
        heading: "SsoSessionExpired: sessió d'AWS SSO caducada",
        intro:
          "Envilder s'atura amb SsoSessionExpired quan la sessió d'AWS SSO del perfil que fa servir ha caducat o no es pot carregar, i per tant no pot cridar AWS SSM Parameter Store. Executa aws sso login --profile <nom> amb aquest mateix perfil i torna a executar l'ordre d'Envilder; en un terminal interactiu, Envilder s'ofereix a fer l'inici de sessió per tu.",
        breadcrumb: 'SsoSessionExpired',
        navLabel: 'SsoSessionExpired',
        cardTitle: 'Soluciona SsoSessionExpired',
        cardSummary:
          "La sessió d'AWS SSO del teu perfil ha caducat. Torna a iniciar sessió amb aws sso login i executa Envilder de nou.",
      },
      'troubleshoot-parameter-not-found': {
        title:
          "ParameterNotFound: soluciona un paràmetre d'AWS SSM que falta a Envilder",
        description:
          'Envilder informa de secret not found quan AWS SSM retorna ParameterNotFound. Comprova el camí, la regió i el compte, i corregeix el fitxer de mapa o crea el paràmetre amb envilder --push.',
        heading: 'ParameterNotFound: el paràmetre de SSM no existeix',
        intro:
          "ParameterNotFound és l'error que retorna AWS SSM Parameter Store quan no hi ha cap paràmetre amb el nom del teu fitxer de mapa d'Envilder, al compte i la regió que Envilder crida; Envilder el mostra com a secret not found. Comprova el nom, la regió i el compte a la sortida d'Envilder, i després corregeix l'entrada del fitxer de mapa o crea el paràmetre amb envilder --push.",
        breadcrumb: 'ParameterNotFound',
        navLabel: 'ParameterNotFound',
        cardTitle: 'Soluciona ParameterNotFound',
        cardSummary:
          'El camí del fitxer de mapa no existeix en aquesta regió o compte. Troba la diferència i corregeix-la.',
      },
      'troubleshoot-ssm-access-denied': {
        title:
          "AccessDeniedException a ssm:GetParameter: corregeix l'IAM per a Envilder",
        description:
          "Envilder falla amb not authorized to perform: ssm:GetParameter quan la identitat d'IAM no té cap política per al paràmetre. Política d'IAM mínima, notes sobre KMS i rols d'Azure Key Vault.",
        heading: 'AccessDeniedException: sense permís per a ssm:GetParameter',
        intro:
          "AccessDeniedException vol dir que AWS ha rebutjat la crida a ssm:GetParameter que ha fet Envilder, perquè la identitat d'IAM amb què s'executa no té cap política que la permeti sobre aquest paràmetre. Adjunta una política que permeti ssm:GetParameter sobre els camins del teu fitxer de mapa, més kms:Decrypt si un SecureString fa servir una clau de KMS gestionada pel client, i torna a executar Envilder.",
        breadcrumb: 'AccessDeniedException',
        navLabel: 'AccessDeniedException',
        cardTitle: 'Soluciona AccessDeniedException',
        cardSummary:
          "La identitat no pot llegir el paràmetre. Concedeix ssm:GetParameter sobre l'ARN correcte, i kms:Decrypt quan calgui.",
      },
    },
    breadcrumbLabel: "Fil d'Ariadna",
    breadcrumbHome: 'Inici',
    breadcrumbDocs: 'Documentació',
    navigationLabel: 'Navegació de documentació',
    mobileNavigation: 'Tria una pàgina de documentació',
    anchorLabel: 'Enllaç a aquesta secció',
    navGettingStarted: 'Comença',
    navTroubleshooting: 'Resolució de problemes',
    troubleshooting: {
      messageTitle: "El missatge d'error",
      causesTitle: 'Causes',
      fixTitle: 'Solució',
      verifyTitle: 'Comprova la solució',
      thSdk: 'SDK',
      thMessage: 'Missatge',
      relatedTitle: 'Documentació relacionada',
      sso: {
        messageDesc:
          "La CLI mostra aquest bloc a stderr quan l'SDK d'AWS no pot carregar ni renovar el token SSO del perfil en ús. Aquí el perfil és dev:",
        messageNoProfile:
          "Sense un perfil amb nom, la segona línia diu Your AWS SSO session ran out of lives. i l'ordre suggerida és aws sso login. envilder (pull) surt amb 1 i envilder exec surt amb 125 sense iniciar la teva ordre.",
        sdkDesc:
          "Els SDK d'execució llancen un error tipat amb el mateix significat, de manera que el pots capturar i mostrar l'ordre d'inici de sessió:",
        causes: [
          "La sessió SSO s'ha acabat. La seva durada es defineix a IAM Identity Center, així que caduca amb un calendari que no controles des d'Envilder.",
          "No has executat mai aws sso login per a aquest perfil en aquesta màquina, o s'ha esborrat el token desat a ~/.aws/sso/cache.",
          'Envilder fa servir un perfil diferent del perfil amb què has iniciat sessió. El perfil surt de --profile, després de "profile" al $config del fitxer de mapa, i després de la cadena de credencials per defecte d\'AWS (que llegeix AWS_PROFILE).',
          "L'error de l'SDK que hi ha al darrere: TokenProviderError a la CLI i a l'SDK de Node.js; TokenRetrievalError, UnauthorizedSSOTokenError o SSOTokenLoadError a l'SDK de Python; UnauthorizedClientException o InvalidGrantException a l'SDK de .NET.",
        ],
        fixLoginDesc:
          "Torna a iniciar sessió amb el mateix perfil que fa servir Envilder i executa de nou la mateixa ordre d'Envilder:",
        fixPromptDesc:
          'Envilder pregunta abans de rendir-se quan pot parlar amb tu: el mode pull (envilder --map) necessita que stdin i stdout siguin un terminal, envilder exec necessita stdin i stderr (per tant, encara pregunta quan stdout està redirigit). Respon y i executa aws sso login per tu, i després ho torna a provar una vegada:',
        fixPromptNotes: [
          'Si respons que no, mostra Skipped. Run the command above when ready, then re-run envilder. i surt amb 1.',
          "Si l'AWS CLI no està instal·lada, mostra The AWS CLI was not found on your PATH. Install it, then run the command above.",
          "Si l'inici de sessió falla o es cancel·la, mostra Login did not complete. Try again, then re-run envilder.",
          'A CI, o quan aquests fluxos no són un terminal, no hi ha pregunta: Envilder mostra el bloc anterior i surt.',
        ],
        profileFlagComment: 'Passa el perfil per a una execució',
        profileMapComment: 'O desa-ho al fitxer de mapa',
        fixProfileDesc:
          "Si has iniciat sessió i l'error continua, probablement Envilder llegeix un altre perfil. Passa'l explícitament, o defineix-lo una vegada al fitxer de mapa:",
        verifyDesc:
          "Comprova que el perfil té una sessió vàlida abans d'executar Envilder. Aquesta ordre mostra el compte i el rol; amb una sessió caducada falla de la mateixa manera:",
        ciTitle: 'A CI: no facis servir SSO',
        ciDesc:
          "SSO és un inici de sessió interactiu per a persones. Una pipeline no pot respondre la petició del navegador, així que l'error torna cada vegada que el token caduca. A GitHub Actions, assumeix un rol d'IAM amb OIDC, perquè cada execució rebi credencials de curta durada sense cap clau desada.",
        ciLink: 'Carrega secrets de SSM a GitHub Actions amb OIDC',
        expiredTitle: "Un error semblant: credencials d'AWS caducades",
        expiredDesc:
          "Amb credencials temporals que no són SSO (per exemple, claus d'un rol assumit exportades a l'entorn), el bloc diu GAME OVER seguit de AWS credentials expired i Your security token ran out of time. La solució és renovar aquestes credencials; per a un perfil SSO, aws sso login.",
        relatedStart: "Primers passos: credencials d'AWS i primera execució",
        relatedAws: 'Proveïdor AWS SSM: perfils, regió i IAM',
        relatedPull: "Referència d'envilder (pull): errors i codis de sortida",
        relatedExec: "Referència d'envilder exec: codi de sortida 125",
      },
      notFound: {
        messagePullDesc:
          "envilder (pull) no s'atura per un paràmetre que falta. Mostra un avís per a aquesta variable, escriu les altres i manté el valor que ja tenia el fitxer .env:",
        messagePullNote:
          "El camí apareix emmascarat: només se'n mostren els 3 últims caràcters. Un paràmetre que existeix però és buit es mostra com a no value found, i s'omet de la mateixa manera.",
        messageExecDesc:
          'envilder exec falla de manera tancada: no inicia la teva ordre amb un conjunt de secrets incomplet, i surt amb 125:',
        messageValidateDesc:
          'envilder validate marca la variable com a missing, amb el camí complet:',
        messageCliDesc:
          "L'AWS CLI mostra l'error amb el seu nom d'AWS, cosa útil per reproduir-lo fora d'Envilder:",
        causes: [
          'Un error tipogràfic al camí, o falta la barra inicial. Els noms de paràmetre distingeixen majúscules: /my-app/dev/Stripe-Key i /my-app/dev/stripe-key són paràmetres diferents.',
          "El paràmetre existeix en una altra regió. Envilder agafa la regió d'AWS_REGION, després d'AWS_DEFAULT_REGION, després del perfil, i si no, fa servir us-east-1. La regió en ús apareix a la línia d'identitat d'AWS.",
          'El paràmetre existeix en un altre compte: el perfil o les credencials apunten a un compte diferent del compte on el vas crear. El compte surt a la mateixa línia.',
          "El paràmetre no s'ha creat mai, o s'ha esborrat.",
        ],
        fixCompareDesc:
          'Llegeix el compte i la regió de la primera línia que mostra Envilder, i demana a SSM el mateix nom amb el mateix perfil i la mateixa regió:',
        verifySameRegionComment: 'Si has creat el paràmetre a eu-west-1',
        verifyOtherRegionComment: "Si has passat l'execució a us-east-1",
        findRegionComment: 'Busca el mateix nom en una altra regió',
        fixRegionDesc:
          "Si el paràmetre apareix en una altra regió, defineix la regió per a l'execució (o al perfil) i torna a executar Envilder:",
        fixCreateDesc:
          "Si el paràmetre no existeix, crea'l amb Envilder. Demana el valor, escriu el paràmetre i registra l'entrada al fitxer de mapa, perquè la propera execució el resolgui:",
        fixCreateNote:
          "Envilder demana el valor al terminal sense mostrar-lo (CLI 0.23 o posterior). En canvi, un valor passat amb --value és un argument de la línia d'ordres: queda a l'historial de la shell i és visible a la llista de processos mentre s'executa l'ordre. Fes servir --value per a valors de prova. Per a secrets reals, escriu el valor quan Envilder te'l demani, puja'ls des d'un fitxer .env amb envilder --push i esborra el fitxer després, o crea el paràmetre des de la consola d'AWS.",
        fixMapDesc:
          "Si el camí del fitxer de mapa és incorrecte, corregeix l'entrada. La clau és el nom de la variable i el valor és el camí complet de SSM:",
        verifyDesc:
          "Comprova totes les entrades del fitxer de mapa d'una vegada. Envilder surt amb 1 si en falta alguna:",
        azureTitle: 'Azure Key Vault',
        azureDesc:
          'Amb --provider=azure, un secret que no existeix al vault (HTTP 404) es mostra amb els mateixos missatges de not found. Comprova el nom del secret i la URL del vault a $config.vaultUrl o --vault-url.',
        relatedPull:
          "Referència d'envilder (pull): secrets que falten i regles de fusió",
        relatedPush: 'envilder --push: crea o actualitza un paràmetre',
        relatedMap: 'Referència del fitxer de mapa: camins i $config',
        relatedValidate: "envilder validate: comprova el mapa abans d'executar",
      },
      denied: {
        messageDesc:
          'Envilder mostra el missatge que retorna AWS sota WHY?. La identitat pot autenticar-se, però cap política li permet llegir aquest paràmetre:',
        messageCliDesc:
          "L'SDK d'AWS ho llança com a AccessDeniedException. L'AWS CLI mostra aquest nom, així que pots reproduir l'error amb el mateix perfil:",
        messageBehaviour: [
          "envilder (pull) s'atura abans d'escriure res: el fitxer .env queda intacte, i el codi de sortida és 1.",
          'envilder exec no inicia la teva ordre i surt amb 125.',
          "L'ARN del missatge t'indica el compte, la regió i el paràmetre exacte que s'ha rebutjat.",
        ],
        causes: [
          "La política del rol o de l'usuari no permet ssm:GetParameter de cap manera. Envilder llegeix cada nom amb GetParameter, així que ssm:GetParametersByPath sol no n'hi ha prou.",
          "El Resource de la política no coincideix: un altre prefix de camí, una altra regió o un altre compte a l'ARN.",
          'Un Deny explícit guanya a qualsevol Allow: revisa els permission boundaries, les polítiques de sessió i les service control policies. Llavors el missatge diu with an explicit deny en lloc de because no identity-based policy allows the ssm:GetParameter action.',
          'El paràmetre és un SecureString xifrat amb una clau de KMS gestionada pel client, i la identitat o la política de la clau no permeten kms:Decrypt. Llavors el missatge esmenta kms:Decrypt en lloc de ssm:GetParameter.',
        ],
        fixPolicyDesc:
          "Permet ssm:GetParameter sobre els camins que fa servir el teu fitxer de mapa, i res més. Fes servir el compte, la regió i el prefix de camí de l'ARN del missatge:",
        fixPolicyNote:
          "L'asterisc final cobreix tots els paràmetres sota /my-app/dev/. Els paràmetres xifrats amb la clau per defecte aws/ssm no necessiten res més.",
        fixKmsDesc:
          "Si un paràmetre fa servir una clau de KMS gestionada pel client, permet també kms:Decrypt sobre aquesta clau, i assegura't que la política de la clau deixa fer-la servir a aquesta identitat:",
        fixAttachDesc:
          "Adjunta la política al rol o a l'usuari amb què s'executa Envilder. Per exemple, com a política inline d'un rol:",
        fixValidateDesc:
          'envilder validate llegeix els noms amb GetParameters, així que per executar-lo permet també ssm:GetParameters sobre el mateix ARN. envilder --push necessita ssm:PutParameter.',
        verifyDesc:
          "Els canvis d'IAM són eventualment consistents i poden tardar una mica a aplicar-se. Després executa la mateixa crida de l'AWS CLI; quan mostri el paràmetre, torna a executar Envilder:",
        azureTitle: 'Azure Key Vault',
        azureDesc:
          "A Azure, Envilder mostra el missatge de l'SDK d'Azure tal com arriba, així que el text depèn del vault. La identitat necessita permís per obtenir secrets. Amb Azure RBAC, assigna el rol Key Vault Secrets User sobre el vault:",
        azureRbacDesc:
          'Comprova quin model fa servir el vault amb az keyvault show (true vol dir RBAC):',
        azurePolicyDesc:
          "Amb les antigues polítiques d'accés, concedeix get sobre els secrets a la identitat:",
        relatedAws: "Proveïdor AWS SSM: credencials, regió i política d'IAM",
        relatedGha: 'GitHub Actions amb OIDC: un rol de només lectura per a CI',
        relatedPull: "Referència d'envilder (pull): errors i codis de sortida",
        relatedSecurity: 'Seguretat: permisos mínims',
      },
    },
    securityPage: {
      modelTitle: "Sense servidor d'Envilder",
      modelItems: [
        "Envilder és una CLI, una GitHub Action i SDK d'execució per a .NET, Python i Node.js. No hi ha cap servei, compte ni API d'Envilder pel mig.",
        "Els valors dels secrets es llegeixen d'AWS SSM Parameter Store o Azure Key Vault amb els SDK oficials d'AWS i d'Azure, per les seves connexions TLS, amb credencials que ja existeixen a la màquina.",
        "La CLI no fa cap altra crida de xarxa: ni telemetria, ni comprovació d'actualitzacions, ni analítica.",
        'El fitxer de mapa (envilder.json) conté noms de variables i camins de paràmetres, mai valors, així que es pot fer commit.',
      ],
      flowTitle: 'On van els valors',
      flowDesc:
        'Cada mode decideix on acaben els valors resolts. Tria el que deixi menys còpies:',
      flowExec:
        "envilder exec -- <ordre>: els valors es passen a l'entorn del procés que inicia Envilder, i enlloc més. Exec no llegeix ni escriu mai cap fitxer .env; --envfile es rebutja. L'ordre s'inicia sense shell, i els valors desapareixen quan el procés acaba.",
      flowPull:
        "envilder (pull): els valors s'escriuen en text pla en un fitxer .env, fusionats amb les línies que ja tenia el fitxer.",
      flowGha:
        "GitHub Action: cada valor s'emmascara al registre amb ::add-mask::. En el mode per defecte d'entorn del job, els valors s'afegeixen al fitxer GITHUB_ENV del runner, al seu directori temporal, i arriben als passos següents del job; el runner descarta aquest fitxer quan acaba el job. Amb env-file, l'acció escriu un fitxer .env al camí que triïs, que es queda al runner com qualsevol altre fitxer (sota runner.temp, el runner el buida en acabar el job).",
      flowSdk:
        "SDK: la teva aplicació carrega els valors a memòria i, opcionalment, els injecta a les seves variables d'entorn.",
      diskTitle: 'Què escriu envilder (pull) al disc',
      diskDesc:
        "Pull escriu valors de secrets en un fitxer .env a la teva màquina, i aquest fitxer sobreviu a l'ordre. (La GitHub Action també escriu fitxers, però al runner, com s'explica més amunt.) Això té conseqüències:",
      diskItems: [
        'El fitxer .env és text pla, creat amb els permisos per defecte del teu usuari. Envilder no el xifra.',
        "Qualsevol procés que s'executi amb el teu usuari el pot llegir: editors, eines de compilació, extensions i agents de programació amb IA.",
        "El fitxer es queda quan l'ordre acaba. Envilder no esborra mai cap línia, així que els valors antics es queden fins que els eliminis.",
        'Les còpies de seguretat, les carpetes sincronitzades i un commit fet per error en guarden còpies que no pots recuperar.',
      ],
      diskGitignoreDesc:
        "Si fas servir pull, mantén el fitxer fora de git i esborra'l quan acabis. El patró .env no coincideix amb .env.prod, així que llista cada fitxer:",
      logsTitle: 'Què mostra Envilder',
      logsItems: [
        'Els valors no es mostren mai. Els valors emmascarats només mostren els 3 últims caràcters quan en tenen més de 10, i res en cas contrari.',
        "Els camins dels paràmetres també s'emmascaren als avisos, excepte a envilder validate, que els mostra per ajudar-te a corregir el mapa.",
        'Els noms de variable només admeten lletres, dígits, guió baix, punt, barra i guió, de manera que un fitxer de mapa no pot injectar línies extra al fitxer .env.',
      ],
      permsTitle: 'Permisos mínims',
      permsAwsDesc:
        "Envilder llegeix els noms d'un en un amb GetParameter. Una identitat de només lectura necessita ssm:GetParameter sobre els camins que fa servir, res més:",
      permsKmsNote:
        'Afegeix kms:Decrypt sobre la clau només per als paràmetres SecureString xifrats amb una clau de KMS gestionada pel client. envilder validate també necessita ssm:GetParameters.',
      permsAzureDesc:
        "A Azure Key Vault, la identitat necessita el permís get sobre els secrets: el rol Key Vault Secrets User amb Azure RBAC, o una política d'accés amb get.",
      permsPushNote:
        'Només envilder --push escriu: ssm:PutParameter a AWS, o set a Azure. Fes-lo servir amb una identitat diferent de la que fan servir les aplicacions i CI per llegir.',
      limitsTitle: 'De què no et protegeix Envilder',
      limitsDesc:
        'Envilder controla com arriben els secrets al teu procés. No controla què passa al voltant:',
      limitsItems: [
        "El procés fill: un cop un valor és al seu entorn, l'ordre el pot registrar, escriure o enviar a qualsevol lloc.",
        "Altres processos que s'executen amb el mateix usuari, que en alguns sistemes poden llegir l'entorn d'un procés, i en tots poden llegir el fitxer .env.",
        "Un fitxer de mapa maliciós: decideix quins camins es llegeixen i quins noms de variable els reben. Revisa'n els canvis com si fossin codi.",
        'Una màquina, un runner de CI o un compte del núvol compromesos. Qui tingui les credencials pot llegir els secrets sense Envilder.',
      ],
      reportTitle: 'Notifica una vulnerabilitat',
      reportDesc:
        "No obris una issue pública per a un problema de seguretat. Notifica'l en privat:",
      reportAdvisory: 'Obre un avís de seguretat privat a GitHub (preferit)',
      reportEmail:
        "O envia un correu a mac.albert@gmail.com amb l'assumpte [SECURITY] Envilder - seguit d'una descripció breu.",
      reportItems: [
        'Una descripció del problema i del seu impacte.',
        'Els passos per reproduir-lo, i una prova de concepte si en tens.',
        'La versió afectada, i una proposta de solució si en tens.',
      ],
      reportNote:
        "Envilder el manté una sola persona. Les notificacions es confirmen en un termini de 14 dies, i només l'última versió rep correccions de seguretat.",
      reportPolicyLink: 'Política de seguretat completa (SECURITY.md)',
      relatedTitle: 'Documentació relacionada',
      relatedExec: 'envilder exec: executa una ordre sense fitxer .env',
      relatedPull: 'envilder (pull): què conté el fitxer .env',
      relatedAws: "Proveïdor AWS SSM: política d'IAM",
      relatedAzure: "Proveïdor Azure Key Vault: RBAC i polítiques d'accés",
      relatedAgents:
        'Evita que els agents de programació amb IA llegeixin el teu .env',
      relatedAssurance: 'Cas de garantia de seguretat',
    },
    plainText: 'Text pla per a la IA (en anglès)',
    aiSetup: {
      messageTitle: '1. Enganxa aquest missatge',
      messageDesc: "Obre el projecte a l'assistent i envia-li això:",
      messageNote:
        "L'assistent no pot obrir pàgines web? Obre tu envilder.com/llms.txt i enganxa'n el contingut abans del missatge.",
      stepsTitle: '2. Què passa després',
      thStep: 'Pas',
      thWho: 'Qui',
      thCommand: 'Ordre o fitxer',
      steps: [
        {
          step: 'Fer la llista dels noms dels secrets que fa servir el codi',
          who: 'La IA',
          command: 'El teu codi',
        },
        {
          step: 'Escriure cada nom i la seva ruta',
          who: 'La IA',
          command: 'envilder.json',
        },
        {
          step: 'Comprovar el fitxer, sense credencials',
          who: 'La IA',
          command: 'npx envilder validate --offline',
        },
        {
          step: 'Guardar cada secret que falti. Envilder demana el valor i no el mostra',
          who: 'Tu',
          command:
            'npx envilder --push --key=STRIPE_API_KEY --secret-path=/my-app/dev/stripe-api-key',
        },
        {
          step: 'Comprovar que tots els secrets existeixen, sense mostrar valors',
          who: 'Tu',
          command: 'npx envilder validate',
        },
        {
          step: "Engegar l'app. La IA també canvia els scripts i el README perquè es faci així",
          who: 'Tu o la IA',
          command: 'npx envilder exec -- npm start',
        },
      ],
      stepsPath:
        "A l'ordre de push, --secret-path ha de ser exactament el valor que envilder.json té per a aquella clau. L'exemple és per a AWS. Per a un secret a Azure Key Vault:",
      stepsNote:
        "Necessites Node.js 22.12 o posterior i unes credencials d'AWS o Azure que funcionin al teu ordinador.",
      stepsLinks: 'Encara no tens les credencials a punt?',
      stepsAws: 'Configura AWS',
      stepsAzure: 'Configura Azure',
      tasksTitle: 'Quina ordre per a cada feina',
      thTask: 'Què vols fer',
      tasks: [
        {
          task: 'Afegir una clau nova, per exemple de Stripe o OpenAI',
          command:
            'npx envilder --push --key=STRIPE_API_KEY --secret-path=/my-app/dev/stripe-api-key',
        },
        {
          task: "Que una persona nova de l'equip engegui l'app, quan ja pot llegir els secrets a AWS o Azure",
          command: 'npx envilder exec -- npm start',
        },
        {
          task: "Engegar l'app sense fitxer .env",
          command: 'npx envilder exec -- npm start',
        },
        {
          task: "Passar els valors d'un .env que ja tens a AWS o Azure",
          command: 'npx envilder --push --envfile=.env --map=envilder.json',
        },
        {
          task: 'Escriure un fitxer .env per a una eina que el necessita',
          command: 'npx envilder',
        },
        {
          task: 'Comprovar que no falta cap secret',
          command: 'npx envilder validate',
        },
      ],
      tasksActions:
        'A GitHub Actions, afegeix aquest pas després del que inicia sessió a AWS o Azure:',
      noteTitle: '3. Deixa una nota per a la propera conversa',
      noteDesc:
        'Un assistent comença cada conversa de zero. Posa aquestes línies a AGENTS.md, un fitxer que molts assistents llegeixen sols. Si el teu en llegeix un altre, com CLAUDE.md o .github/copilot-instructions.md, posa-les allà.',
      note: "## Secrets\n\nAquest projecte agafa els secrets d'AWS SSM Parameter Store o Azure Key Vault amb Envilder.\n\n- `envilder.json` llista cada variable i la seva ruta. Mai conté cap valor.\n- Engega l'app: `npx envilder exec -- npm start`\n- Per afegir un secret: afegeix el nom i la ruta a `envilder.json`, executa\n  `npx envilder validate --offline` i demana a una persona que executi\n  `npx envilder --push --key=<NOM> --secret-path=<ruta>`.\n- No llegeixis fitxers `.env` ni mostris valors de secrets.\n- Documentació: https://envilder.com/llms.txt",
      fitTitle: 'Quan encaixa i quan no',
      fitDesc:
        "Encaixa quan tens un compte d'AWS o Azure i vols que l'app, l'equip i GitHub Actions n'agafin els secrets. Demana una altra cosa a l'assistent quan:",
      fitItems: [
        "No tens compte d'AWS ni d'Azure.",
        'Els valors són a AWS Secrets Manager, Google Cloud Secret Manager o HashiCorp Vault. Envilder no els llegeix.',
        'Necessites un tauler web, rotació de secrets o aprovacions.',
        'Necessites sincronitzar secrets a objectes Secret de Kubernetes.',
      ],
      fitLink: 'Compara Envilder amb altres eines',
      limitsTitle: 'De què no et protegeix',
      limitsDesc:
        "Amb envilder exec no hi ha cap fitxer amb els valors al projecte, però l'app els rep. Un assistent que engega l'app, o qualsevol ordre amb envilder exec, els podria mostrar. Dona-li accés només a secrets de desenvolupament.",
      limitsLink: 'Mantén les claus lluny de la IA, eina per eina',
      readTitle: 'On pot llegir una IA sobre Envilder',
      readDesc:
        'Tot és text públic en anglès, sense compte i sense JavaScript:',
      readIndex: 'resum, passos per configurar-lo i llista de pàgines',
      readFull: 'tota la documentació en un sol fitxer',
      readPage:
        "qualsevol pàgina d'aquesta documentació en text, en anglès: treu /ca de l'adreça i canvia la barra final per .txt",
      readContext: 'per a assistents connectats a Context7',
      skillDesc:
        'Si el teu assistent admet skills, aquesta ordre afegeix les instruccions detallades al projecte:',
    },
    guideAiCodingAgents: {
      problemTitle: 'Per què un fitxer .env queda exposat',
      problemDesc:
        'Un agent de programació amb IA treballa dins del teu repositori amb els permisos del teu usuari. Un fitxer .env allà és un fitxer més:',
      problemItems: [
        "Els agents llegeixen fitxers per construir context. Un fitxer .env a l'arbre de treball pot acabar en un prompt, un resum o un registre sense que ningú ho demani.",
        "Els agents executen ordres de shell com cat, grep o un script de proves, i qualsevol d'elles pot mostrar el fitxer.",
        "Ignorar el fitxer a git el manté fora dels commits, no fora de l'abast de les eines que llegeixen el disc.",
      ],
      prereqTitle: 'Requisits previs',
      prereqItems: [
        'Envilder instal·lat: npm install -g envilder.',
        'Els teus secrets desats a AWS SSM Parameter Store o Azure Key Vault, i credencials que els puguin llegir (consulta Primers passos).',
        'Un fitxer de mapa, envilder.json, amb les variables que necessita la teva aplicació.',
      ],
      exampleTitle: "Executa l'aplicació sense fitxer .env",
      exampleMapDesc:
        'El fitxer de mapa conté noms i camins, no valors, així que un agent el pot llegir sense risc i es pot fer commit:',
      exampleMapNote:
        'Per a Azure Key Vault, defineix "provider": "azure" i "vaultUrl" a $config, i fes servir noms de secret com a valors.',
      exampleRunDesc:
        "Inicia l'aplicació amb envilder exec. Tot el que va després de -- és la teva ordre habitual:",
      exampleOutputDesc:
        "Envilder resol tots els secrets, mostra una línia a stderr i inicia l'ordre amb els valors al seu entorn:",
      exampleCheckDesc:
        'Per comprovar quines variables arriben sense mostrar-ne els valors:',
      checkIsSet: 'està definida',
      checkIsMissing: 'falta',
      exampleCheckNote:
        "Si no es pot llegir un secret, exec no inicia l'ordre i surt amb 125, així que l'aplicació no s'executa mai amb la meitat de la configuració.",
      exampleRemoveDesc:
        "Quan l'aplicació ja s'inicia així, esborra el fitxer antic. Envilder no l'esborra per tu:",
      denyTitle: 'Afegeix una regla de denegació a cada agent',
      denyDesc:
        'Fins i tot amb exec, al repositori pot quedar un fitxer .env antic o un de creat per una altra eina. Digues a cada agent que no el llegeixi. Aquesta és la configuració documentada de cada eina:',
      claudeTitle: 'Claude Code',
      claudeDesc:
        "Afegeix regles de denegació a .claude/settings.json del repositori. Els camins que comencen per ./ són relatius al directori on s'executa Claude Code:",
      claudeNote:
        'Claude Code aplica aquestes regles a les seves eines de fitxers i a les ordres de shell habituals que llegeixen fitxers, com cat o head. La seva documentació avisa que altres ordres, com un script, encara poden llegir el fitxer. .claudeignore no té cap efecte.',
      geminiTitle: 'Gemini CLI',
      geminiDesc:
        "Crea un fitxer .geminiignore a l'arrel del projecte. Fa servir la mateixa sintaxi que .gitignore, i les eines que l'admeten ometen els fitxers que hi llistis. Reinicia la sessió després de canviar-lo:",
      copilotTitle: 'GitHub Copilot',
      copilotDesc:
        "L'exclusió de contingut es configura a la configuració del repositori o de l'organització a GitHub, no en un fitxer del repositori. A la configuració de l'organització, això exclou els fitxers .env de tots els repositoris:",
      copilotNote:
        "GitHub adverteix que els agents poden no detectar l'accés indirecte a fitxers, que l'exclusió no substitueix els permisos del sistema operatiu, i que un canvi pot tardar fins a 30 minuts a aplicar-se.",
      otherAgentsNote:
        "Per a altres agents, consulta la seva documentació per trobar un fitxer d'exclusió o una opció de permisos. No donis per fet que respecten un fitxer d'estil .gitignore.",
      limitsTitle: 'Què no evita això',
      limitsDesc:
        'Aquesta configuració elimina el fitxer que un agent podria llegir per accident. No és un sandbox:',
      limitsItems: [
        'Un agent que pot executar ordres de shell amb les teves credencials del núvol pot cridar aws ssm get-parameter, az keyvault secret show o envilder exec -- printenv i llegir tots els secrets que pot llegir la teva identitat.',
        "Un cop l'aplicació s'executa, té els valors a memòria i al seu entorn. Un agent que s'hi pugui connectar o en pugui llegir els registres veurà el que l'aplicació exposi.",
        "Les regles de denegació les aplica l'agent, no el sistema operatiu.",
      ],
      errorsTitle: 'Errors habituals',
      thMessage: 'Missatge',
      thFix: 'Solució',
      errEnvfileFix:
        'exec no fa servir mai cap fitxer .env. Treu --envfile, o fes servir envilder (pull) si de debò necessites el fitxer.',
      errMissingFix:
        "No s'ha pogut llegir un secret i l'ordre no s'ha iniciat. La línia sota WHY? en dona el motiu (not found, accés denegat, sessió caducada).",
      errSsoFix:
        "La teva sessió d'AWS SSO ha caducat. Executa aws sso login --profile dev i torna a iniciar l'ordre.",
      whyTitle: 'Per què no mantenir el fitxer .env i simplement ignorar-lo',
      whyItems: [
        "Una regla d'exclusió protegeix un agent. El fitxer continua sent llegible per totes les altres eines, extensions i processos que s'executen amb el teu usuari.",
        'Un fitxer .env sobreviu a la sessió: conserva els valors del mes passat, i es copia a les còpies de seguretat i a altres màquines.',
        "Amb exec els valors només existeixen mentre s'executa la teva ordre, en aquest procés. No queda res al disc que puguis oblidar.",
      ],
      relatedTitle: 'Documentació relacionada',
      relatedExec:
        "Referència d'envilder exec: opcions, codis de sortida i senyals",
      relatedSecurity: 'Seguretat: com gestiona Envilder els secrets',
      relatedMap: 'Referència del fitxer de mapa',
      relatedLocalstack: "Executa proves d'integració sense fitxer .env",
    },
    crossLinks: {
      troubleshootSso: 'Resolució de problemes: SsoSessionExpired',
      troubleshootNotFound: 'Resolució de problemes: ParameterNotFound',
      troubleshootDenied:
        'Resolució de problemes: AccessDeniedException a ssm:GetParameter',
      security:
        "Seguretat: on van els valors dels secrets i què s'escriu al disc",
      aiAgents:
        'Evita que els agents de programació amb IA llegeixin el teu .env',
      awsTroubleshootLead:
        "Si una ordre falla amb un d'aquests errors, consulta:",
    },
    navGuides: 'Guies',
    navProviders: 'Proveïdors',
    hubCardsLabel: 'Guies de documentació',
    pagerLabel: 'Pàgines de documentació',
    sidebarGettingStarted: 'Primers passos',
    sidebarRequirements: 'Requisits',
    sidebarInstallation: 'Instal·lació',
    sidebarAwsSetup: 'Configuració AWS',
    sidebarAzureSetup: 'Configuració Azure',
    sidebarCli: 'CLI',
    sidebarMappingFile: 'Fitxer de mapeig',
    sidebarPullCommand: 'Comanda pull',
    sidebarPushCommand: 'Comanda push',
    sidebarPushSingle: 'Push individual',
    sidebarConfigPriority: 'Prioritat de config',
    sidebarGha: 'GitHub Action',
    sidebarGhaSetup: 'Configuració',
    sidebarGhaBasic: 'Exemple AWS',
    sidebarGhaAzure: 'Exemple Azure',
    sidebarGhaMultiEnv: 'Multi-entorn',
    sidebarGhaInputs: 'Inputs i outputs',
    // AWS setup
    awsSetupTitle: 'Configuració AWS',
    awsSetupIntro:
      'Tot el que necessites per usar Envilder amb AWS SSM Parameter Store.',
    awsSetupCredTitle: '1. Configura les credencials',
    awsSetupCredDesc:
      'Envilder utilitza les teves credencials AWS CLI. Configura el perfil per defecte:',
    awsSetupCredProfile:
      'O utilitza un perfil amb nom per a configuracions multi-compte:',
    awsSetupPermTitle: '2. Atorga permisos IAM',
    awsSetupPermDesc:
      'El teu usuari o rol IAM necessita accés als paràmetres SSM:',
    awsSetupPermOperation: 'Operació',
    awsSetupPermPermission: 'Permís',
    awsSetupPermPull: 'Pull',
    awsSetupPermPush: 'Push',
    awsSetupPolicyExample:
      'Exemple de política IAM (limita al teu prefix de ruta):',
    awsSetupVerifyTitle: '3. Crea un paràmetre de prova i verifica',
    awsSetupVerifyDesc:
      'Puja un secret de prova amb Envilder, que també escriu el fitxer de mapatge, i després fes pull per confirmar que tot funciona:',
    awsSetupVerifySuccess:
      'Si veus ⭐ LEVEL CLEARED, la configuració AWS està completa.',
    awsSetupVerifySdk:
      'O carrega secrets directament des de la teva app amb el Python SDK:',
    // Azure setup
    azureSetupTitle: 'Configuració Azure',
    azureSetupIntro:
      'Tot el que necessites per usar Envilder amb Azure Key Vault.',
    azureSetupCredTitle: "1. Autentica't amb Azure",
    azureSetupCredDesc:
      'Envilder utilitza Azure Default Credentials. Inicia sessió amb:',
    azureSetupCredVault:
      "Proporciona l'URL del vault via $config al fitxer de mapeig o el flag --vault-url.",
    azureSetupAccessTitle: "2. Configura l'accés al vault",
    azureSetupCheck: "Comprova quin model d'accés utilitza el teu vault:",
    azureRbacTrue: 'true → Azure RBAC (recomanat)',
    azureRbacFalse: 'false / null → Vault Access Policy (clàssic)',
    azureOptionA: 'Opció A: Azure RBAC (recomanat)',
    azureOptionB: 'Opció B: Vault Access Policy',
    azureSetupPermTitle: '3. Permisos necessaris',
    azureSetupPermOperation: 'Operació',
    azureSetupPermPermission: 'Permís',
    azureSetupPermPull: 'Pull',
    azureSetupPermPush: 'Push',
    azureSetupPullNote:
      'Per accés només de lectura, el rol Key Vault Secrets User és suficient.',
    azureSetupVerifyTitle: '4. Crea un secret de prova i verifica',
    azureSetupVerifyDesc:
      'Puja un secret de prova amb Envilder, que també escriu el fitxer de mapatge, i després fes pull per confirmar que tot funciona:',
    azureSetupVerifySuccess:
      'Si veus ⭐ LEVEL CLEARED, la configuració Azure està completa.',
    azureSetupVerifySdk:
      'O carrega secrets directament des de la teva app amb el Python SDK:',
    mapThDefault: 'Per defecte',
    mapThDescription: 'Descripció',
    mapContentsTitle: 'Contingut dels secrets (els valors resolts)',
    mapContentsIntro:
      'Envilder no reescriu mai el valor d’un secret: el que retorna el proveïdor és el que rep la teva aplicació. Els límits depenen d’on es desa el valor:',
    mapThStage: 'Etapa',
    mapThLimit: 'Límit',
    mapContentsProvider: 'Proveïdor',
    mapContentsProviderLimit:
      'AWS SSM: 4 KB (estàndard) o 8 KB (nivell avançat). Azure Key Vault: 25 KB.',
    mapContentsEnvFile: 'Fitxer .env (CLI, GitHub Action)',
    mapContentsEnvFileLimit:
      'Qualsevol valor que dotenv pugui representar. Consulta l’excepció més avall.',
    mapContentsProcess: 'Entorn del procés',
    mapContentsProcessLimit:
      'El sistema operatiu no pot desar NUL (U+0000) en una variable, i Windows limita cada variable a 32.767 caràcters.',
    mapContentsResolveOnly:
      'Les APIs dels SDKs que només resolen (resolve, ResolveFile, IConfiguration) mantenen els valors en memòria i només estan subjectes als límits del proveïdor.',
    mapContentsWriterDesc:
      'El CLI escriu cada valor de manera que dotenv en llegeixi exactament el string original. Les cometes s’escullen automàticament i es comproven analitzant el resultat abans d’escriure el fitxer. La comprovació fa servir la gramàtica de dotenv ampliada a claus amb /, així que per a aquestes claus demostra que el valor es llegeix igual, no que dotenv per a Node.js les carregui (ignora aquestes línies):',
    mapContentsRoundTrip:
      '#, espais al principi i al final, cometes, barres inverses, un \\n literal, salts de línia LF/CRLF reals i Unicode es conserven tots. Si el fitxer ja existeix, cada assignació es substitueix al seu lloc (una multilínia, sencera), i es mantenen els comentaris, l’ordre i els finals de línia.',
    mapContentsUnrepresentableTitle:
      'L’únic valor que un .env no pot contenir:',
    mapContentsUnrepresentableDesc:
      'un valor que conté els tres tipus de cometes (\', " i `) juntament amb un salt de línia, espais al principi o al final, o un #. El CLI s’atura amb un error que indica la variable i deixa el fitxer .env intacte. Desa aquest valor codificat (per exemple en base64) o llegeix-lo amb un SDK.',
    mapContentsExpansionTitle: 'Expansió de variables:',
    mapContentsExpansionDesc:
      'Envilder escriu referències com $HOME literalment i dotenv no les expandeix, però altres carregadors sí. Docker Compose, per exemple, expandeix un KEY=$HOME sense cometes quan llegeix el fitxer. Tingues-ho en compte quan un secret contingui $.',
    examplesTitle: 'Exemples executables.',
    ghaSetupTitle: "Com funciona l'Action",
    ghaSetupDesc:
      "L'Action és un pas compost: instal·la Node.js 22, llegeix el fitxer de mapeig, obté cada secret amb les credencials de núvol que ja té el job i emmascara cada valor al log. Per defecte, després exporta els secrets a l'entorn de tots els passos posteriors del job; amb command o env-file, en canvi, executa una ordre o escriu un fitxer .env. No inicia sessió a AWS ni a Azure per si mateixa, així que ho ha de fer un pas anterior (aws-actions/configure-aws-credentials o azure/login). Utilitza l'etiqueta publicada macalbert/envilder/github-action@v0; no cal cap pas de compilació.",
    ghaPrerequisites: 'Prerequisits',
    ghaPrereqAws:
      "AWS: un rol IAM que GitHub pugui assumir, fet servir a través d'aws-actions/configure-aws-credentials.",
    ghaPrereqAzure:
      "Azure: un registre d'aplicació amb una credencial federada, fet servir a través d'azure/login.",
    ghaPrereqMap: 'Un envilder.json al teu repositori',
    ghaPullOnly: 'La GitHub Action només suporta el mode pull (sense push).',
    ghaBasicTitle: 'AWS SSM Parameter Store amb OIDC',
    ghaMultiEnvTitle: 'Workflow multi-entorn',
    ghaExecTitle: 'Executar una ordre amb els secrets',
    ghaExecDesc:
      "Amb l'input command, l'Action executa aquesta ordre amb bash, des de l'arrel del repositori, amb els secrets al seu entorn, i acaba el pas amb el codi de sortida de l'ordre. Els secrets no s'exporten, així que els passos posteriors, incloses les actions de tercers, no els veuen mai. Fes-lo servir quan només un pas necessita els secrets i vols la mínima exposició.",
    ghaExecNote:
      "També pots executar la CLI tu mateix amb npx envilder exec --map=envilder.json -- <ordre> en un pas run. Necessita Node.js 22.12 o posterior (actions/setup-node), i el seu stderr s'ha de quedar al log del pas, perquè és d'allà d'on GitHub llegeix les màscares.",
    ghaExecLink: "Llegeix la guia completa d'exec →",
    ghaAzureTitle: 'Azure Key Vault amb OIDC',
    ghaInputsTitle: "Inputs i outputs de l'Action",
    ghaInputsSubtitle: 'Inputs',
    ghaOutputsSubtitle: 'Outputs',
    ghaInputRequired: 'Requerit',
    ghaInputDefault: 'Per defecte',
    ghaInputDesc: 'Descripció',
    ghaOutputEnvPath:
      'Ruta al fitxer .env generat (buida si no es defineix env-file)',
    ghaThInput: 'Input',
    ghaThRequired: 'Requerit',
    ghaThOutput: 'Output',
    ghaYes: 'Sí',
    ghaNo: 'No',
    ghaInputMap: 'Ruta al fitxer JSON de mapeig',
    ghaInputEnv:
      "Opcional. Ruta a un fitxer .env per escriure, per a eines que necessiten un fitxer. Sense env-file ni command, els secrets van a l'entorn del job",
    ghaInputProvider: 'aws o azure',
    ghaInputVault: "URL d'Azure Key Vault",
    ghaInputCommand:
      "Opcional. Ordre que s'executa (amb bash) amb els secrets només al seu entorn. No es pot combinar amb env-file",
    ghaModesTitle: 'Triar un mode',
    ghaModesDesc:
      "L'Action té tres modes, i els inputs que defineixes en trien un. El mode per defecte només necessita map-file:",
    ghaModesThMode: 'Mode',
    ghaModesThSelect: 'Com es tria',
    ghaModesThScope: 'Qui pot llegir els secrets',
    ghaModesThFile: 'Fitxers escrits',
    ghaModeJob: 'Entorn del job (per defecte)',
    ghaModeJobSelect: 'Només map-file',
    ghaModeJobScope: 'Tots els passos posteriors del job',
    ghaModeCommand: 'Ordre',
    ghaModeCommandScope: 'Només aquesta ordre i els processos que inicia',
    ghaModeEnvFile: 'Fitxer .env',
    ghaModeEnvFileScope: 'Qualsevol pas o eina que llegeixi el fitxer',
    ghaModeJobFiles:
      'El fitxer GITHUB_ENV del runner, al seu directori temporal (cap .env)',
    ghaModeCommandFiles: 'Cap',
    ghaModeEnvFileFiles: 'El fitxer .env',
    ghaModesJobNote:
      "En el mode per defecte, l'Action afegeix els secrets al fitxer GITHUB_ENV del runner, i el runner els posa a l'entorn de cada pas que s'executa després dins del mateix job, incloses les actions de tercers, les actions de contenidor Docker i els passos que s'executen dins d'un container del job. Els passos els llegeixen com qualsevol altra variable: process.env.DB_PASSWORD, os.environ[\"DB_PASSWORD\"] o $DB_PASSWORD. Els altres jobs no els reben, així que cada job que necessita secrets torna a executar l'Action. Un contenidor que inicies tu mateix amb docker run no els hereta: passa'ls explícitament, per exemple amb docker run -e DB_PASSWORD.",
    ghaModesEnvFileNote:
      "Fes servir env-file només quan una eina no pot llegir els secrets de cap altra manera que d'un fitxer, per exemple docker compose --env-file. Millor una ruta dins de runner.temp, perquè el fitxer quedi fora de l'espai de treball del repositori. env-file i command no es poden combinar.",
    ghaModesSafetyNote:
      "No escriure cap fitxer .env elimina la via més habitual per on es filtren secrets a CI: un fitxer que acaba a upload-artifact, a una memòria cau, a un COPY . . d'un Dockerfile o a un git add -A. Les eines posteriors encara poden escriure les variables en fitxers, així que tracta els resultats de build i de tests com ho faries sense Envilder. Tampoc protegeix contra codi maliciós dins del job, que pot llegir les variables d'entorn tan fàcilment com un fitxer. Tots els modes emmascaren els valors al log. Els modes d'entorn del job i d'ordre fallen de manera segura: si falta algun secret o és buit, el pas falla i no s'exporta ni s'inicia res.",
    ghaPrereqCheckout:
      "actions/checkout abans de l'Action, perquè el fitxer de mapeig existeixi al runner.",
    ghaPrereqPermissions:
      'El permís id-token: write, perquè el job pugui demanar un token OIDC, i contents: read.',
    ghaAwsTrustTitle: '1. Permet que GitHub assumeixi un rol IAM',
    ghaAwsTrustDesc:
      "Afegeix token.actions.githubusercontent.com com a proveïdor d'identitat OpenID Connect a IAM (audiència sts.amazonaws.com, un cop per compte) i crea un rol amb aquesta política de confiança. La condició sub el limita a un repositori i una branca; fes servir repo:my-org/my-repo:environment:production per limitar-lo a un entorn de GitHub.",
    ghaOidcSubjectNote:
      "A github.com, els repositoris creats, reanomenats o transferits a partir del 15 de juliol de 2026, i els que han activat els subjectes immutables, reben un sub que també inclou els ID del propietari i del repositori: repo:my-org@OWNER_ID/my-repo@REPO_ID:ref:refs/heads/main. La resta mantenen el format només amb noms que es mostra a dalt. Consulta la configuració OIDC del teu repositori per saber el prefix exacte i fes servir el mateix valor a la política de confiança d'AWS i a la credencial federada d'Azure.",
    ghaAwsPolicyTitle: '2. Permisos mínims',
    ghaAwsPolicyDesc:
      "L'Action crida ssm:GetParameter amb desxifratge, un cop per cada entrada del fitxer de mapeig. No llista, escriu ni esborra paràmetres, així que és l'únic permís que necessita el rol. Limita'l a la ruta de la teva aplicació:",
    ghaAwsKmsNote:
      'Els paràmetres SecureString xifrats amb la clau per defecte aws/ssm no necessiten res més. Si fan servir una clau KMS gestionada pel client, permet també kms:Decrypt sobre aquesta clau. El compte que surt al log ve de sts:GetCallerIdentity, que no necessita cap permís.',
    ghaWorkflowTitle: '3. Fitxer de mapeig i workflow',
    ghaAwsMapDesc:
      "El fitxer de mapeig és el mateix que fas servir amb la CLI: cada variable d'entorn apunta al nom d'un paràmetre.",
    ghaOutputTitle: 'Sortida esperada',
    ghaOutputDesc:
      "El log del pas mostra el mode, la identitat d'AWS que s'utilitza, cada variable resolta amb el valor emmascarat i un resum:",
    ghaOutputMaskNote:
      "Cada valor es registra també amb l'ordre add-mask de GitHub, de manera que un pas posterior que l'imprimeixi mostra ***. Si fas servir env-file, el fitxer .env es queda al runner; no el pugis com a artefacte.",
    ghaAzureFedTitle: '1. Crea una credencial federada',
    ghaAzureFedDesc:
      "Crea un registre d'aplicació i el seu service principal, i afegeix-hi una credencial federada que confiï en els tokens d'un repositori i una branca. No es crea cap secret de client. El subjecte fa servir el mateix format que el sub d'AWS, inclosa la variant immutable quan el teu repositori l'emet.",
    ghaAzureRoleTitle: '2. Rol mínim',
    ghaAzureRoleDesc:
      "Key Vault Secrets User permet llegir els valors dels secrets i res més. Assigna'l sobre el vault, no sobre el grup de recursos ni la subscripció:",
    ghaAzurePolicyNote:
      "Si el vault fa servir polítiques d'accés en lloc d'Azure RBAC, concedeix get sobre els secrets: az keyvault set-policy --name {VAULT} --spn {APP_ID} --secret-permissions get.",
    ghaAzureMapDesc:
      'Amb $config al fitxer de mapeig, el workflow no necessita els inputs provider ni vault-url. Els noms de Key Vault només admeten lletres, dígits i guions, així que Envilder converteix les rutes: /myapp/prod/stripe-key es llegeix com a myapp-prod-stripe-key (sense la barra inicial, barres convertides en guions).',
    ghaAzureInputsNote:
      "Els ID de client, tenant i subscripció identifiquen l'aplicació; no són credencials, així que n'hi ha prou amb variables del repositori. Si s'informen, els inputs provider i vault-url sobreescriuen el $config del fitxer de mapeig.",
    ghaMultiEnvDesc:
      "Tingues un fitxer de mapeig per entorn i tria'l des de l'input del workflow. Un job que defineix environment rep un token OIDC amb un sub acabat en :environment:<nom> en lloc de :ref:refs/heads/main, així que la política de confiança d'AWS (o la credencial federada d'Azure) de cada entorn ha de fer servir aquest subjecte: repo:my-org/my-repo:environment:production, o repo:my-org@OWNER_ID/my-repo@REPO_ID:environment:production si el teu repositori emet subjectes immutables. Després, cada entorn de GitHub pot tenir el seu ARN de rol i les seves regles de protecció.",
    ghaWhyTitle: 'Per què no copiar els secrets a GitHub Secrets',
    ghaWhyDesc:
      "Copiar els valors als secrets del repositori funciona fins que un valor canvia. A partir d'aquí n'hi ha dues còpies:",
    ghaWhyRotationLabel: 'Rotació:',
    ghaWhyRotation:
      "quan es rota un secret a SSM o Key Vault, cada repositori amb una còpia continua desplegant el valor antic fins que algú l'actualitza a mà.",
    ghaWhyAuditLabel: 'Divergència i auditoria:',
    ghaWhyAudit:
      "GitHub Secrets no es pot tornar a llegir, així que no pots comprovar si la còpia encara coincideix amb l'origen. Llegir del núvol queda registrat amb el rol o l'aplicació que ha fet cada petició: a CloudTrail a AWS, i als logs d'auditoria de Key Vault a Azure un cop activada la configuració de diagnòstic del vault.",
    ghaWhyKeysLabel: 'Claus de llarga durada:',
    ghaWhyKeys:
      "copiar secrets sol anar acompanyat d'una clau d'accés d'AWS o un secret de client d'Azure guardats també a GitHub. Amb OIDC el job rep un token de curta durada, i res del que hi ha guardat a GitHub funciona fora del workflow.",
    ghaWhyListLabel: 'Una sola llista:',
    ghaWhyList:
      'el fitxer de mapeig es versiona amb el codi, es revisa a les pull requests i és el mateix fitxer que fan servir els desenvolupadors en local amb la CLI.',
    ghaWhyWhenSecrets:
      "GitHub Secrets continua sent una bona opció per a valors que només existeixen per al pipeline, com un token d'un servei de desplegament extern.",
    ghaErrorsTitle: 'Errors habituals',
    ghaErrorsDesc:
      "Missatges tal com surten al log del pas i com resoldre'ls. Envilder emmascara la ruta del secret que mostra al costat de cada variable, excepte els tres últims caràcters. Els missatges que vénen d'AWS o d'Azure es mostren tal com arriben i poden incloure el nom complet del paràmetre o del recurs.",
    ghaErrMapTitle: 'No es pot llegir el fitxer de mapeig',
    ghaErrMapFix:
      "Falta el pas de checkout o s'executa després de l'Action, o map-file apunta a un lloc incorrecte. Les rutes són relatives a l'arrel del repositori.",
    ghaErrAssumeTitle: 'No es pot assumir el rol',
    ghaErrAssumeFix:
      "Aquest error ve d'aws-actions/configure-aws-credentials, abans que s'executi Envilder. Comprova que el workflow té id-token: write i que el sub de la política de confiança coincideix exactament amb el repositori, la branca o l'entorn, en el format de subjecte que fa servir el teu repositori (amb ID immutables o sense). Els jobs de tag, de pull_request i amb environment generen un sub diferent.",
    ghaErrNoCredsTitle: "Sense credencials d'AWS",
    ghaErrNoCredsFix:
      "Cap pas ha autenticat el job a AWS abans de l'Action. Afegeix aws-actions/configure-aws-credentials abans, al mateix job: les credencials no passen d'un job a un altre.",
    ghaErrDeniedTitle: 'Accés denegat a un paràmetre',
    ghaErrDeniedFix:
      "El rol és vàlid però la seva política no cobreix aquest paràmetre. Revisa la ruta de Resource i la regió de l'ARN, que ha de coincidir amb l'aws-region del pas de credencials.",
    ghaErrExpiredTitle: 'Credencials caducades',
    ghaErrExpiredFix:
      "La sessió del rol ha acabat abans que s'executés el pas (una hora per defecte). Executa Envilder just després del pas de credencials, o augmenta role-duration-seconds juntament amb la durada màxima de sessió del rol.",
    ghaErrNotFoundTitle: 'Paràmetre o secret inexistent',
    ghaErrNotFoundFix:
      "Revisa el nom, la regió i, a Azure, el nom convertit. En el mode per defecte i amb command, un secret que falta o és buit fa fallar el pas: no s'exporta res i la comanda no s'inicia. Amb env-file és un avís, no un error: el pas acaba bé, amb menys secrets al resum que al mapeig. En un fitxer .env nou la variable queda fora. Si el fitxer ja existia (al repositori, a la memòria cau o escrit per un pas anterior), es conserva el valor antic, així que esborra el fitxer abans de l'Action quan un valor obsolet no hagi de sobreviure. Si un valor que falta ha d'aturar el desplegament, fes servir el mode per defecte o command en lloc d'env-file.",
    ghaErrVaultUrlTitle: "Falta l'URL del vault d'Azure",
    ghaErrVaultUrlFix:
      "Informa l'input vault-url o $config.vaultUrl al fitxer de mapeig. Fes servir l'URI del vault que mostra el portal d'Azure, per exemple https://my-vault.vault.azure.net.",
    ghaErrAzureDeniedTitle: 'Accés denegat a Azure Key Vault',
    ghaErrAzureDeniedFix:
      "azure/login ha funcionat però la identitat no té cap rol de pla de dades sobre el vault. Assigna Key Vault Secrets User sobre el vault i espera uns minuts, perquè les assignacions de rol triguen a propagar-se. Els vaults amb polítiques d'accés diuen en canvi que la identitat no té el permís get de secrets.",
    ghaErrProfileTitle: "Perfil d'AWS al fitxer de mapeig",
    ghaErrProfileFix:
      "Si envilder.json defineix $config.profile per a ús local, l'Action passa aquest perfil a l'SDK d'AWS. Els runners de GitHub no tenen perfils d'AWS, i amb un perfil definit l'SDK ignora les credencials de configure-aws-credentials. Treu el perfil del mapeig que fas servir a CI, o tingues un mapeig separat per a CI.",
    ghaRelatedTitle: 'Pàgines relacionades',
    ghaRelatedAws:
      "Configuració d'AWS SSM Parameter Store: credencials, permisos IAM i una comprovació ràpida",
    ghaRelatedAzure:
      "Configuració d'Azure Key Vault: RBAC o polítiques d'accés i una comprovació ràpida",
    ghaRelatedMap:
      'Referència del fitxer de mapeig: $config, proveïdors i rutes de secrets',
    ghaRelatedRepo: "Codi font i README de l'Action a GitHub",
    // SDKs
    sidebarSdks: 'SDKs',
    sidebarSdkDotnet: '.NET SDK',
    sidebarSdkPython: 'Python SDK',
    sidebarSdkNodejs: 'Node.js SDK',
    sdkDotnetTitle: '.NET SDK',
    sdkDotnetDesc:
      "Com carregues secrets d'AWS SSM Parameter Store o d'Azure Key Vault en una aplicació .NET sense fitxer .env? Afegeix el paquet NuGet d'Envilder i crida AddEnvilder a la teva configuració: els secrets que llista envilder.json es resolen a l'inici i es llegeixen com qualsevol altra clau de configuració.",
    sdkDotnetInstall: 'Instal·lació',
    sdkDotnetOneLiner: 'Una línia: resoldre + injectar',
    sdkDotnetOneLinerDesc:
      "Resol secrets del fitxer de mapeig i injecta'ls a Environment en una sola crida:",
    sdkDotnetResolve: 'Resoldre sense injectar',
    sdkDotnetResolveDesc:
      "Obté secrets com un diccionari sense modificar l'entorn:",
    sdkDotnetFluent: 'Constructor fluent amb sobreescriptures',
    sdkDotnetFluentDesc:
      "Sobreescriu la configuració del proveïdor de manera programàtica amb l'API fluent:",
    sdkDotnetEnvLoading: 'Càrrega basada en entorn',
    sdkDotnetEnvLoadingDesc:
      'Encamina la càrrega de secrets segons el teu entorn actual. Cada entorn mapeja al seu fitxer de secrets:',
    sdkDotnetValidation: 'Validació de secrets',
    sdkDotnetValidationDesc:
      'Validació opcional que assegura que tots els secrets resolts tenen valors no buits:',
    sdkDotnetQuickStartResolve: 'Avançat: control programàtic total',
    sdkDotnetQuickStartResolveDesc:
      "Analitza el fitxer de mapeig, resol secrets i injecta'ls a les variables d'entorn:",
    sdkDotnetFullDocs: 'Documentació completa →',
    sdkDotnetExamplesDesc:
      'Projectes de proves xUnit amb Testcontainers i Aspire que resolen un fitxer de mapeig contra AWS SSM i Azure Key Vault (emulats amb LocalStack for AWS i LocalStack for Azure) i passen els valors als contenidors, sense cap fitxer .env:',
    sdkDotnetPrereqTitle: 'Prerequisits',
    sdkDotnetPrereqDesc:
      "El paquet apunta a .NET Standard 2.0, així que funciona amb qualsevol versió de .NET amb suport (les proves de l'SDK s'executen a .NET 10, l'LTS actual). Cada proveïdor fa servir la seva cadena de credencials per defecte:",
    sdkDotnetPrereqAws:
      'AWS: la cadena de credencials per defecte d\'AWS (variables d\'entorn, fitxer de credencials compartit, SSO o un rol IAM). Defineix "profile" a $config per fer servir un perfil amb nom.',
    sdkDotnetPrereqAzure:
      "Azure: DefaultAzureCredential (az login, identitat gestionada o variables d'entorn).",
    sdkDotnetIamTitle: 'Política IAM mínima per a AWS SSM',
    sdkDotnetIamDesc:
      "L'SDK només llegeix paràmetres, així que n'hi ha prou amb ssm:GetParameter sobre el teu prefix de ruta. Substitueix la regió, l'ID de compte i el prefix:",
    sdkDotnetIamKms:
      'Els valors es llegeixen amb desxifrat. Els paràmetres SecureString xifrats amb la clau aws/ssm per defecte no necessiten res més; si fan servir una clau KMS gestionada per tu, permet també kms:Decrypt sobre aquesta clau.',
    sdkDotnetRbacTitle: 'Rol RBAC mínim per a Azure Key Vault',
    sdkDotnetRbacDesc:
      "Per llegir secrets només cal el rol Key Vault Secrets User. Assigna'l a l'àmbit del magatzem, no de la subscripció:",
    sdkDotnetRbacNote:
      "Si el magatzem encara fa servir polítiques d'accés en lloc de RBAC, concedeix només el permís get de secrets:",
    sdkDotnetMapTitle: 'El fitxer de mapeig',
    sdkDotnetMapDesc:
      "El mateix envilder.json serveix per als exemples següents. Les claus esdevenen claus de configuració o noms de variables d'entorn; els valors són rutes de paràmetres a SSM:",
    sdkDotnetMapAzureDesc:
      'Per a Key Vault, defineix el proveïdor i la URL del magatzem a $config. Els valors són noms de secrets de Key Vault:',
    sdkDotnetMapAzureNote:
      "L'SDK de .NET envia els noms a Key Vault tal com els escrius, excepte que les barres es converteixen en guions, igual que la CLI: una ruta com /myapp/prod/db-password es llegeix com myapp-prod-db-password. Qualsevol altre caràcter que Key Vault rebutgi (per exemple _ o .) falla amb el seu propi error.",
    sdkDotnetAspTitle: 'ASP.NET Core amb IConfiguration',
    sdkDotnetAspDesc:
      "Crida AddEnvilder just després de CreateBuilder. Les claus es llegeixen tal com s'escriuen al fitxer de mapeig, així que fes servir noms de variable d'entorn: el mateix fitxer també funciona amb la CLI i la resta d'SDKs.",
    sdkDotnetAspOutput: "En cridar l'endpoint, la resposta és:",
    sdkDotnetAspNote:
      "Els secrets es resolen una sola vegada, mentre es construeix la configuració, amb una petició per cada entrada del fitxer. Els valors no s'actualitzen mentre l'aplicació s'executa: reinicia-la per recollir un secret rotat. Un secret que no existeix s'omet sense cap error, així que comprova les claus sense les quals l'aplicació no pot arrencar.",
    sdkDotnetDiTitle: 'Injecció de dependències',
    sdkDotnetDiDesc:
      'AddEnvilder sobre IServiceCollection registra un EnvilderClient i el fitxer de mapeig analitzat com a singletons, per al codi que resol secrets sota demanda:',
    sdkDotnetWorkerTitle: 'Worker o aplicació de consola sense DI',
    sdkDotnetWorkerDesc:
      "No cal cap host. Resol el fitxer amb Env, valida'l i fes servir el diccionari directament:",
    sdkDotnetWorkerOutput: 'Sortida quan els dos secrets es resolen:',
    sdkDotnetWorkerHost:
      "En un Worker Service, crida Env.Load abans de crear el host. Els valors passen a ser variables d'entorn del procés, que la configuració del host ja llegeix, així que els guions baixos dobles funcionen com a separadors de secció (Payments__ApiKey es llegeix com Payments:ApiKey).",
    sdkDotnetPrecTitle: 'Combinació amb appsettings.{Environment}.json',
    sdkDotnetPrecDesc:
      "ASP.NET Core aplica les fonts de configuració en ordre i guanya l'última. El host per defecte les afegeix de menys a més prioritat:",
    sdkDotnetPrec1: 'appsettings.json',
    sdkDotnetPrec2: 'appsettings.{Environment}.json',
    sdkDotnetPrec3: "Secrets d'usuari (només a Development)",
    sdkDotnetPrec4: "Variables d'entorn",
    sdkDotnetPrec5: "Arguments de línia d'ordres",
    sdkDotnetPrec6:
      "Envilder, quan s'afegeix després de CreateBuilder com a l'exemple anterior",
    sdkDotnetPrecEnvilder:
      "Com que AddEnvilder s'executa després de CreateBuilder, els seus secrets sobreescriuen totes les fonts per defecte, incloent-hi la línia d'ordres. Deixa els valors per defecte no secrets a appsettings i fes que Envilder aporti només secrets. Una clau que s'omet perquè el seu secret no existeix no esborra res: el valor d'appsettings continua vigent.",
    sdkDotnetPrecMissing:
      "Perquè les variables d'entorn tornin a guanyar en un desplegament concret, afegeix aquesta font després d'Envilder:",
    sdkDotnetPerEnvDesc:
      "Per fer servir un fitxer diferent per entorn, construeix-ne el nom a partir del nom de l'entorn:",
    sdkDotnetExecTitle: "Sense l'SDK: envilder exec",
    sdkDotnetExecDesc:
      "Si l'aplicació només necessita els valors com a variables d'entorn, prescindeix del paquet i deixa que la CLI l'arrenqui. Els secrets es passen al procés, no s'escriu cap fitxer .env i l'ordre no s'inicia si algun secret no es pot resoldre:",
    sdkDotnetExecKeys:
      "El proveïdor de variables d'entorn de .NET converteix els guions baixos dobles en separadors de secció, així que una clau com ConnectionStrings__Default es llegeix com ConnectionStrings:Default sense cap codi addicional.",
    sdkDotnetExecLink: "Referència d'envilder exec →",
    sdkDotnetErrTitle: 'Errors habituals',
    sdkDotnetErrIntro:
      "Cada missatge següent és el text exacte que llança l'SDK o que retorna el proveïdor de núvol.",
    sdkDotnetErrExpiredTitle: 'ExpiredCredentialsException',
    sdkDotnetErrExpiredFix:
      "El token de seguretat o la sessió SSO ha caducat. Renova les credencials (aws sso login si fas servir SSO) i torna a executar. L'excepció original d'AWS és a InnerException.",
    sdkDotnetErrSsoTitle: 'SsoSessionExpiredException',
    sdkDotnetErrSsoFix:
      "Executa l'ordre que indica el missatge. Sense perfil a $config, el missatge és: Your AWS SSO session has expired. Run 'aws sso login' and re-run this command. La propietat ProfileName conté el perfil, o null.",
    sdkDotnetErrMissingTitle: 'Paràmetre o secret inexistent',
    sdkDotnetErrMissingFix:
      "Un paràmetre o secret que no existeix s'omet sense error: la clau no és al diccionari ni a IConfiguration. ValidateSecrets només llança l'excepció quan no s'ha resolt res o hi ha un valor buit, així que comprova també les claus de les quals depens (per exemple amb TryGetValue) i verifica la ruta al fitxer.",
    sdkDotnetErrDeniedTitle: 'Permís denegat',
    sdkDotnetErrDeniedAwsFix:
      "La identitat no té ssm:GetParameter sobre aquest paràmetre. Compara l'ARN de Resource, regió inclosa, amb la política anterior.",
    sdkDotnetErrDeniedAzureFix:
      'Assigna Key Vault Secrets User sobre el magatzem. Les assignacions de rol poden trigar uns minuts a propagar-se.',
    sdkDotnetErrAzureNameTitle: 'Secret no trobat a Azure',
    sdkDotnetErrAzureNameFix:
      "L'SDK envia cada valor tal qual, excepte que les barres es converteixen en guions: un nom en forma de ruta com /myapp/prod/db-password es llegeix com myapp-prod-db-password, igual que al CLI. Si el secret continua sense aparèixer, comprova que el vault tingui un secret amb aquest nom; els noms que només difereixen en majúscules són el mateix secret.",
    sdkDotnetErrConfigTitle: 'Errors de configuració',
    sdkDotnetErrMessageHeader: 'Missatge',
    sdkDotnetErrFixHeader: 'Solució',
    sdkDotnetErrCfgFile:
      'La ruta és relativa al directori de treball, no a la carpeta del projecte. Copia el fitxer al directori de sortida o passa una ruta absoluta.',
    sdkDotnetErrCfgVault:
      'Afegeix "vaultUrl" a $config o passa\'l amb EnvilderOptions.',
    sdkDotnetErrCfgProfileAzure:
      'Elimina "profile" de $config: només s\'aplica a AWS.',
    sdkDotnetErrCfgVaultAws:
      'Elimina "vaultUrl" o defineix "provider" com a "azure".',
    sdkDotnetErrCfgProfileMissing:
      'Comprova el nom a ~/.aws/credentials o ~/.aws/config, o elimina "profile" per fer servir la cadena de credencials per defecte.',
    sdkDotnetBeforeTitle: 'Què substitueix',
    sdkDotnetBeforeDesc:
      "Les alternatives habituals són un fitxer .env copiat entre màquines o un script escrit a mà que crida l'SDK d'AWS o d'Azure. El primer deixa secrets en text pla al disc; el segon és codi que cada servei ha de mantenir. Aquí l'envilder.json versionat només llista rutes i els valors es queden al teu magatzem.",
    sdkDotnetRelatedTitle: 'Guies relacionades',
    sdkDotnetRelatedMap: 'Referència del fitxer de mapeig',
    sdkDotnetRelatedAws: "Configuració d'AWS SSM",
    sdkDotnetRelatedAzure: "Configuració d'Azure Key Vault",
    sdkDotnetRelatedExec: "Referència d'envilder exec",
    sdkPythonTitle: 'Python SDK',
    sdkPythonDesc:
      "Carrega secrets directament a la teva aplicació Python a l'inici. Configuració en una línia o control detallat amb el constructor fluent.",
    sdkPythonInstall: 'Instal·lació',
    sdkPythonQuickStart: 'Inici ràpid: una línia',
    sdkPythonQuickStartDesc:
      "Carrega secrets des d'un fitxer de mapeig i injecta'ls a l'entorn:",
    sdkPythonEnvLoading: 'Càrrega basada en entorn',
    sdkPythonEnvLoadingDesc:
      'Recomanat per a aplicacions multi-entorn. Mapeja cada entorn al seu fitxer de secrets:',
    sdkPythonResolve: 'Resoldre sense injectar',
    sdkPythonResolveDesc:
      "Obté secrets com un diccionari sense modificar l'entorn:",
    sdkPythonFluent: 'Constructor fluent amb sobreescriptures',
    sdkPythonFluentDesc:
      "Sobreescriu la configuració del proveïdor de manera programàtica amb l'API fluent:",
    sdkPythonValidation: 'Validació de secrets',
    sdkPythonValidationDesc:
      'Validació opcional que assegura que tots els secrets resolts tenen valors no buits:',
    sdkPythonFullDocs: 'Documentació completa →',
    sdkPythonExamplesDesc:
      'Un projecte pytest amb Testcontainers que resol un fitxer de mapeig contra AWS SSM i Azure Key Vault (emulats amb LocalStack for AWS i LocalStack for Azure) i passa els valors als contenidors, sense cap fitxer .env:',
    sdkNodejsTitle: 'Node.js SDK',
    sdkNodejsDesc:
      "Carrega secrets directament a la teva aplicació Node.js a l'inici. API asíncrona amb façana d'una línia o constructor fluent per a control total.",
    sdkNodejsInstall: 'Instal·lació',
    sdkNodejsQuickStart: 'Inici ràpid: una línia',
    sdkNodejsQuickStartDesc:
      "Carrega secrets des d'un fitxer de mapeig i injecta'ls a process.env:",
    sdkNodejsResolve: 'Resoldre sense injectar',
    sdkNodejsResolveDesc: "Obté secrets com un Map sense modificar l'entorn:",
    sdkNodejsFluent: 'Constructor fluent amb sobreescriptures',
    sdkNodejsFluentDesc:
      "Sobreescriu la configuració del proveïdor de manera programàtica amb l'API fluent:",
    sdkNodejsEnvLoading: 'Càrrega basada en entorn',
    sdkNodejsEnvLoadingDesc:
      'Recomanat per a aplicacions multi-entorn. Mapeja cada entorn al seu fitxer de secrets:',
    sdkNodejsValidation: 'Validació de secrets',
    sdkNodejsValidationDesc:
      'Validació opcional que assegura que tots els secrets resolts tenen valors no buits:',
    sdkContractValidation: 'Validació del contracte del fitxer de mapatge',
    sdkContractValidationDesc:
      'Comprova, sense carregar res i sense fer servir ni mostrar cap valor, que el fitxer de mapatge és vàlid i que cada secret declarat existeix amb les credencials actuals: la mateixa comprovació que envilder validate. Els errors de validació esperats es retornen al resultat en lloc de llançar-se; un fitxer de mapatge inexistent sí que llança un error. Cada clau informa exists, missing, access_denied, authentication_failed o provider_error:',
    sdkContractValidationLoadDesc:
      "Per fer fallar la càrrega, activa la validació del contracte al builder. La comprovació s'executa una vegada abans de resoldre i l'error anomena les claus que fallen, mai els seus valors. Està desactivada per defecte, així que una càrrega normal no fa cap crida extra al proveïdor. A diferència de la validació de secrets, que revisa els valors resolts, revisa el fitxer de mapatge i les claus abans de resoldre:",
    sdkContractValidationCliLink:
      "Consulta la referència d'envilder validate per als estats i els permisos que necessita la comprovació →",
    sdkCustomProvider: 'Proveïdor propi i fakes per a tests',
    sdkCustomProviderDesc:
      "Passa al builder la teva pròpia instància de proveïdor en lloc de la que construeix a partir de $config. El fitxer de mapatge es continua validant igual, així que pots provar el codi d'arrencada amb un fake en memòria, sense compte al núvol, emulador ni variables d'entorn. Implementa també el comprovador d'existència perquè la validació del contracte pugui revisar cada clau; sense ell, totes les claus surten com a provider_error:",
    sdkCustomProviderGuideLink: 'Guia completa: proveïdor de secrets propi →',
    sdkNodejsFullDocs: 'Documentació completa →',
    sdkNodejsExamplesDesc:
      "Un projecte Vitest amb Testcontainers i un AppHost d'Aspire en TypeScript que resolen un fitxer de mapeig contra AWS SSM i Azure Key Vault (emulats amb LocalStack for AWS i LocalStack for Azure) i passen els valors als contenidors, sense cap fitxer .env:",
    pagerPrev: 'Anterior',
    pagerNext: 'Següent',
  },
};
