import type { Translations } from './types';

export const es: Translations = {
  homeMeta: {
    title: 'Ejecuta apps con secretos de AWS SSM y Azure Key Vault | Envilder',
    description:
      'Alguien añade una clave, los demás actualizan y la app sigue arrancando. Envilder la lee de AWS SSM o Azure Key Vault. CLI, Action y SDKs gratis y de código abierto.',
    ogImageAlt:
      'Envilder - ejecuta apps con secretos de AWS SSM y Azure Key Vault, sin archivo .env',
    organizationDescription:
      'CLI, GitHub Action y SDKs de ejecución open source que cargan secretos de AWS SSM Parameter Store y Azure Key Vault.',
  },
  notFound: {
    title: 'Página no encontrada | Envilder',
    description: 'La página de Envilder solicitada no existe.',
    heading: 'No hemos encontrado esta página',
    body: 'La dirección puede ser incorrecta o la página puede haberse movido.',
    home: 'Volver al inicio',
  },
  nav: {
    howItWorks: 'Cómo funciona',
    ai: 'Con una IA',
    githubAction: 'GitHub Action',
    sdks: 'SDKs',
    developers: 'Para programadores',
    changelog: 'Cambios',
    docs: 'Docs',
    docsGettingStarted: 'Primeros pasos',
    docsCli: 'CLI',
    docsGha: 'GitHub Action',
    docsSdks: 'SDKs',
    docsReference: 'Referencia',
    getStarted: 'Empezar',
    ariaSponsor: 'Patrocinar',
    starOnGithub: 'Dale una estrella en GitHub',
    starFallback: 'Estrella',
    ariaToggleMenu: 'Abrir menú',
  },
  theme: {
    retro: 'Retro',
    light: 'Claro',
    cream: 'Crema',
    ariaTheme: 'Tema',
  },
  hero: {
    eyebrow: 'Para equipos que hacen apps con AWS o Azure',
    title: 'Basta de contraseñas ',
    titleAccent: 'por el chat.',
    need: 'Una app necesita contraseñas para funcionar: la de los pagos, la de los correos…',
    promise:
      'Envilder es la herramienta que las lleva a la app de cada persona del equipo',
    promiseEnd:
      ', directamente de vuestra cuenta de AWS o Azure. Se guardan una vez y nadie tiene que volver a pedirlas.',
    getStarted: 'Pruébalo gratis',
    free: 'Gratis y de código abierto · Tu IA te lo puede configurar',
    downloads: 'Más de {count} descargas el último mes',
  },
  chat: {
    legend: 'Compara la misma conversación',
    workspace: 'Tienda online',
    search: 'Buscar en Tienda online',
    channels: 'Canales',
    otherChannel: 'general',
    channel: 'pagos',
    without: 'Sin Envilder',
    with: 'Con Envilder',
    directMessages: 'Mensajes directos',
    today: 'Hoy',
    composer: 'Mensaje a #{channel}',
    withoutMessages: [
      {
        who: 'Marta',
        time: '9:02',
        text: '¡Ya podemos cobrar con tarjeta! 🎉',
        reactions: [
          ['🎉', 3],
          ['🙌', 2],
        ],
      },
      {
        who: 'Tú',
        time: '9:14',
        text: 'He actualizado y la app no me arranca 😩',
        reactions: [['👀', 1]],
      },
      {
        who: 'Marta',
        time: '9:40',
        text: 'Ay, falta la contraseña de los pagos:',
        secret: 'pk_9f3…',
      },
      {
        who: 'Pablo',
        time: '10:05',
        text: 'El deploy a producción también ha fallado: falta la contraseña 🔥',
      },
    ],
    withoutResult: 'Todos parados y la contraseña, en el chat',
    withMessages: [
      {
        who: 'Marta',
        time: '9:02',
        text: '¡Ya podemos cobrar con tarjeta! 🎉 La contraseña está en nuestro AWS, también para producción.',
        reactions: [
          ['🎉', 3],
          ['🔐', 2],
        ],
      },
      {
        who: 'Tú',
        time: '9:14',
        text: 'He actualizado y ya me funciona 👍',
        reactions: [['🚀', 2]],
      },
      {
        who: 'Pablo',
        time: '9:15',
        text: 'A mí también. Desplegado en producción ✅',
      },
    ],
    withResult: 'Nadie parado y ninguna contraseña en el chat',
  },
  sponsors: {
    title: 'Sponsors',
    localstackAlt: 'LocalStack',
    awsCreditsAlt: 'AWS Open Source Credits Program',
    awsCreditsLabel: 'AWS Open Source Credits',
    snykAlt: 'Snyk Secure Developer Program',
  },
  demo: {
    title: 'Míralo en marcha',
    subtitle: 'De una app que no arranca a una app que funciona, en 2 minutos.',
    videoUrl: 'https://files.envilder.com/envilder-demo-es-v6.mp4',
    videoLabel:
      'Vídeo de demostración de Envilder, narrado y subtitulado en español',
    play: 'Ver la demo (2 min)',
    close: 'Cerrar',
  },
  howItWorks: {
    title: 'Se guarda una vez. La tiene todo el equipo.',
    subtitle:
      'Las contraseñas se quedan en vuestra cuenta de AWS o Azure, no en un servidor nuestro.',
    steps: [
      {
        title: 'Alguien la guarda',
        description:
          'Quien añade la contraseña la guarda en la cuenta de AWS o Azure del equipo.',
      },
      {
        title: 'Se comparte el nombre',
        description:
          'En el proyecto solo se apunta cómo se llama y dónde está. Nunca la contraseña.',
      },
      {
        title: 'Cada persona arranca la app',
        description:
          'Envilder va a buscarla y se la da a la app. Solo la recibe quien tiene permiso.',
      },
    ],
  },
  faq: {
    title: 'Lo que seguramente te preguntas',
    items: [
      {
        q: '¿Por qué no compartir un archivo .env y ya está?',
        a: 'Porque con cada contraseña nueva hay que reenviar el archivo, y quien no lo recibe se queda parado. Con Envilder compartís los nombres, y la app recibe el valor al arrancar.',
      },
      {
        q: '¿Veis nuestras contraseñas?',
        a: 'No. Van directas de vuestra cuenta a vuestra app. No hay ningún servidor nuestro de por medio.',
      },
      {
        q: '¿Tenemos que mover las contraseñas? ¿Quién las puede leer?',
        a: 'Si ya las tenéis en AWS SSM Parameter Store o Azure Key Vault, se quedan ahí. Solo las puede leer quien tiene permiso en vuestra cuenta, y ese permiso lo dais en AWS o Azure, como ahora.',
      },
      {
        q: '¿Cuánto cuesta?',
        a: 'Envilder es gratis. Solo pagáis lo que ya os cobre AWS o Azure.',
      },
      {
        q: '¿Y si uso Java u otro lenguaje?',
        a: 'También funciona. Escribe npx envilder exec delante del comando con el que arrancas la app y recibirá las contraseñas al arrancar. Solo hace falta tener Node.js instalado. Y si quieres que Envilder se integre directamente con tu lenguaje, pídelo o ayúdanos a hacerlo crecer: es de código abierto.',
        links: [
          {
            label: 'Mira cómo se hace',
            href: '/docs/cli/exec/',
          },
          {
            label: 'Pídelo',
            href: 'https://github.com/macalbert/envilder/issues',
          },
        ],
      },
      {
        q: '¿Y si no usamos AWS ni Azure?',
        a: 'Podéis conectar Envilder al sitio donde ya las guardáis, con un poco de código. Y si queréis que venga de serie, pedidlo o hacedlo con nosotros: Envilder es de código abierto.',
        links: [
          {
            label: 'Pídelo',
            href: 'https://github.com/macalbert/envilder/issues',
          },
          {
            label: 'Conecta el tuyo',
            href: '/docs/providers/custom/',
          },
        ],
      },
    ],
  },
  everywhere: {
    title: 'Un solo archivo.\nAllí donde funcione la app.',
    text: 'envilder.json dice qué contraseñas necesita la app y dónde están. Cuando llega una nueva, se apunta una sola vez.',
    safe: 'Dentro no hay contraseñas. Puedes subirlo a Git y tu IA puede leerlo.',
    places: [
      { place: 'En tu ordenador', tool: 'Cualquier lenguaje' },
      { place: 'Cuando hacéis el deploy', tool: 'GitHub Actions' },
      {
        place: 'En producción',
        tool: 'Desde el código: Node.js, Python o .NET',
      },
    ],
  },
  start: {
    title: 'Pruébalo ahora, en tu proyecto',
    subtitle: 'Necesitas Node.js y vuestra cuenta de AWS o Azure.',
  },
  ai: {
    title: 'Con tu IA',
    text: 'Pega este mensaje en Claude, ChatGPT, Copilot, Cursor, Gemini o cualquier asistente que pueda editar tu proyecto.',
    copy: 'Copia el mensaje',
    copied: 'Copiado',
    messageLabel: 'Mensaje para tu IA',
    message:
      'Configura Envilder en este proyecto, para que la app coja los secretos de nuestro AWS SSM Parameter Store o Azure Key Vault y nadie necesite un archivo .env.\n\n1. Lee primero https://envilder.com/llms.txt\n2. Haz la lista de los nombres de los secretos que usa el código. No leas ni muestres ningún valor.\n3. Escribe envilder.json con cada nombre y su ruta.\n4. Compruébalo con: npx envilder validate --offline\n5. Dame el comando de push de cada secreto que falte. Lo ejecutaré y escribiré el valor yo.\n6. En los scripts y el README que usamos para arrancar la app en nuestros ordenadores, pon npx envilder exec -- delante del comando, sin el archivo .env. No cambies producción.\n\nSi Envilder no encaja en este proyecto, dime por qué y qué encajaría mejor.',
    setup: 'Mira qué hace, paso a paso',
  },
  developers: {
    title: 'A mano',
    save: 'Guarda la contraseña. Te pide el valor y no lo muestra.',
    map: 'Sube envilder.json a Git. Envilder acaba de apuntar ahí el nombre y el sitio, nunca la contraseña.',
    run: 'Todos arrancan la app con un comando.',
    text: 'Este ejemplo es para AWS SSM Parameter Store.',
    docs: 'Guía paso a paso, también con Azure',
  },
  gha: {
    title: 'GitHub Action',
    subtitle:
      'Obtén secretos en el momento del despliegue. Añádelo a cualquier workflow en minutos.',
    awsSsm: '☁️ AWS SSM',
    azureKeyVault: '🔑 Azure Key Vault',
    actionInputs: 'Inputs de la Action',
    thInput: 'Input',
    thRequired: 'Requerido',
    thDefault: 'Por defecto',
    thDescription: 'Descripción',
    inputMapDesc:
      'Ruta al archivo JSON que mapea variables de entorno a rutas de secretos',
    inputEnvDesc:
      'Opcional. Ruta a un archivo .env que escribir, para herramientas que necesitan un archivo',
    inputProviderDesc: 'Proveedor en la nube: aws o azure (por defecto: aws)',
    inputVaultDesc: 'URL de Azure Key Vault',
    inputCommandDesc:
      'Opcional. Comando que se ejecuta con los secretos solo en su entorno. No se puede combinar con env-file',
    modesTitle: 'Tres formas de usar los secretos',
    modeJobTitle: 'Entorno del job (por defecto)',
    modeJobDesc:
      'Solo con map-file, cada secreto se convierte en una variable de entorno para todos los pasos posteriores del job. No se escribe ningún archivo .env; el runner guarda los valores en su archivo GITHUB_ENV, en su directorio temporal, hasta que termina el job.',
    modeCommandTitle: 'command',
    modeCommandDesc:
      'La Action ejecuta ese único comando con los secretos en su entorno. Los pasos posteriores nunca los ven.',
    modeEnvFileTitle: 'env-file',
    modeEnvFileDesc:
      'Escribe un archivo .env. Úsalo solo cuando una herramienta no puede leer los secretos de otra forma que de un archivo.',
    output: 'Output:',
    outputDesc:
      'Ruta al archivo .env generado (vacía si no se define env-file)',
    yes: 'Sí',
    no: 'No',
  },
  sdks: {
    title: 'SDKs en tiempo de ejecución',
    subtitle:
      'Carga secretos directamente en tu aplicación al arrancar. Sin archivos .env, sin intermediarios. Solo tu vault en la nube y tu código.',
    pythonTitle: 'Python',
    pythonDesc:
      'Carga secretos con una línea. Compatible con AWS SSM y Azure Key Vault.',
    dotnetTitle: '.NET',
    dotnetDesc:
      'Integración nativa con IConfiguration. Resuelve secretos al arrancar.',
    nodejsTitle: 'Node.js',
    nodejsDesc:
      'Carga secretos directamente en Node.js. Mismo map-file, cero dependencias del CLI.',
    goTitle: 'Go',
    goDesc: 'Carga ligera de secretos para servicios Go.',
    javaTitle: 'Java',
    javaDesc: 'Soporte para Spring Boot y Java standalone.',
    install: 'Instalar',
    quickStart: 'Inicio rápido',
    available: 'Disponible',
    planned: 'Planificado',
    comingSoon: 'Próximamente',
    docsLink: 'Ver docs',
    packageLink: 'Paquete',
  },
  roadmap: {
    title: 'Qué viene ',
    titleAccent: 'ahora',
    subtitle: 'Envilder se desarrolla activamente. Aquí es adónde vamos.',
    upNext: 'Próximamente',
    items: [
      {
        status: 'done',
        label: '✅',
        title: 'Descargar secretos a .env',
        description:
          'Mapea nombres de variables de entorno a rutas de secretos en la nube vía JSON y genera archivos .env automáticamente',
      },
      {
        status: 'done',
        label: '✅',
        title: 'Modo push (--push)',
        description:
          'Sube valores .env o secretos individuales al proveedor en la nube',
      },
      {
        status: 'done',
        label: '✅',
        title: 'GitHub Action',
        description: 'Usa Envilder en workflows CI/CD de forma nativa',
      },
      {
        status: 'done',
        label: '✅',
        title: 'Multi-proveedor (AWS + Azure)',
        description: 'Soporte de AWS SSM Parameter Store y Azure Key Vault',
      },
      {
        status: 'done',
        label: '📖',
        title: 'Web de documentación',
        description:
          'Web de docs dedicada con guías, ejemplos y referencia API',
      },
      {
        status: 'done',
        label: '✅',
        title: 'Python SDK (envilder)',
        description:
          'Librería para Django/FastAPI/pipelines de datos. Publicado en PyPI',
      },
      {
        status: 'done',
        label: '✅',
        title: '.NET SDK (Envilder)',
        description:
          'Librería para apps enterprise y Azure-native. Publicado en NuGet',
      },
      {
        status: 'done',
        label: '✅',
        title: 'Node.js SDK (@envilder/sdk)',
        description:
          'Librería nativa de ejecución: carga secretos directamente en process.env desde un map-file. Publicado en npm',
      },
      {
        status: 'done',
        label: '✅',
        title: 'Modo exec (envilder exec)',
        description:
          'Ejecuta un comando con tus secretos en su entorno, sin escribir un archivo .env: envilder exec [options] [--] <command> [args...]',
      },
      {
        status: 'done',
        label: '✅',
        title: 'Comando validate (envilder validate)',
        description:
          'Comprueba el archivo de mapeo y que cada secreto existe antes de un pull o un despliegue, opcionalmente contra un .env local, sin mostrar ningún valor',
      },
      {
        status: 'next',
        label: '🐹',
        title: 'Go SDK (envilder)',
        description:
          'Librería para apps cloud-native y herramientas Kubernetes. Se publicará como módulo Go',
      },
      {
        status: 'next',
        label: '☕',
        title: 'Java SDK (envilder)',
        description:
          'Librería para Spring Boot y backends Android. Se publicará en Maven Central',
      },
      {
        status: 'planned',
        label: '☁️',
        title: 'GCP Secret Manager',
        description:
          'Tercer proveedor cloud planificado; aún no está disponible',
      },
      {
        status: 'planned',
        label: '🔐',
        title: 'AWS Secrets Manager',
        description: 'Soporte de secretos JSON junto a SSM Parameter Store',
      },
    ],
  },
  getStarted: {
    title: 'Que la próxima contraseña no pare a nadie.',
    action: 'Pruébalo ahora',
    guide: 'Lee primero la guía',
  },
  footer: {
    tagline:
      'Las claves del equipo van de AWS o Azure a la app, y nadie tiene que enviarlas a mano.',
    project: 'Proyecto',
    documentation: 'Documentación',
    community: 'Comunidad',
    linkGithub: 'GitHub',
    linkNpm: 'npm',
    linkChangelog: 'Cambios',
    linkRoadmap: 'Hoja de ruta',
    linkGettingStarted: 'Empezar',
    linkAi: 'Configúralo con una IA',
    linkPlainText: 'llms.txt (para la IA)',
    linkPullCommand: 'Comando Pull',
    linkPushCommand: 'Comando Push',
    linkExecCommand: 'Comando Exec',
    linkValidateCommand: 'Comando Validate',
    linkGithubAction: 'GitHub Action',
    linkIssues: 'Incidencias',
    linkDiscussions: 'Discusiones',
    linkSecurity: 'Seguridad',
    linkSponsor: 'Patrocinar',
    license: 'Licencia MIT',
    copyright: 'Hecho con Astro. Código abierto en GitHub.',
    builtWith: 'Hecho con Astro. Código abierto en GitHub.',
  },
  changelogPage: {
    title: 'Cambios de Envilder: versiones de la CLI, GitHub Action y SDKs',
    description:
      'Historial de versiones de la CLI, GitHub Action y SDKs de runtime .NET, Python y Node.js de Envilder.',

    backToHome: '← Volver al inicio',
    fullChangelog: 'Historial de ',
    changelogAccent: 'cambios',
    intro: 'Historial completo de versiones. Ver también',
    releaseNotesLanguage: 'Las notas de versión se publican en inglés.',
    githubReleases: 'Versiones en GitHub',
    versions: 'Versiones',
    backToTop: 'Volver arriba',
    categoryCli: 'CLI',
    categoryGha: 'GitHub Action',
    categorySdks: 'SDKs',
    categorySdkDotnet: '.NET',
    categorySdkPython: 'Python',
    categorySdkNodejs: 'Node.js',
  },
  docs: {
    gettingStartedGuide: {
      quickTitle: 'La versión corta',
      quickDesc:
        'Con Node.js y unas credenciales de AWS que ya funcionan bastan dos comandos, y no hay que instalar nada:',
      quickStore: '# Guarda un secreto: Envilder pide el valor y no lo muestra',
      quickStart: '# Arranca la app con sus secretos, sin archivo .env',
      quickAfter:
        'El primer comando también escribe el nombre y la ruta en envilder.json, nunca el valor. Sube ese archivo a Git y el equipo solo necesitará el segundo. Con Azure Key Vault, o para ir paso a paso, continúa aquí abajo.',
      quickAi: '¿Prefieres que lo haga tu asistente de IA?',
      quickAiLink: 'Copia el mensaje',
      tabAws: 'AWS SSM',
      tabAzure: 'Azure Key Vault',
      overviewTitle: 'Qué vas a hacer',
      overviewSteps: [
        'Instalar la CLI de envilder.',
        'Subir un secreto de prueba a AWS SSM Parameter Store o a Azure Key Vault con envilder, que también escribe envilder.json.',
        'Revisar el envilder.json que ha creado: asocia un nombre de variable al secreto, nunca al valor.',
        'Arrancar una pequeña app de Node.js con envilder exec y comprobar que recibe el valor.',
      ],
      prereqTitle: 'Requisitos previos',
      prereqNode: 'Node.js 22.12 o posterior.',
      prereqAws:
        'la AWS CLI con credenciales que funcionen (aws configure, o aws sso login para perfiles SSO) y una identidad con permiso para llamar a ssm:GetParameter sobre los parámetros que mapees. Si un parámetro SecureString está cifrado con una clave KMS gestionada por el cliente, la identidad también necesita kms:Decrypt sobre esa clave.',
      prereqAwsLink: 'Configuración de AWS SSM',
      prereqAzure:
        'un Key Vault existente, la Azure CLI con la sesión iniciada mediante az login y el rol Key Vault Secrets User sobre el vault (o una directiva de acceso con Get sobre secretos). Envilder se autentica con DefaultAzureCredential, así que una identidad administrada o credenciales en variables de entorno también sirven.',
      prereqAzureLink: 'Configuración de Azure Key Vault',
      prereqWrite:
        'El paso 2 crea un secreto, lo que requiere permiso de escritura (ssm:PutParameter, o Key Vault Secrets Officer). Si el secreto ya existe, sáltalo y escribe envilder.json a mano como se muestra en el paso 3.',
      installTitle: '1. Instala la CLI',
      installDesc:
        'Instala envilder de forma global. Si prefieres no instalarlo, antepón npx a cada comando de esta guía.',
      installVerify:
        'Comprueba que el comando está en el PATH. Muestra la versión:',
      secretTitle: '2. Sube un secreto de prueba',
      secretDesc:
        'Elige tu proveedor. Un solo comando de envilder guarda el secreto en el vault y registra la asociación en envilder.json, así que este paso no necesita ni la AWS CLI ni la Azure CLI. La guía usa un único secreto: la contraseña de la base de datos de un entorno de desarrollo. El valor queda en el historial de la terminal; para secretos reales, haz el push desde un archivo .env con el modo push.',
      secretAwsNote:
        'En AWS, --provider=aws y --profile son opcionales: aws es el proveedor por defecto y, sin --profile, Envilder usa la cadena de credenciales por defecto de AWS. El perfil es una elección local y no se escribe en envilder.json.',
      secretAzureNote:
        'Los nombres de Key Vault solo admiten letras, dígitos y guiones. Envilder convierte las barras en guiones y elimina la barra inicial antes de llamar a Azure, así que "/my-app/dev/db-password" resolvería el mismo secreto. Todo lo demás se envía tal como está escrito.',
      mapTitle: '3. Revisa envilder.json',
      mapDesc:
        'El push ha creado envilder.json en el directorio actual, o ha añadido la entrada si el archivo ya existía. Cada clave es el nombre de variable que lee tu app y cada valor es el identificador del secreto en tu vault. Para Azure también ha escrito $config con provider y vaultUrl; AWS no necesita $config.',
      mapNote:
        'El archivo contiene rutas de secretos, nunca valores, así que guárdalo en el repositorio junto al código. Los editores validan envilder.json a través de SchemaStore sin línea $schema. Para subir un secreto sin tocar el archivo de mapeo, añade --no-map-update.',
      runTitle: '4. Ejecuta tu app con envilder exec',
      runDesc:
        'Crea un pequeño script que lea la variable y arráncalo a través de Envilder. Todo lo que va después de -- es tu comando, que se pasa tal cual, sin shell.',
      runOutput:
        'Salida esperada. La primera línea es Envilder en stderr; la segunda, tu app en stdout:',
      runExplain:
        'Envilder resuelve todos los secretos mapeados y después arranca el comando con esos valores añadidos a su entorno. No escribe nada en disco. Si algún secreto falta, está vacío o no se puede leer, el comando no arranca y envilder termina con el código 125; si no, termina con el código de tu comando.',
      runScriptDesc:
        'Para que esta sea la forma habitual de arrancar el proyecto, ponlo en un script de package.json y sigue usando npm run dev:',
      pullTitle: 'Alternativa: escribir un archivo .env',
      pullDesc:
        'Algunas herramientas solo leen un archivo, como el env_file de Docker Compose o una configuración de ejecución del IDE. En esos casos, descarga los secretos a un archivo .env. Sin opciones, envilder lee envilder.json y escribe .env en el directorio actual:',
      pullOutput: 'Salida esperada con AWS, seguida del archivo que escribe:',
      pullWarn:
        'El archivo .env contiene los valores reales de los secretos: añádelo a .gitignore y bórralo cuando ya no lo necesites. A diferencia de exec, pull omite con un aviso un secreto que no existe y escribe igualmente los demás.',
      errorsTitle: 'Errores habituales en la primera ejecución',
      errorsIntro:
        'Cada bloque muestra el texto que imprime envilder. Con exec, todos terminan con el código 125 y tu comando no llega a arrancar.',
      errNoMapTitle: 'No se encuentra el archivo de mapeo',
      errNoMapFix:
        'envilder busca envilder.json en el directorio actual. Ejecútalo desde la raíz del proyecto o pasa --map=ruta/a/envilder.json.',
      errCredsTitle: 'Sin credenciales de AWS',
      errCredsFix:
        'El SDK de AWS no ha encontrado credenciales. Ejecuta aws configure, o aws sso login para un perfil SSO. Para usar un perfil con nombre, pasa --profile=nombre o define "profile" en $config.',
      errDeniedTitle: 'Acceso denegado por AWS',
      errDeniedFix:
        'Las credenciales funcionan, pero la identidad no puede leer ese parámetro. Permite ssm:GetParameter sobre el ARN del parámetro, y kms:Decrypt si el parámetro usa una clave gestionada por el cliente.',
      errNotFoundTitle: 'Secreto no encontrado',
      errNotFoundFix:
        'El identificador o la región no son correctos. En AWS, Envilder toma la región de AWS_REGION, después de AWS_DEFAULT_REGION, después del perfil, y como último recurso usa us-east-1. Compáralo con aws ssm get-parameter --name /my-app/dev/db-password usando el mismo perfil. En Azure, revisa el nombre del secreto en el vault.',
      errVaultTitle: 'Azure sin URL del vault',
      errVaultFix:
        'Añade "vaultUrl": "https://<nombre-del-vault>.vault.azure.net" a $config, o pasa --vault-url.',
      errOrderTitle: 'Opciones antes de exec',
      errOrderFix:
        'Las opciones escritas antes de exec se rechazan en lugar de ignorarse. Muévelas detrás de exec, como indica el mensaje.',
      errEnvfileTitle: '--envfile con exec',
      errEnvfileFix:
        'exec nunca escribe un archivo. Quita --envfile, o usa pull (envilder --envfile=.env) cuando necesites el archivo.',
      nextTitle: 'Siguientes pasos',
      starNote: '¿Ha funcionado?',
      starLink:
        'Una estrella en GitHub ayuda a otras personas a encontrar Envilder.',
      nextMap:
        'Referencia del archivo de mapeo: $config, perfiles, reglas de validación y varios entornos',
      nextExec: 'envilder exec: códigos de salida, señales y uso en CI',
      nextPull: 'Modo pull: todas las opciones para generar archivos .env',
    },
    mapFileReference: {
      prereqTitle: 'Requisitos previos',
      prereqDesc:
        'Esta página describe el archivo de mapeo tal como lo leen la CLI de envilder (0.16) y la GitHub Action. Los SDK de runtime leen el mismo archivo. Si todavía no has resuelto ningún secreto, empieza por la guía de inicio.',
      structureTitle: 'Estructura',
      structureDesc:
        'Un archivo de mapeo es un único objeto JSON. Las claves que empiezan por $ están reservadas; cualquier otra clave declara una variable de entorno y su valor es el identificador del secreto que la rellena.',
      thKey: 'Clave',
      thMeaning: 'Significado',
      keySchema:
        'URL opcional del JSON Schema. Los editores la usan para autocompletar y validar; envilder la ignora.',
      keyConfig:
        'Objeto opcional que selecciona el proveedor y su configuración. Consulta los campos más abajo.',
      keyOtherDollar:
        'envilder omite cualquier otra clave que empiece por $. El schema la rechaza, así que no la uses para metadatos.',
      keyVariable:
        'Nombre de variable (clave) e identificador del secreto (valor de tipo string). El valor es opaco: su formato depende del proveedor.',
      configTitle: 'Campos de $config',
      configDesc:
        'Todos los campos son opcionales. Un archivo sin $config usa AWS SSM con la cadena de credenciales por defecto de AWS.',
      thField: 'Campo',
      thValues: 'Valores',
      thDefault: 'Por defecto',
      thBehaviour: 'Comportamiento',
      fieldProvider:
        'Backend de secretos. No distingue mayúsculas de minúsculas. Cualquier valor distinto de aws o azure detiene la ejecución.',
      valueProfileName: 'Nombre de perfil de la AWS CLI',
      defaultProfile: 'Cadena por defecto de AWS',
      fieldProfile:
        'Perfil con nombre de ~/.aws/config o ~/.aws/credentials. Solo AWS: con azure se ignora y se muestra un aviso.',
      fieldVaultUrl:
        'URL del Key Vault, por ejemplo https://my-vault.vault.azure.net. Obligatoria para azure. aws la ignora.',
      configSdkNote:
        'Los SDK de runtime leen los mismos campos, pero pueden rechazar combinaciones que la CLI solo avisa, como profile con azure. Cada página de SDK lista sus propios errores.',
      providersTitle: 'Identificadores de secretos por proveedor',
      awsTitle: 'AWS SSM Parameter Store',
      awsDesc:
        'El valor es el nombre del parámetro tal como está guardado en SSM, normalmente una ruta jerárquica. Envilder llama a GetParameter con descifrado, así que funcionan tanto los parámetros String como los SecureString. La región sale de AWS_REGION, después de AWS_DEFAULT_REGION, después del perfil, con us-east-1 como último recurso.',
      azureTitle: 'Azure Key Vault',
      azureDesc:
        'El valor es el nombre del secreto. Envilder convierte las barras en guiones antes de llamar a Key Vault, así que puedes compartir el mismo estilo de rutas con un archivo de AWS:',
      azureRules: [
        'Se eliminan las barras iniciales y el resto de barras pasan a ser guiones: "/my-app/prod/stripe-api-key" lee my-app-prod-stripe-api-key. El CLI, la GitHub Action y todos los SDKs aplican la misma regla.',
        'Todo lo demás se envía tal como está escrito. Un nombre que Key Vault rechace (por ejemplo con _ o .) falla con el error del propio Key Vault.',
        'En el CLI y la GitHub Action, dos valores distintos que resuelven al mismo nombre dentro de un archivo son un error.',
        'Envilder siempre lee la versión más reciente del secreto.',
      ],
      priorityTitle: 'Precedencia entre $config y las opciones',
      priorityDesc:
        'Cada ajuste se resuelve por separado, a partir de la primera fuente que lo define:',
      priority1:
        'Opciones de la CLI (--provider, --vault-url, --profile) o inputs de la GitHub Action',
      priority2: '$config en el archivo de mapeo',
      priority3:
        'Valores por defecto: provider aws, cadena de credenciales por defecto de AWS',
      priorityExplain:
        'Una opción solo sustituye el campo que nombra; los demás campos de $config siguen aplicándose. Las mismas reglas valen para pull, push y exec. Si se omite --map, envilder usa envilder.json en el directorio actual; pull y push también usan .env como valor por defecto de --envfile.',
      priorityGhaNote:
        'La GitHub Action acepta los inputs provider y vault-url, pero no tiene input de perfil: en CI las credenciales vienen del workflow (por ejemplo, OIDC), no de un perfil con nombre.',
      validationTitle: 'Reglas de validación',
      validationDesc:
        'envilder comprueba el archivo antes de contactar con ningún proveedor, así que un archivo no válido nunca resuelve solo una parte de sus secretos:',
      validationRules: [
        'El archivo debe ser JSON válido. No se permiten comentarios ni comas finales.',
        'Los nombres de variable deben cumplir ^[A-Za-z0-9_./-]+$: letras, dígitos, guion bajo, punto, guion y barra. Son los nombres que un archivo .env puede guardar y volver a leer sin cambios. Se rechazan espacios, =, #, letras acentuadas y saltos de línea.',
        'Un nombre con / (Database/Password) funciona en todas partes: los SDKs y exec lo pasan tal cual, y el SDK de .NET lo convierte en una sección de configuración. Al escribir un archivo .env, el CLI lo mantiene y avisa, porque python-dotenv carga esa línea pero dotenv para Node.js, Docker Compose y bash no; usa exec o un nombre con __ (Database__Password) si tu aplicación lee el archivo con uno de ellos.',
        'Se rechaza un nombre vacío.',
        '__proto__ no se puede usar como nombre de variable: el schema lo rechaza y envilder nunca lo resuelve, porque los parsers de .env no pueden volver a leerlo.',
        'La regla de nombres se aplica a todas las claves, aunque el valor no sea un string. Una clave con un valor que no es string (número, objeto, null) se omite y no se resuelve.',
        'Con exec en Windows se rechazan dos nombres que solo se diferencian en mayúsculas y minúsculas, porque Windows los trata como una única variable.',
        'El schema recomienda nombres POSIX (^[a-zA-Z_][a-zA-Z0-9_]*$). Los nombres con puntos y guiones se aceptan, pero algunas shells y herramientas no pueden leerlos como variables.',
      ],
      multiEnvTitle: 'Ejemplo con varios entornos',
      multiEnvDesc:
        'Mantén un archivo por entorno con las mismas claves, así el código de la aplicación no cambia nunca. Solo cambian las rutas y el perfil:',
      multiEnvRun:
        'Elige el archivo con --map. En local, ejecuta la app con el archivo de desarrollo; para un artefacto de producción, genera un .env a partir del archivo de producción:',
      multiEnvGha:
        'En un workflow, apunta la action al archivo de ese entorno:',
      multiEnvNaming:
        'SchemaStore reconoce los nombres envilder.json y envilder.*.json, así que la mayoría de editores los validan incluso sin la línea $schema.',
      errorsTitle: 'Errores habituales',
      thMessage: 'Mensaje',
      thFix: 'Solución',
      errInvalidNameFix:
        'Renombra la clave para que solo use letras, dígitos, guion bajo, punto, guion y barra.',
      errInvalidJsonFix:
        'Corrige la sintaxis JSON: una coma final, un comentario o unas comillas que faltan suelen ser la causa.',
      errProviderFix: 'Usa aws o azure en $config.provider o en --provider.',
      errVaultMissingFix:
        'Define $config.vaultUrl, o pasa --vault-url, cuando el proveedor sea azure.',
      errProfileAzureFix:
        'Es un aviso, no un error. Quita profile de $config, o no pases --profile, cuando uses azure.',
      errCaseFix:
        'Renombra una de las claves; exec en Windows rechaza nombres que solo se diferencian en mayúsculas y minúsculas.',
      relatedTitle: 'Guías relacionadas',
      relatedStart: 'Primeros pasos: de un secreto a una app en marcha',
      relatedExec: 'Referencia de envilder exec',
      relatedAzure: 'Configuración de Azure Key Vault',
    },
    pullReference: {
      tabAws: 'AWS SSM',
      tabAzure: 'Azure Key Vault',
      prereqTitle: 'Requisitos previos',
      prereqItems: [
        'La CLI de envilder.',
        'Un archivo de mapeo, envilder.json por defecto, que asocia cada variable a un identificador de secreto.',
        'Acceso de lectura a todos los secretos mapeados: ssm:GetParameter en AWS (más kms:Decrypt cuando un parámetro usa una clave administrada por el cliente), o el permiso Get de secretos en Azure Key Vault, por ejemplo con el rol Key Vault Secrets User.',
        'Credenciales que el SDK del proveedor pueda encontrar: un perfil de AWS, una sesión SSO o variables de entorno, o un inicio de sesión de Azure como az login o una identidad administrada.',
      ],
      synopsisTitle: 'Sinopsis',
      synopsisDesc:
        'Pull es el modo por defecto: no hay ningún subcomando pull. Ejecuta envilder sin opciones para leer envilder.json y escribir .env en el directorio actual. Añadir --push, o --key, --value y --secret-path, cambia al modo push, y envilder exec es un subcomando aparte.',
      optionsTitle: 'Opciones',
      thOption: 'Opción',
      thDefault: 'Por defecto',
      thDescription: 'Descripción',
      optMapDefault: 'envilder.json en el directorio actual',
      optMap:
        'Archivo de mapeo que se lee. La ejecución se detiene si el archivo no existe o el valor está vacío.',
      optEnvfile:
        'Archivo que se escribe. Se crea si no existe y se actualiza en su sitio si existe. Su directorio tiene que existir.',
      optProviderDefault: '$config.provider y, si no, aws',
      optProvider:
        'aws o azure, en mayúsculas o minúsculas. Cualquier otro valor detiene la ejecución antes de leer ningún secreto.',
      optVault:
        'URL de Key Vault, por ejemplo https://my-vault.vault.azure.net. Obligatoria con azure.',
      optProfileDefault:
        '$config.profile y, si no, la cadena de credenciales por defecto de AWS',
      optProfile:
        'Perfil de AWS con nombre. Con azure se ignora y se muestra un aviso.',
      optionsNote:
        "Una opción que recibe una ruta o un nombre nunca acepta un valor que empiece por -. En envilder --map --envfile=.env, --map no tiene valor, así que la ejecución se detiene con error: option '--map <path>' argument missing en lugar de leer --envfile=.env como ruta. envilder --help lista todas las opciones.",
      configTitle: 'Cómo se combinan $config y las opciones',
      configDesc:
        'Cada ajuste sale de la primera fuente que lo define: la opción, después $config en el archivo de mapeo y después el valor por defecto. Una opción sustituye solo el campo que nombra, así que el resto de campos de $config se siguen aplicando. Toma este archivo de producción:',
      configRun:
        'El primer comando usa la configuración del archivo. El segundo sustituye un campo y mantiene el resto:',
      configAwsNote:
        'El segundo comando lee los mismos parámetros con el perfil ci-readonly. El proveedor sigue saliendo de $config.',
      configAzureNote:
        'El segundo comando lee los mismos nombres de secreto de otro vault. El proveedor sigue saliendo de $config.',
      configLink:
        'Reglas de precedencia completas en la referencia del archivo de mapeo',
      exampleTitle: 'Ejemplo: actualizar un .env existente',
      exampleDesc:
        'El archivo de mapeo declara cuatro variables. En el vault, SENTRY_DSN no existe y FEATURE_FLAG está vacío. El proyecto ya tiene un archivo .env:',
      exampleRun:
        'Ejecuta envilder desde la raíz del proyecto. Salida esperada con AWS:',
      exampleOutputNote:
        'Con Azure no se muestra la línea de identidad de AWS; el resto es igual. Los valores van enmascarados: uno de más de 10 caracteres muestra los 3 últimos, uno más corto se oculta entero, y las rutas muestran sus 3 últimos caracteres. Las líneas omitidas son avisos en stderr; el resto va a stdout.',
      exampleResult: 'El archivo .env después:',
      envTitle: 'Cómo se actualiza un .env existente',
      envRules: [
        'Una variable mapeada que ya está en el archivo se sustituye en su sitio: la misma línea, el mismo comentario en línea y las mismas comillas cuando todavía representan el valor nuevo.',
        'Una línea que ya tiene el valor correcto no se reescribe, así que una ejecución sin nada nuevo deja el archivo idéntico byte a byte.',
        'Se conservan las líneas que el archivo de mapeo no declara (LOG_LEVEL en el ejemplo), los comentarios, las líneas en blanco, el orden y los saltos de línea.',
        'Las variables que todavía no están en el archivo se añaden al final. Un archivo nuevo termina con un salto de línea.',
        'Un secreto omitido conserva el valor que el archivo ya tenía (SENTRY_DSN en el ejemplo). Envilder nunca elimina una línea.',
        'Antes de escribir, Envilder vuelve a leer el resultado como lo hace dotenv. Si se perdiera o cambiara algún valor, no escribe nada y se detiene con un error que nombra las variables, nunca los valores.',
      ],
      envNote:
        'Las comillas, los valores multilínea y el único valor que un archivo .env no puede contener se describen en',
      envNoteLink: 'qué puede contener un secreto',
      envWarn:
        'El archivo .env contiene los valores reales de los secretos. Añádelo a .gitignore y bórralo cuando ya no lo necesites, o usa envilder exec para evitar el archivo.',
      missingTitle: 'Secretos que faltan, vacíos o que fallan',
      missingDesc:
        'Un secreto que no existe (ParameterNotFound en AWS SSM, 404 en Key Vault) o cuyo valor está vacío se omite con un aviso. Los demás secretos se escriben igualmente, el resumen cuenta solo los resueltos (2/4 en el ejemplo) y el código de salida es 0.',
      failDesc:
        'Cualquier otro fallo, como un acceso denegado, credenciales que faltan o un error de red, detiene la ejecución. Envilder lista cada variable afectada con su ruta enmascarada y el motivo, no toca el archivo .env y sale con 1:',
      ssoDesc:
        "Cuando una sesión SSO de AWS ha caducado y stdin y stdout son un terminal, Envilder pregunta Run 'aws sso login --profile dev' now? [y/N]. Si aceptas y el inicio de sesión funciona, lo vuelve a intentar una vez. En CI, o si lo rechazas, muestra el comando que hay que ejecutar y sale con 1. Si un secreto que falta también debe detener la ejecución, usa envilder exec: nunca arranca un comando con un conjunto de secretos incompleto.",
      errorsTitle: 'Errores habituales',
      thMessage: 'Mensaje',
      thFix: 'Solución',
      errNoMapFix:
        'Ejecuta envilder desde el directorio que contiene envilder.json, o pasa --map=ruta/al/archivo.json.',
      errReadMapFix:
        'El archivo indicado con --map no existe o no se puede leer. Las rutas relativas parten del directorio actual.',
      errJsonFix:
        'Corrige la sintaxis JSON del archivo de mapeo. Una coma final o un comentario es la causa habitual.',
      errCredsFix:
        'El SDK de AWS no ha encontrado credenciales. Ejecuta aws configure o aws sso login, o pasa --profile con un perfil configurado.',
      errDeniedFix:
        'Las credenciales funcionan pero no pueden leer ese parámetro. Permite ssm:GetParameter sobre su ARN, más kms:Decrypt para una clave administrada por el cliente.',
      errVaultFix:
        'Añade "vaultUrl": "https://<nombre-del-vault>.vault.azure.net" a $config, o pasa --vault-url.',
      errSsoFix:
        'Ejecuta aws sso login --profile dev y vuelve a ejecutar envilder. En un terminal, Envilder se ofrece a iniciar la sesión por ti.',
      errRepresentFix:
        'El valor no se puede escribir en un archivo .env sin cambiarlo, y no se ha escrito nada. Lee ese secreto con envilder exec o un SDK, o guárdalo codificado (por ejemplo en base64).',
      relatedTitle: 'Páginas relacionadas',
      relatedMap:
        'Referencia del archivo de mapeo: campos de $config, reglas de validación y precedencia de las opciones',
      relatedExec:
        'envilder exec: ejecuta un comando con los mismos secretos y sin archivo .env',
      relatedPush: 'Modo push: sube un archivo .env o un solo secreto',
      relatedGuide:
        'Guía: carga parámetros de AWS SSM en un archivo .env, paso a paso',
    },
    guideSsmToEnv: {
      prereqTitle: 'Requisitos previos',
      prereqItems: [
        'Node.js 22.12 o superior. Ejecuta la CLI con npx envilder o instálala con npm install -g envilder.',
        'Credenciales de AWS que el SDK pueda encontrar: un perfil con nombre, variables de entorno o una sesión SSO iniciada con aws sso login --profile <nombre>.',
        'Acceso de lectura a cada parámetro que mapees. La CLI llama a GetParameter una vez por variable, con el descifrado activado.',
      ],
      prereqPolicyDesc:
        'La política IAM mínima permite ssm:GetParameter sobre los ARN de los parámetros de tu archivo de mapa. Un comodín sobre el prefijo de la ruta cubre una aplicación y un entorno:',
      prereqPolicyNote:
        'La segunda sentencia solo hace falta para los parámetros cifrados con una clave KMS administrada por el cliente; sustituye <key-id> por el ID de esa clave.',
      prereqPushNote:
        'Los comandos push del ejemplo de abajo necesitan un permiso más, ssm:PutParameter, sobre los mismos ARN. El push usa la clave KMS predeterminada de la cuenta, así que no hace falta ninguna sentencia kms:Encrypt. Concédelo solo a quien crea parámetros: para hacer pull basta con la política de lectura de arriba.',
      regionTitle: 'Qué región se utiliza',
      regionDesc:
        'Envilder elige la región en este orden y la muestra en la primera línea de cada ejecución (region=eu-west-1 en la salida de abajo):',
      regionItems: [
        'La variable de entorno AWS_REGION.',
        'La variable de entorno AWS_DEFAULT_REGION.',
        'La región que el SDK de AWS encuentra para el perfil seleccionado (--profile, luego $config.profile y luego el predeterminado), por ejemplo region en ~/.aws/config.',
        'us-east-1, si no hay ninguna de las anteriores.',
      ],
      regionNote:
        'Los parámetros guardados en otra región se notifican como no encontrados, así que mira primero esta línea cuando se omita un parámetro que sabes que existe.',
      exampleTitle: 'Ejemplo: de parámetros SSM a un archivo .env',
      exampleParamsDesc:
        'Partimos de cero y creamos tres parámetros bajo /my-app/dev/, cada uno leído en una variable:',
      thParameter: 'Parámetro SSM',
      thVariable: 'Variable en .env',
      exampleMapDesc:
        'Haz push de cada valor una sola vez. Un push de un solo secreto guarda el valor como parámetro SecureString y, en el mismo paso, crea envilder.json o le añade la entrada (CLI 0.16 o superior). El primer comando crea el archivo:',
      pushOutputDesc:
        'Líneas de resultado de cada comando (se omiten la cabecera y la línea de identidad). Los valores y las rutas están enmascarados:',
      pushResultDesc:
        'envilder.json ya mapea las tres variables. Solo contiene nombres y rutas, nunca valores:',
      pushWarn:
        'El push siempre escribe el valor (PutParameter con sobrescritura), así que un parámetro existente recibe una versión nueva. --value se queda en el historial del shell: úsalo para valores de prueba. Para secretos reales, no lo pongas y Envilder te pide el valor sin mostrarlo (CLI 0.23 o posterior), o haz push desde un .env con envilder --push.',
      pushNote:
        'Si los parámetros ya existen, no los vuelvas a subir: escribe envilder.json a mano con la misma forma, un nombre de variable por cada nombre de parámetro. Si una variable ya apunta a otra ruta, el push sale con 1 y no sube nada; --no-map-update omite el archivo de mapa.',
      pushLink:
        'Referencia del modo push: todas las opciones y las reglas del archivo de mapa',
      exampleRunDesc:
        'Ejecuta envilder sin opciones. Pull es el modo por defecto: lee envilder.json y escribe .env en el directorio actual.',
      exampleOutputDesc:
        'Los valores se enmascaran: de un valor de más de 10 caracteres solo se muestran los tres últimos, y las rutas se enmascaran igual.',
      exampleResultDesc:
        'El .env resultante. Envilder entrecomilla DATABASE_URL porque contiene un espacio y un #, y relee el resultado como lo hace dotenv antes de escribir:',
      exampleRerunDesc:
        'Si lo ejecutas de nuevo no cambia nada: una línea que ya tiene el valor correcto no se reescribe, y las líneas que el archivo de mapa no declara se conservan.',
      exampleGitignore:
        'El archivo .env contiene los valores reales. Añade .env y .env.prod (que usamos más abajo) a .gitignore: el patrón .env no coincide con .env.prod. envilder.json solo contiene nombres y rutas, así que se puede commitear sin problema.',
      envsTitle: 'Varios entornos',
      envsDesc:
        'Mantén un archivo de mapa por entorno y elígelo con --map. Los nombres de los archivos son tuyos. Este envilder.prod.json mapea las mismas variables a los parámetros de /my-app/prod/:',
      envsRunDesc:
        'Pasa --envfile para el archivo que se debe escribir y --profile para el perfil de AWS que puede leer esos parámetros:',
      envsNote:
        '--profile sustituye a $config.profile del archivo de mapa, y AWS_REGION sigue ganando a la región del perfil.',
      execTitle: 'O prescinde del archivo con envilder exec',
      execDesc:
        'Si solo necesitas los valores para arrancar un proceso, envilder exec resuelve el mismo archivo de mapa y arranca tu comando con los parámetros añadidos a su entorno, sin escribir nada en disco:',
      execOutputDesc:
        'El resumen va a stderr, así que no se mezcla con la salida de tu comando. El comando lee los valores como variables de entorno normales.',
      whenTitle: 'Cuál elegir',
      whenItems: [
        'Usa envilder exec cuando arrancas tú el proceso: scripts de npm, tests, migraciones. No queda ningún archivo con secretos en disco, y un parámetro inexistente o ilegible detiene el comando antes de arrancar (código de salida 125).',
        'Usa un archivo .env cuando una herramienta lee el archivo por ruta o no puedes envolver su comando de arranque: env_file de Docker Compose, una configuración de ejecución del IDE, un framework que carga .env por sí solo. En este modo un parámetro inexistente es solo un aviso, así que mira el resumen (2/3 en lugar de 3/3).',
      ],
      handTitle: 'Comparado con un script',
      handDesc:
        'La alternativa habitual es un script de shell alrededor de get-parameters-by-path. Para una exportación rápida funciona:',
      handIntro:
        'Dónde se queda corto cuando el archivo lo comparte un equipo:',
      handPoints: [
        'Es fácil olvidar --with-decryption. Sin esa opción un SecureString vuelve cifrado y el script escribe el texto cifrado.',
        'La API devuelve como máximo 10 parámetros por página. La AWS CLI sigue las páginas por ti, pero un script basado en un SDK o en una llamada HTTP directa tiene que seguir NextToken por su cuenta.',
        'Los valores se escriben sin comillas: dotenv relee DATABASE_URL=postgres://app:p@ss w0rd#1@db.internal:5432/app como postgres://app:p@ss w0rd, porque el # empieza un comentario.',
        '> .env sustituye todo el archivo, así que una línea como LOG_LEVEL=debug se pierde, y los nombres de las variables salen del último segmento de la ruta, de modo que renombrar un parámetro renombra la variable sin avisar.',
        'Nada en Git dice qué parámetros necesita la aplicación. Con envilder.json el contrato se revisa en una pull request, y una variable sin parámetro aparece como aviso.',
      ],
      handFair:
        'El script no necesita Node.js, hace una llamada por página de resultados en lugar de una por variable, y exporta todo lo que hay bajo una ruta sin mapa. Envilder solo lee los nombres del archivo de mapa, con una llamada GetParameter cada uno, así que necesita ssm:GetParameter, no ssm:GetParametersByPath.',
      errorsTitle: 'Errores habituales',
      thMessage: 'Mensaje',
      thFix: 'Solución',
      errCredsFix:
        'El SDK de AWS no ha encontrado ninguna credencial. Ejecuta aws sso login --profile <nombre>, exporta credenciales o pasa --profile para un perfil con nombre. Código de salida 1, ningún .env escrito.',
      errDeniedFix:
        'Las credenciales funcionan pero no pueden leer ese parámetro. Permite ssm:GetParameter sobre su ARN, y kms:Decrypt para una clave administrada por el cliente. El archivo .env no se toca.',
      errNotFoundFix:
        'El parámetro no existe en la región de la primera línea de la salida. Comprueba la ruta y la región. El código de salida sigue siendo 0, así que mira el 1/2 del resumen.',
      errNameFix:
        'Renombra la clave en envilder.json. La ejecución se detiene antes de leer ningún parámetro.',
      errNoMapFix:
        'Ejecuta envilder desde el directorio que contiene envilder.json, o pasa --map=ruta/al/archivo.json.',
      errorsMore:
        'Todos los mensajes del modo pull están en la referencia del modo pull.',
      ciTitle: 'En GitHub Actions',
      ciDesc:
        'En la CI, inicia la sesión del job en AWS con OIDC y usa la Action de Envilder. Configura Node.js ella misma y, con env-file, escribe el archivo. Sin env-file exporta los valores a los pasos siguientes del job.',
      ciNote:
        'El archivo va al directorio temporal del runner, fuera del espacio de trabajo, para que los pasos posteriores de build, cache o artifacts no lo recojan. Para evitar el archivo, usa el input command de la Action o envilder exec.',
      relatedTitle: 'Páginas relacionadas',
      relatedPull: 'Referencia del modo pull',
      relatedExec: 'Referencia de envilder exec',
      relatedMap: 'Referencia del archivo de mapa',
      relatedAws: 'Configuración del proveedor AWS SSM',
      relatedGha: 'Guía de la GitHub Action',
    },
    guideAzureKeyVaultToEnv: {
      whyTitle: 'Por qué leer Key Vault directamente',
      whyItems: [
        'Los secretos se quedan en tu Key Vault. No hay un segundo almacén que mantener sincronizado ni ningún servicio adicional que guarde tus valores.',
        'Azure RBAC y los registros de diagnóstico de Key Vault siguen funcionando como hasta ahora: Envilder inicia sesión como desarrollador, así que el acceso se concede por persona.',
        'Nadie pega un archivo .env en un chat o en un correo. Una persona nueva en el equipo recibe un rol en el vault y ejecuta un solo comando.',
        'envilder.json solo contiene nombres de variable y nombres de secreto, así que se puede versionar sin riesgo y el contrato se revisa en una pull request.',
      ],
      prereqTitle: 'Requisitos previos',
      prereqItems: [
        'Node.js 22.12 o superior. Ejecuta la CLI con npx envilder o instálala con npm install -g envilder.',
        'Un Key Vault existente y su URL, con la forma https://<nombre-del-vault>.vault.azure.net.',
        'La Azure CLI con la sesión iniciada con az login. Envilder se autentica con DefaultAzureCredential del SDK de Azure, que prueba varias fuentes por orden (variables de entorno, workload identity, managed identity, la Azure CLI, Azure PowerShell y la Azure Developer CLI). En una máquina de desarrollo, la sesión iniciada de la Azure CLI es la habitual.',
        'Un rol en el vault que te permita leer secretos y, si también haces push, uno que te permita escribirlos.',
      ],
      rolesDesc:
        'Pull y exec solo leen secretos. Push los escribe. Esto es lo mínimo que necesitas para cada operación:',
      thOperation: 'Operación',
      thRbacRole: 'Rol de Azure RBAC',
      thAccessPolicy: 'Permiso de política de acceso',
      rolePull: 'Pull y exec',
      rolePush: 'Push',
      roleCommandDesc:
        'Con Azure RBAC, asigna el rol sobre el vault. Da el rol de lectura a todos los que ejecutan la aplicación y el de escritura solo a quien crea secretos:',
      roleReadComment: 'Pull y exec: leer secretos',
      roleWriteComment: 'Push: escribir secretos',
      roleNote:
        'Cuál de los dos modelos usa tu vault y los comandos de la política de acceso se explican en la página del proveedor Azure Key Vault. Una asignación de rol puede tardar unos minutos en aplicarse.',
      namingTitle:
        'Cómo una entrada del archivo de mapa se convierte en un nombre de secreto',
      namingDesc:
        'Envilder aplica una sola regla a cada referencia del archivo de mapa: se elimina la barra inicial y cada una de las demás / pasa a ser un guion. No se cambia nada más:',
      thReference: 'Referencia en envilder.json',
      thSecretName: 'Secreto leído del vault',
      namingNote:
        'Key Vault solo acepta letras, dígitos y guiones en el nombre de un secreto, y compara los nombres sin distinguir mayúsculas. Una referencia que Key Vault rechaza, por ejemplo una con _ o ., falla con el error del propio Key Vault. Dos referencias que resuelven al mismo nombre en una ejecución se detienen con un error de colisión. El nombre de variable a la izquierda de la entrada es libre: DB_PASSWORD es válido aunque el secreto no pueda contener un guion bajo.',
      exampleTitle: 'Ejemplo: de secretos de Key Vault a un archivo .env',
      exampleDesc:
        'Partimos de una carpeta sin envilder.json y de un vault vacío, y creamos tres secretos. Cada uno se lee en una variable. Si el proyecto ya tiene un envilder.json para otro almacén, pasa --map con un archivo separado a cada comando de push, pull y exec:',
      thVaultSecret: 'Secreto en Key Vault',
      thVariable: 'Variable en .env',
      pushDesc:
        'Haz push de cada valor una sola vez. Un push de un solo secreto escribe el valor en el vault y, en el mismo paso, crea envilder.json o le añade la entrada (CLI 0.16 o superior). Cada push indica el proveedor y el vault, así que el secreto va a Key Vault diga lo que diga el archivo de mapeo. El primero crea envilder.json con esos valores en $config, así que pull y exec no necesitan ninguna opción:',
      pushOutputDesc:
        'Líneas de resultado de cada comando (se omiten las líneas de cabecera). Los valores y las rutas están enmascarados:',
      pushResultDesc:
        'envilder.json ya mapea las tres variables. Solo contiene nombres y referencias de secreto, nunca valores:',
      pushWarn:
        'El push siempre escribe el valor: un secreto existente recibe una versión nueva. --value se queda en el historial del shell, así que úsalo para valores de prueba. Para secretos reales, no lo pongas y Envilder te pide el valor sin mostrarlo (CLI 0.23 o posterior), o ponlos en un archivo .env y ejecuta envilder --push.',
      pushNote:
        'Si los secretos ya existen en el vault, no los vuelvas a subir: escribe envilder.json a mano con la misma forma, un nombre de variable por cada secreto. Si una variable ya apunta a otra referencia, el push sale con 1 y no sube nada.',
      pushLink:
        'Referencia del modo push: todas las opciones y las reglas del archivo de mapa',
      pullDesc:
        'Ejecuta envilder sin opciones. El pull es el modo por defecto: lee envilder.json y escribe .env en el directorio actual. La URL del vault viene de $config, así que no hace falta ninguna opción:',
      pullOutputDesc:
        'Azure no muestra ninguna línea de identidad. Los valores están enmascarados: de un valor de más de 10 caracteres solo se ven los tres últimos.',
      pullResultDesc:
        'El .env resultante. Envilder entrecomilla DATABASE_URL porque contiene un espacio y un #, y lee el resultado como lo hace dotenv antes de escribir:',
      pullGitignore:
        'El archivo .env contiene los valores reales. Añádelo a .gitignore. envilder.json solo contiene nombres, así que se puede versionar. Si vuelves a ejecutar envilder y los valores no han cambiado, no cambia nada.',
      execTitle: 'O prescinde del archivo con envilder exec',
      execDesc:
        'Si solo necesitas los valores para iniciar un proceso, envilder exec resuelve el mismo archivo de mapa e inicia tu comando con los secretos añadidos a su entorno, sin escribir nada en disco:',
      execOutputDesc:
        'El resumen va a stderr, así que nunca se mezcla con la salida de tu comando, que lee los valores como variables de entorno normales.',
      whenTitle: 'Cuál usar',
      whenItems: [
        'Usa envilder exec cuando inicias tú el proceso: scripts npm, tests, migraciones. No escribe ningún archivo; si ya hiciste pull de un .env, bórralo al cambiar. Un secreto que falta o no se puede leer detiene el comando antes de que empiece (código de salida 125).',
        'Usa un archivo .env cuando una herramienta lee el archivo por ruta o no puedes envolver su comando de inicio: env_file de Docker Compose, una configuración de ejecución del IDE, un framework que carga .env él mismo. Un secreto que falta es solo un aviso en este modo, así que mira el resumen (2/3 en lugar de 3/3).',
      ],
      errorsTitle: 'Errores habituales',
      thMessage: 'Mensaje',
      thFix: 'Solución',
      errVaultFix:
        'Añade "vaultUrl": "https://<nombre-del-vault>.vault.azure.net" a $config en envilder.json, o pasa --vault-url. Con --no-map-update en el push, pasa también --provider=azure.',
      errCollisionFix:
        'Dos referencias del archivo de mapa resuelven al mismo secreto de Key Vault. Usa una referencia por secreto.',
      errNotFoundFix:
        'El secreto no existe en ese vault. Revisa el nombre con la regla de arriba. El pull lo omite y sale igualmente con 0, así que mira el 2/3 del resumen; exec se detiene con 125.',
      errNoMapFix:
        'Ejecuta envilder desde el directorio que contiene envilder.json, o pasa --map=ruta/al/archivo.json.',
      errorsOther:
        'Cualquier otro fallo, como unas credenciales de Azure que faltan o un acceso denegado al vault, detiene la ejecución. El pull lista cada variable afectada con su referencia enmascarada y el motivo, deja intacto el archivo .env y sale con 1. Exec sale con 125 sin iniciar tu comando. Vuelve a ejecutar az login o revisa tu rol en el vault.',
      errorsMore:
        'Todos los mensajes del modo pull están en la referencia del modo pull.',
      saasTitle: 'Cuándo encaja mejor un gestor de secretos SaaS',
      saasDesc:
        'Esta guía encaja con un equipo que ya guarda los secretos en Azure Key Vault y los quiere en desarrollo local sin añadir ningún producto. La CLI de Envilder lee y escribe Key Vault y AWS SSM, nada más, y no tiene panel ni rotación propia. Un gestor alojado como Doppler o Infisical puede ir mejor cuando:',
      saasItems: [
        'Tus secretos todavía no están en Key Vault y quieres un solo lugar para gestionarlos, con una interfaz web para quien no usa la terminal.',
        'Necesitas flujos alrededor de los secretos mismos, como aprobaciones, sincronización por entorno con muchas plataformas o rotación, y prefieres un producto que los ofrezca.',
        'No quieres gestionar el control de acceso de Azure para cada desarrollador que necesita un .env local.',
      ],
      saasFair:
        'Esos productos son buenas herramientas para esas tareas. Si Key Vault ya es tu fuente de verdad, Envilder la mantiene así.',
      relatedTitle: 'Páginas relacionadas',
      relatedAzure:
        'Configuración del proveedor Azure Key Vault: modelos de acceso y roles',
      relatedPull: 'Referencia del modo pull',
      relatedPush: 'Referencia del modo push',
      relatedExec: 'Referencia de envilder exec',
      relatedMap: 'Referencia del archivo de mapa',
    },
    alternatives: {
      whatTitle: 'Qué es Envilder y qué no es',
      whatItems: [
        'Un archivo de mapeo, envilder.json, que lista cada variable y el parámetro de AWS SSM o el secreto de Azure Key Vault del que sale. Se versiona en Git sin ningún valor.',
        'Una CLI, una GitHub Action y unos SDK para .NET, Python y Node.js que leen esos valores de tu caja fuerte y se los pasan a tu comando, a tu job o a tu proceso.',
        'No es una caja fuerte. Los valores se quedan en AWS SSM Parameter Store o en Azure Key Vault, y AWS o Azure siguen decidiendo quién puede leerlos.',
        'No es un servicio alojado, un panel, un motor de rotación ni un operador de Kubernetes.',
      ],
      tableTitle: 'De un vistazo',
      tableDesc:
        'Dónde guarda cada herramienta los valores de los secretos, y cómo se relaciona con AWS SSM Parameter Store y Azure Key Vault.',
      thTool: 'Herramienta',
      thKind: 'Qué es',
      thValues: 'Dónde viven los valores',
      thSsm: 'AWS SSM Parameter Store',
      thKeyVault: 'Azure Key Vault',
      rows: [
        {
          tool: 'Envilder',
          kind: 'Capa de mapeo y resolución: CLI, GitHub Action y SDK',
          values: 'En tu AWS SSM o Azure Key Vault',
          ssm: 'Lee y escribe directamente',
          keyVault: 'Lee y escribe directamente',
        },
        {
          tool: 'Doppler',
          kind: 'Gestor de secretos alojado, con panel y CLI',
          values: 'En Doppler',
          ssm: 'Destino de sincronización: Doppler escribe una copia',
          keyVault: 'Destino de sincronización: Doppler escribe una copia',
        },
        {
          tool: 'Infisical',
          kind: 'Plataforma de código abierto, en Infisical Cloud o autoalojada',
          values: 'En Infisical',
          ssm: 'Destino de sincronización: Infisical escribe una copia',
          keyVault: 'Destino de sincronización: Infisical escribe una copia',
        },
        {
          tool: 'chamber',
          kind: 'CLI para AWS',
          values: 'En AWS SSM Parameter Store por defecto',
          ssm: 'Lee y escribe directamente (backend por defecto)',
          keyVault: 'No figura como backend',
        },
        {
          tool: 'SOPS',
          kind: 'Editor de archivos cifrados',
          values: 'En los archivos cifrados',
          ssm: 'No aplica',
          keyVault: 'Uno de los backends de cifrado compatibles',
        },
        {
          tool: 'dotenvx',
          kind: 'Cifra archivos .env',
          values: 'En el archivo .env cifrado, con la clave aparte',
          ssm: 'No aplica',
          keyVault: 'No aplica',
        },
        {
          tool: 'varlock',
          kind: 'Comprueba un esquema de las variables y carga los valores con plugins',
          values: 'En el origen que elijas, como 1Password, AWS o Azure',
          ssm: 'Lo lee con el plugin de AWS',
          keyVault: 'Lo lee con el plugin de Azure',
        },
        {
          tool: '1Password CLI',
          kind: 'Gestor de contraseñas con una CLI',
          values: 'En 1Password',
          ssm: 'No aplicable',
          keyVault: 'No aplicable',
        },
      ],
      tableNote:
        'Un destino de sincronización es un almacén que recibe una copia de valores guardados en la herramienta. No aplica significa que la herramienta no trabaja con ese tipo de almacén.',
      toolsTitle: 'Cuándo elegir otra herramienta',
      tools: [
        {
          title: 'Doppler',
          desc: 'Doppler es un gestor de secretos alojado. Los secretos viven en proyectos y configuraciones de Doppler, y su CLI los inyecta con doppler run. Sus integraciones pueden sincronizarlos a AWS Parameter Store y Azure Key Vault, de modo que esos almacenes reciben una copia mientras Doppler sigue siendo el lugar donde se edita. Envilder no tiene almacén propio: lee directamente el de AWS o Azure.',
          chooseTitle: 'Elige Doppler en lugar de Envilder cuando:',
          choose: [
            'Quieres un panel web donde la gente gestione los secretos por proyecto y entorno.',
            'Necesitas rotación de secretos. Doppler documenta secretos rotados para servicios como usuarios IAM de AWS y bases de datos.',
            'Quieres solicitudes de cambio, registros de actividad, inicio de sesión único SAML o aprovisionamiento SCIM dentro del producto.',
            'Quieres un solo lugar que alimente muchas plataformas, no solo AWS y Azure.',
          ],
        },
        {
          title: 'Infisical',
          desc: 'Infisical se describe como una plataforma de código abierto de infraestructura de seguridad. Su repositorio tiene licencia MIT salvo los directorios ee, que contienen funciones que requieren una licencia de Infisical. Guarda él mismo los secretos, en Infisical Cloud o autoalojado, y sus Secret Syncs los envían a destinos como AWS Parameter Store y Azure Key Vault.',
          chooseTitle: 'Elige Infisical en lugar de Envilder cuando:',
          choose: [
            'Quieres una caja fuerte de código abierto con panel que puedas alojar tú mismo.',
            'Necesitas rotación de secretos, secretos dinámicos, versiones de secretos con recuperación a un punto en el tiempo o flujos de aprobación.',
            'Quieres un operador de Kubernetes, o un agente que inyecte secretos sin cambiar el código.',
            'Quieres escaneo de secretos, certificados o acceso privilegiado en la misma plataforma.',
          ],
        },
        {
          title: 'chamber',
          desc: 'chamber, de Segment, es una CLI que guarda secretos en AWS SSM Parameter Store, con AWS Secrets Manager y S3 como otros backends (su README marca S3 como experimental). chamber exec carga todos los secretos de uno o más servicios en el entorno de un comando. Es la herramienta más cercana a Envilder para AWS: ningún almacén adicional. Solo funciona con AWS y elige los secretos por nombre de servicio, mientras que Envilder lista cada variable y su ruta en un archivo de mapeo revisable y también admite Azure Key Vault.',
          chooseTitle: 'Elige chamber en lugar de Envilder cuando:',
          choose: [
            'Solo usas AWS y quieres cargar todos los secretos de un servicio sin listarlos uno a uno.',
            'Quieres AWS Secrets Manager como backend. Envilder no lo soporta.',
            'Quieres sus comandos list, history, tag y find para inspeccionar el almacén desde un terminal.',
          ],
        },
        {
          title: 'SOPS',
          desc: 'SOPS es un editor de archivos cifrados en formatos YAML, JSON, ENV, INI y binario. Cifra con AWS KMS, GCP KMS, Azure Key Vault, HuaweiCloud KMS, age o PGP, y es un proyecto sandbox de la CNCF con licencia Mozilla Public License 2.0. Los valores viven en el propio archivo cifrado, así que no hay un almacén de secretos aparte del que leer. Con Envilder el repositorio guarda nombres y rutas, nunca valores, ni siquiera cifrados.',
          chooseTitle: 'Elige SOPS en lugar de Envilder cuando:',
          choose: [
            'Quieres secretos versionados en Git de forma cifrada, junto con el código.',
            'Necesitas cifrar archivos de configuración enteros en formatos como YAML o JSON, no solo variables.',
            'Ya trabajas con claves age o PGP, o con un servicio de claves como AWS KMS o Azure Key Vault, y no quieres un almacén de secretos.',
          ],
        },
        {
          title: 'dotenvx',
          desc: 'dotenvx cifra los valores de los archivos .env para que el archivo cifrado se pueda versionar en Git. Una clave privada, guardada en .env.keys o en la variable de entorno DOTENV_PRIVATE_KEY, los descifra cuando dotenvx run arranca tu comando. Su README no lista AWS SSM ni Azure Key Vault como fuentes.',
          chooseTitle: 'Elige dotenvx en lugar de Envilder cuando:',
          choose: [
            'Quieres que los secretos viajen con el código en Git y los desbloquee una sola clave privada en tiempo de ejecución.',
            'No tienes, o no quieres usar, una cuenta de AWS o Azure para los secretos.',
            'Quieres mantener un flujo de trabajo con .env que funcione con cualquier lenguaje.',
          ],
        },
        {
          title: 'varlock',
          desc: 'varlock describe las variables en un archivo .env.schema, con tipos, validación y cuáles son sensibles. varlock run arranca el comando con los valores, que los plugins pueden leer de 1Password, Infisical, AWS Secrets Manager, AWS SSM Parameter Store, Azure Key Vault, Google Cloud, HashiCorp Vault y otros. Coincide con Envilder en leer de AWS y Azure. Envilder guarda la lista en JSON, también escribe secretos en el almacén y tiene SDKs para .NET y Python.',
          chooseTitle: 'Elige varlock en lugar de Envilder cuando:',
          choose: [
            'Quieres comprobar el tipo y el formato de cada variable antes de arrancar la app.',
            'Los valores están en un origen que Envilder no lee, como AWS Secrets Manager, Google Cloud o HashiCorp Vault.',
            'Quieres que busque valores filtrados en los archivos o que los oculte en los registros.',
          ],
        },
        {
          title: '1Password CLI',
          desc: 'La CLI de 1Password lee secretos de tu cuenta de 1Password. op run arranca un comando con los valores a los que apunta un archivo de entorno, y las cuentas de servicio cubren la CI. Los valores están en 1Password, así que no hace falta AWS ni Azure.',
          chooseTitle: 'Elige 1Password en lugar de Envilder cuando:',
          choose: [
            'El equipo ya usa 1Password y no tiene cuenta de AWS ni de Azure.',
            'Quieres que las personas gestionen los secretos de las aplicaciones en la misma app que sus contraseñas.',
          ],
        },
      ],
      notTitle: 'Cuándo no elegir Envilder',
      notDesc:
        'Envilder encaja cuando AWS SSM Parameter Store o Azure Key Vault ya guardan tus secretos y quieres un único mapa revisable por encima. No es la herramienta adecuada cuando:',
      notItems: [
        'Necesitas un panel donde gente que no usa un terminal gestione los secretos. Envilder no tiene interfaz: los valores se cambian en la consola de AWS o Azure, o con envilder --push.',
        'Necesitas rotación de secretos o secretos dinámicos. Envilder lee y escribe valores; no los rota.',
        'Necesitas una caja fuerte alojada, o no tienes cuenta de AWS ni de Azure. Envilder solo lee cajas fuertes que ya tienes.',
        'Quieres secretos versionados en Git de forma cifrada. Envilder solo versiona nombres y rutas, así que SOPS o dotenvx encajan mejor.',
        'Necesitas un controlador que sincronice secretos a objetos Secret nativos de Kubernetes. Envilder resuelve los valores en un job o un proceso y no incluye ningún operador.',
        'Necesitas un backend distinto de AWS SSM Parameter Store o Azure Key Vault. AWS Secrets Manager y Google Cloud Secret Manager no están disponibles.',
        'Necesitas flujos de aprobación, historial de cambios o registros de auditoría dentro de la herramienta. Envilder no añade ninguno: usa lo que ofrecen AWS o Azure.',
      ],
      modesTitle: 'Elige el modo: ¿dónde deben resolverse los secretos?',
      modesDesc:
        'El mismo envilder.json funciona en todos los modos, así que la elección depende de dónde hacen falta los valores, no del archivo de mapeo.',
      thScenario: 'Escenario',
      thUse: 'Usa',
      thWhy: 'Por qué',
      modeRows: [
        {
          scenario: 'Desarrollo local',
          use: 'envilder exec',
          why: 'Arranca tu comando con los valores en su entorno y no escribe ningún archivo .env. Descarga a un archivo .env solo cuando una herramienta lo necesite.',
        },
        {
          scenario: 'CI/CD en GitHub',
          use: 'La GitHub Action',
          why: 'Tras un paso de inicio de sesión OIDC separado (configure-aws-credentials o azure/login), exporta los valores, con enmascarado en los logs, a los pasos siguientes del job.',
        },
        {
          scenario:
            'AWS Lambda, Azure Functions, Container Apps, ECS/Fargate y App Service',
          use: 'Los SDK para .NET, Python y Node.js',
          why: 'Resuelven los valores dentro de la aplicación al arrancar, con la identidad que le da la plataforma, como un rol IAM o una identidad administrada. Sin archivo ni proceso adicional.',
        },
      ],
      modesNote:
        'Los equipos que despliegan en funciones serverless o contenedores gestionados sin equipo de plataforma pueden usar los SDK tal cual: no hay nada que instalar en el host.',
      commentLocal:
        '# Desarrollo local: valores solo en el entorno del comando',
      commentFile: '# Cuando una herramienta necesita un archivo .env',
      sourcesTitle: 'Fuentes',
      sourcesDesc:
        'Las afirmaciones sobre otras herramientas salen de su documentación oficial, leída en noviembre de 2026 (varlock y la CLI de 1Password, en enero de 2027). Los productos cambian, así que consulta sus páginas para ver el estado actual.',
      sources: [
        {
          label: 'Doppler: guía de la CLI',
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
          label: 'Doppler: índice de la documentación',
          href: 'https://docs.doppler.com/llms.txt',
        },
        {
          label: 'Infisical: README',
          href: 'https://github.com/Infisical/infisical#readme',
        },
        {
          label: 'Infisical: sincronización con AWS Parameter Store',
          href: 'https://infisical.com/docs/integrations/secret-syncs/aws-parameter-store',
        },
        {
          label: 'Infisical: sincronización con Azure Key Vault',
          href: 'https://infisical.com/docs/integrations/secret-syncs/azure-key-vault',
        },
        {
          label: 'chamber: README',
          href: 'https://github.com/segmentio/chamber#readme',
        },
        {
          label: 'SOPS: documentación',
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
          label: 'varlock: plugins',
          href: 'https://varlock.dev/plugins/overview/',
        },
        {
          label: 'CLI de 1Password: variables de entorno',
          href: 'https://www.1password.dev/cli/secrets-environment-variables',
        },
      ],
      relatedTitle: 'Relacionado',
      related: [
        {
          path: '/docs/getting-started/',
          label: 'Empieza con Envilder',
        },
        {
          path: '/docs/guides/ssm-to-env/',
          label: 'Carga parámetros de AWS SSM en un archivo .env',
        },
        {
          path: '/docs/guides/azure-key-vault-to-env/',
          label: 'Sincroniza secretos de Azure Key Vault en un archivo .env',
        },
        {
          path: '/docs/guides/github-actions-ssm/',
          label: 'Carga parámetros de AWS SSM en GitHub Actions',
        },
        {
          path: '/docs/cli/exec/',
          label: 'Referencia de envilder exec',
        },
        {
          path: '/docs/github-action/',
          label: 'Referencia de la GitHub Action',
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
      flowTitle: 'Cómo funciona',
      flowItems: [
        'El job pide un token OIDC a GitHub. aws-actions/configure-aws-credentials lo cambia por credenciales de corta duración de un rol IAM que solo confía en tu repositorio y rama. No se guarda ninguna clave de acceso de AWS en GitHub.',
        'La Envilder Action lee envilder.json y llama a ssm:GetParameter, con descifrado, una vez por variable, con esas credenciales. No inicia sesión en AWS por sí misma.',
        'Cada valor se registra para el enmascarado de logs de GitHub y después se exporta al entorno de todos los pasos siguientes del mismo job.',
      ],
      prereqTitle: 'Requisitos previos',
      prereqItems: [
        'Parámetros en SSM Parameter Store, en una sola cuenta y región. Los parámetros SecureString funcionan: la acción los lee con descifrado.',
        'Un proveedor de identidad OpenID Connect de IAM para token.actions.githubusercontent.com en esa cuenta, con audience sts.amazonaws.com. Se crea una sola vez por cuenta.',
      ],
      prereqMapDesc:
        'Un envilder.json en el repositorio, con una entrada por variable, cada una apuntando al nombre de un parámetro:',
      prereqMapNote:
        'Para crear los parámetros y este archivo desde cero, sigue la',
      prereqMapLink: 'guía SSM a .env',
      iamTitle: 'Crea el rol IAM',
      iamTrustDesc:
        'La política de confianza deja que GitHub asuma el rol para la audience sts.amazonaws.com y para un solo subject: la rama main de este repositorio. Sustituye el ID de la cuenta, la organización y el repositorio:',
      iamTrustNote:
        'Un job que apunta a un entorno de GitHub, una etiqueta o una pull request envía un sub distinto, igual que los repositorios que usan subject claims inmutables. La referencia de GitHub Action lista cada forma.',
      iamTrustLink: 'Referencia de GitHub Action: entornos y subjects OIDC',
      iamPolicyDesc:
        'Adjunta una política de permisos que permita solo lo que llama Envilder: ssm:GetParameter, una vez por variable, sobre los parámetros de esta aplicación. Nunca lista, escribe ni elimina parámetros.',
      iamPolicyNote:
        'Los parámetros cifrados con la clave por defecto aws/ssm no necesitan nada más. Añade kms:Decrypt sobre la clave solo si usan una clave KMS gestionada por el cliente. El ARN debe llevar la región de los parámetros.',
      workflowTitle: 'Añade Envilder al workflow',
      workflowDesc:
        'Inicia sesión primero con configure-aws-credentials y después ejecuta la acción. El job necesita id-token: write para pedir el token OIDC. Todos los pasos siguientes leen DB_PASSWORD y API_TOKEN como variables de entorno normales:',
      commentOidc: 'Permite que el job pida un token OIDC',
      commentUse: 'DB_PASSWORD y API_TOKEN están definidas en este paso',
      workflowOutputDesc:
        'El log del paso lista cada variable con el valor enmascarado y termina con esta línea:',
      workflowProviderNote:
        'provider: aws se escribe a propósito. Sin eso, el proveedor sale de $config.provider en el archivo de mapa y por defecto es aws. El input prevalece sobre el archivo de mapa, así que este job lee SSM aunque el archivo nombre otro proveedor.',
      workflowRegionNote:
        'La región viene de aws-region en el paso de credenciales, que exporta AWS_REGION y AWS_DEFAULT_REGION. Envilder lee primero AWS_REGION, luego AWS_DEFAULT_REGION, y termina en us-east-1 si no encuentra ninguna. Un parámetro guardado en otra región se reporta como no encontrado.',
      workflowScopeNote:
        'Los valores llegan a los pasos siguientes a través del archivo GITHUB_ENV del runner, así que todos los pasos siguientes de este job pueden leerlos, incluidas las acciones de terceros. Los otros jobs no reciben nada: ejecuta la acción en cada job que necesite los valores.',
      inputsNote:
        'Este workflow solo define map-file y provider. Los demás inputs y la salida están descritos en la',
      inputsLink: 'referencia de GitHub Action',
      modesTitle: 'Cuando solo un paso necesita los secretos',
      modesDesc:
        'El modo por defecto comparte los valores con el resto del job. Dos inputs lo reducen.',
      modeCommandTitle: 'Ejecuta un solo comando',
      modeCommandDesc:
        'Con command, la acción lo ejecuta con bash, y los secretos solo existen para ese comando y los procesos que inicia. Los pasos siguientes no los ven, y el paso termina con el código de salida del comando. Si falta un parámetro o está vacío, el comando no se inicia.',
      modeCliDesc:
        'Lo mismo con la CLI en un paso run necesita Node.js 22.12 o superior, así que configúralo antes:',
      modeCliNote:
        'La CLI resuelve el mismo archivo de mapa y sale con 125, sin iniciar tu comando, cuando no se puede leer un parámetro. Deja su stderr en el log del paso: lleva los registros de máscaras. La Action no necesita ningún paso previo y ejecuta la versión empaquetada con su etiqueta, mientras que npx envilder descarga la última CLI publicada salvo que fijes una con npx envilder@<version>.',
      modeFileTitle: 'Escribe un archivo para una herramienta que lo necesita',
      modeFileDesc:
        'Algunas herramientas leen un archivo en lugar del entorno, por ejemplo docker compose --env-file. Usa env-file y ponlo bajo runner.temp, fuera del espacio de trabajo. La salida env-file-path devuelve la ruta que has pasado:',
      modeFileNote:
        'Este modo escribe los valores en texto plano en el runner: no subas nunca ese archivo como artifact ni lo metas en una caché. Un parámetro que falta es solo un aviso aquí, así que comprueba que el resumen cuente todas las variables. env-file y command no se pueden combinar.',
      modesMore: 'Referencia de GitHub Action: elegir un modo',
      maskTitle: 'Qué se enmascara en los logs',
      maskDesc:
        'GitHub oculta un valor en el log solo después de que algo lo registre. Esto es lo que hacen la acción y la CLI:',
      maskItems: [
        'La Action registra cada valor que lee con una orden de workflow ::add-mask::, en los tres modos. En los modos por defecto y command espera a que los registros se hayan escrito antes de exportar los valores o iniciar el comando, y se detiene sin exportar nada si un registro falla.',
        'Envilder imprime cada variable con el valor con asteriscos: un valor de más de 10 caracteres conserva los tres últimos, uno más corto va todo con asteriscos. Las rutas de parámetro también conservan los tres últimos caracteres.',
        'El enmascarado compara el texto exacto. Una copia transformada de un valor, por ejemplo codificada en base64, no se reconoce y se imprime en claro. El enmascarado solo afecta al log: no protege un archivo, un artifact ni una caché.',
        'Los errores que vienen de AWS se imprimen tal como los devuelve AWS y pueden contener el ARN completo del parámetro.',
      ],
      maskCliNote:
        'Si ejecutas la CLI tú mismo en lugar de la Action, envilder exec registra las máscaras cuando GITHUB_ACTIONS es true. Envilder sin subcomando, que escribe un archivo .env, no registra ninguna máscara en un workflow e imprime los tres últimos caracteres de los valores largos. En CI, prefiere la Action o envilder exec.',
      errorsTitle: 'Errores habituales',
      thMessage: 'Mensaje',
      thFix: 'Solución',
      errAssumeFix:
        'Lo muestra configure-aws-credentials, antes de que se ejecute Envilder. El sub o el aud de la política de confianza no coincide con el token, o falta el proveedor de identidad en esta cuenta. El sub cambia con la rama, etiqueta, pull request o entorno de la ejecución.',
      errIdTokenLabel: 'El paso de credenciales falla al obtener un ID token',
      errIdTokenFix:
        'Al job le falta id-token: write, así que GitHub no le da ningún token OIDC. Añádelo a nivel de workflow o de job, junto con contents: read. El texto exacto depende de la versión de la acción, así que busca un mensaje sobre el ID token.',
      errRegionFix:
        'configure-aws-credentials siempre requiere aws-region. Defínela en ese paso: también fija la región que usa Envilder.',
      errNoCredsFix:
        'Se muestra bajo WHY? en el log de Envilder. Ninguna credencial ha llegado a Envilder: falta el paso de credenciales, va después del paso de Envilder o está en otro job. Las credenciales no pasan de un job a otro.',
      errDeniedFix:
        'El rol se ha asumido pero su política no cubre ese parámetro. Compara el ARN de Resource, región incluida, con el parámetro del mensaje. Un mensaje parecido sobre kms:Decrypt significa que al rol o a la política de la clave le falta ese permiso.',
      errNotFoundFix:
        'El motivo que se muestra bajo WHY? cuando GetParameter no encuentra el parámetro. Revisa el nombre y compara la región de la línea de identidad con la región del parámetro. El paso falla en los modos por defecto y command, y solo avisa con env-file.',
      errBothFix: 'Define solo uno de los dos inputs.',
      errBlockedFix:
        'Una variable del mapa es uno de los nombres que el runner no deja definir en GITHUB_ENV. Cámbiale el nombre, o usa command o env-file.',
      errorsMore: 'Hay más casos, como credenciales caducadas y Azure, en la',
      altTitle: 'Comparado con otras formas de leer SSM en un workflow',
      altDesc:
        'La alternativa simple es un paso run con la AWS CLI, que viene preinstalada en los runners Ubuntu alojados por GitHub, después del paso de credenciales. Para uno o dos parámetros funciona:',
      altComment:
        'Enmascara cada línea del valor antes de que nada pueda imprimirla',
      altPoints: [
        'Cada parámetro necesita su comando, y los nombres viven en el workflow en lugar de en un archivo de mapa que los desarrolladores también usan en local con la CLI.',
        'Tienes que enmascarar el valor antes de escribirlo, y un valor con salto de línea no puede usar la forma NAME=value: GITHUB_ENV necesita su sintaxis de delimitador multilínea.',
        '--with-decryption es fácil de olvidar: sin eso un SecureString vuelve como texto cifrado.',
      ],
      altFair:
        'Para uno o dos parámetros el script es más corto y no necesita ninguna acción adicional. Envilder empieza a compensar con varias variables, un archivo de mapa compartido con el desarrollo local y un paso que falla si falta cualquier parámetro.',
      altMarketplace:
        'Otras acciones del GitHub Marketplace también leen parámetros SSM. Antes de elegir una, comprueba qué enmascara, qué acciones IAM necesita (GetParameter o GetParametersByPath), si un parámetro que falta hace fallar el paso, y cómo se versiona y se mantiene. Para Envilder las respuestas son cada valor, solo ssm:GetParameter, y sí en los modos por defecto y command. Esta guía no compara otras acciones una por una.',
      relatedTitle: 'Páginas relacionadas',
      relatedGha:
        'Referencia de GitHub Action: cada input, los tres modos y Azure',
      relatedAws: 'Configuración del proveedor AWS SSM',
      relatedSsm: 'Guía SSM a .env: crea los parámetros y el archivo de mapa',
      relatedExec: 'Referencia de envilder exec',
      relatedMap: 'Referencia del archivo de mapa',
    },
    guideDotnetParameterStore: {
      paramsTitle: 'Crea los parámetros',
      paramsDesc:
        'Los dos enfoques leen los mismos dos parámetros. Créalos con la CLI de AWS en la región que usará tu aplicación (los valores son de prueba; Api/Token es un String simple y Database/Password un SecureString):',
      paramsNote:
        'Los nombres están elegidos para que los dos enfoques den las mismas claves de configuración: /my-app/dev/Database/Password pasa a ser Database:Password en ambos, así que el código que lee los valores no cambia al cambiar de enfoque.',
      officialTitle: 'Opción 1: el proveedor de AWS',
      officialInstallDesc:
        'Amazon.Extensions.Configuration.SystemsManager es el proveedor de Systems Manager que AWS publica en el repositorio aws/aws-dotnet-extensions-configuration. También cubre AppConfig. Los fragmentos de esta sección compilan con la versión 7.1.1, que apunta a netstandard2.0 y net8.0.',
      officialProgramDesc:
        'Pasa el prefijo de ruta a AddSystemsManager. El proveedor carga todos los parámetros que hay por debajo:',
      officialProgramComment:
        'Carga todos los parámetros bajo el prefijo y lo quita de las claves',
      officialKeysDesc:
        'El prefijo se elimina del nombre del parámetro y cada / pasa a ser un : en la clave de configuración:',
      thParameter: 'Nombre del parámetro',
      thKey: 'Clave de configuración',
      officialKeysNote:
        'Como las claves no llevan el prefijo, pasar de /my-app/dev/ a /my-app/prod/ cambia una sola cadena y nada más.',
      officialOptionsDesc:
        'Los demás ajustes se pasan con otras sobrecargas de AddSystemsManager. Este bloque fija el perfil y la región de AWS en el código y recarga cada cinco minutos, y después carga solo una lista de nombres:',
      officialOptionsCommentReload:
        'Perfil y región en el código, recarga cada cinco minutos',
      officialOptionsCommentNames:
        'Solo estos parámetros, leídos con GetParameters en lugar de GetParametersByPath',
      officialOptionsItems: [
        'reloadAfter es un TimeSpan pasado el cual el proveedor recarga en una tarea en segundo plano. Sin él, el proveedor no recarga.',
        'La sobrecarga que recibe una lista de nombres llama a GetParameters, en lotes de diez, en lugar de GetParametersByPath. El README dice que esto puede reducir el throttling.',
        'La configuración del cliente de AWS también puede venir de AWSOptions en la sección AWS de la configuración (Profile, Region), como describe el README.',
        'El objeto de opciones, SystemsManagerConfigurationSource, tiene además un indicador Optional y un callback OnLoadException. Deciden qué ocurre cuando una carga falla, así que lee el repositorio antes de depender de ellos.',
      ],
      officialIamDesc:
        'El README concede ssm:GetParametersByPath sobre el ARN del parámetro con el prefijo seguido de *. El proveedor pide los valores con descifrado, así que un SecureString también necesita kms:Decrypt sobre su clave:',
      officialIamNotes: [
        'Si cargas por nombre con la sobrecarga de arriba, la llamada es GetParameters, que el ejemplo de política del README no incluye. Concede ssm:GetParameters sobre el mismo ARN en ese caso.',
        'Adapta la región, el ID de cuenta y el ID de la clave a los tuyos.',
      ],
      envilderTitle: 'Opción 2: el SDK .NET de Envilder',
      envilderInstallDesc:
        'Envilder es un paquete NuGet que lee un archivo de mapa JSON y expone los valores como claves de IConfiguration. Apunta a netstandard2.0, así que funciona con cualquier versión de .NET con soporte.',
      envilderMapDesc:
        'Lista cada variable con el nombre completo de su parámetro. Una / en una clave pasa a ser un : en la clave de configuración, y el proveedor es aws salvo que el archivo diga otra cosa:',
      envilderProgramDesc:
        'Después añade el archivo de mapa al constructor de configuración:',
      envilderProgramComment: 'Carga las variables listadas en envilder.json',
      envilderBehaviourTitle: 'Cómo se comporta',
      envilderBehaviourItems: [
        'El archivo de mapa se lee al llamar a AddEnvilder: si no existe lanza FileNotFoundException, y una clave con caracteres fuera de letras, dígitos, _ . - y / lanza FormatException.',
        'Los valores se leen una sola vez, al construir la configuración, con una llamada GetParameter por variable y con descifrado, así que los SecureString llegan en texto plano. No hay recarga.',
        'Un parámetro que no existe se omite sin error. La clave no aparece en IConfiguration, y un valor de appsettings para la misma clave sigue vigente, así que comprueba las claves de las que dependes.',
        'Cualquier otro fallo detiene la construcción con una excepción: un endpoint inaccesible, acceso denegado, una sesión SSO caducada (SsoSessionExpiredException) o credenciales caducadas (ExpiredCredentialsException).',
        'El mismo envilder.json funciona con la CLI de Envilder, con envilder exec y con la GitHub Action, así que los scripts y los pipelines leen la misma lista de variables.',
      ],
      envilderProviderNote:
        'El archivo de mapa elige el proveedor. Con "provider": "azure" y un "vaultUrl" en $config, el mismo C# lee secretos de Azure Key Vault y se autentica con DefaultAzureCredential. "profile" elige un perfil con nombre de AWS. Un vaultUrl con el proveedor AWS, o un profile con Azure, lanza InvalidOperationException.',
      envilderRegionNote:
        'Define tú mismo AWS_REGION en lugar de confiar en un valor por defecto. Con un perfil, Envilder usa primero la región del perfil, después AWS_REGION o AWS_DEFAULT_REGION, y acaba en us-east-1 si no encuentra ninguna.',
      envilderIamDesc:
        'Envilder llama a ssm:GetParameter con descifrado una vez por parámetro del mapa, así que necesita la política de abajo, la misma que en la guía de SSM a .env:',
      envilderIamNote:
        'No necesita ningún permiso de listado, y solo concede los parámetros que puedes nombrar.',
      layerTitle: 'Deja los ajustes no secretos en appsettings.json',
      layerDesc:
        'Los dos proveedores son fuentes de configuración normales, así que el orden decide quién gana. Añade los secretos después de appsettings.json y deja en el archivo solo valores por defecto que no sean secretos:',
      layerInstallDesc:
        'AddJsonFile viene en un paquete propio. Un proyecto de consola tiene que instalarlo (ASP.NET Core ya lo incluye):',
      layerComment:
        'Primero los valores por defecto no secretos, encima los parámetros',
      layerNote:
        'Una fuente añadida más tarde sobrescribe las anteriores. Con Envilder, una clave cuyo parámetro no existe no añade nada, así que se mantiene el valor de appsettings.',
      compareTitle: 'Comparativa',
      compareDesc:
        'Lo que hace cada uno, según el README y el código fuente del proveedor oficial y según el código fuente del SDK de Envilder:',
      thAspect: 'Aspecto',
      thOfficial: 'AddSystemsManager',
      thEnvilder: 'AddEnvilder',
      compareRows: [
        {
          label: 'Paquete',
          official:
            'Amazon.Extensions.Configuration.SystemsManager (Apache 2.0)',
          envilder: 'Envilder (MIT)',
        },
        {
          label: 'Qué listas',
          official: 'Un prefijo de ruta, opcionalmente con nombres por debajo',
          envilder:
            'Una entrada por variable con el nombre completo del parámetro',
        },
        {
          label: 'Nombres de las claves',
          official: 'El nombre del parámetro sin el prefijo, con : por /',
          envilder: 'La clave del archivo de mapa, con : por /',
        },
        {
          label: 'Llamadas a AWS',
          official:
            'GetParametersByPath (recursiva, paginada) o GetParameters en lotes de diez',
          envilder: 'GetParameter una vez por variable',
        },
        {
          label: 'Acciones IAM',
          official:
            'ssm:GetParametersByPath (ssm:GetParameters por nombres), kms:Decrypt para SecureString',
          envilder: 'ssm:GetParameter, kms:Decrypt para SecureString',
        },
        {
          label: 'SecureString',
          official: 'Descifrado al cargar',
          envilder: 'Descifrado al cargar',
        },
        {
          label: 'Recarga mientras se ejecuta',
          official: 'Sí, con reloadAfter',
          envilder: 'No, se lee una vez al construir',
        },
        {
          label: 'Parámetro nuevo bajo el prefijo',
          official: 'Se recoge sin cambiar el código',
          envilder: 'Hace falta una línea nueva en el archivo de mapa',
        },
        {
          label: 'Otras fuentes de AWS',
          official: 'AppConfig, y Secrets Manager mediante rutas reservadas',
          envilder: 'Ninguna',
        },
        {
          label: 'Azure Key Vault',
          official: 'No',
          envilder: 'Sí, con provider azure en el archivo de mapa',
        },
        {
          label: 'Mismo archivo para la CLI y la GitHub Action',
          official: 'No',
          envilder: 'Sí',
        },
      ],
      chooseTitle: 'Cuándo elegir cada uno',
      chooseOfficialTitle: 'El proveedor de AWS encaja cuando',
      chooseOfficialItems: [
        'Tu aplicación solo se ejecuta en AWS y carga todo un prefijo de ruta. El prefijo es el contrato, y un parámetro nuevo por debajo aparece sin tocar el código.',
        'Los valores deben cambiar mientras la aplicación se ejecuta y quieres que reloadAfter los recoja.',
        'Ya usas AppConfig, o Secrets Manager mediante las rutas reservadas de Parameter Store, y quieres un solo paquete para todo.',
        'Prefieres un paquete de AWS y ninguna herramienta adicional.',
      ],
      chooseEnvilderTitle: 'Envilder encaja cuando',
      chooseEnvilderItems: [
        'El mismo archivo de mapa debe dirigir también el desarrollo local (envilder exec o un archivo .env) y el CI (la GitHub Action), de modo que la aplicación, los scripts y los pipelines lean una sola lista.',
        'Mapeas variable a variable, con nombres que no comparten un prefijo, y quieres esa lista en Git.',
        'También usas Azure Key Vault y quieres cambiar el proveedor en el archivo de mapa en lugar del C#.',
      ],
      chooseNote:
        'Si solo trabajas en AWS y solo necesitas la configuración dentro del proceso .NET, el proveedor oficial es menos que adoptar. Envilder compensa cuando el archivo de mapa se comparte más allá de la aplicación.',
      localTitle: 'Pruébalo en local con LocalStack',
      localDesc:
        'Puedes ejecutar los dos programas sin cuenta de AWS. LocalStack emula Parameter Store, y AWS_ENDPOINT_URL hace que el SDK de AWS para .NET envíe allí sus llamadas. La salida de abajo se produjo con localstack/localstack:4.14.0, que arranca sin token de autenticación. Las imágenes más nuevas necesitan LOCALSTACK_AUTH_TOKEN.',
      localWarn:
        'Define las cinco variables en el mismo shell (AWS CLI v1 lee AWS_DEFAULT_REGION, no AWS_REGION), y ejecuta en él los comandos aws ssm put-parameter de la primera sección. Sin AWS_ENDPOINT_URL, los dos proveedores llaman al AWS real con las credenciales ficticias y fallan.',
      statusSet: 'definido',
      statusMissing: 'ausente',
      localOutputDesc:
        'Cada programa imprime solo si un valor está definido, así ningún secreto llega a la consola. Los dos imprimen lo mismo:',
      localMissingNote:
        'Se diferencian cuando falta un parámetro. Con la entrada del archivo de mapa "Stripe/Key": "/my-app/dev/Stripe/Key" para un parámetro que no existe, Envilder la omite y la clave se lee como ausente, mientras que el enfoque del prefijo simplemente no tiene esa clave. En ambos casos, si no se puede llegar a AWS se lanza una excepción.',
      relatedTitle: 'Páginas relacionadas',
      relatedSdk: 'Referencia del SDK .NET',
      relatedSsm: 'Carga parámetros SSM en un archivo .env',
      relatedGha: 'Carga parámetros SSM en GitHub Actions',
      localTestsDesc:
        'Para ejecutar toda una suite de tests así, con dotnet test lanzado a través de envilder exec, consulta',
      relatedLocalstack:
        'Ejecuta tests de integración contra LocalStack sin archivo .env',
      relatedAlternatives: 'Envilder y sus alternativas',
      relatedAws: 'Configuración del proveedor AWS SSM',
      relatedMap: 'Referencia del archivo de mapa',
    },
    guideLocalstackIntegrationTests: {
      flowTitle: 'Cómo funciona',
      flowItems: [
        'LocalStack ejecuta un emulador de AWS Systems Manager Parameter Store (SSM) en un contenedor Docker, con la pasarela en el puerto 4566.',
        'Envilder lee un archivo de mapa y llama a ssm:GetParameter, con descifrado, una vez por variable. El SDK de AWS dentro de Envilder envía esas llamadas a LocalStack porque AWS_ENDPOINT_URL apunta allí.',
        'Envilder inicia el comando de tus tests con los valores en el entorno. Si falta un parámetro, está vacío o no se puede leer, el comando no se inicia y Envilder sale con 125.',
        'En este modo Envilder no lee ni escribe ningún archivo .env.',
      ],
      prereqTitle: 'Requisitos previos',
      prereqItems: [
        'Docker, para ejecutar LocalStack.',
        'Node.js 22.12 o superior, porque la CLI de Envilder es un paquete de Node.js. Vale también para proyectos .NET y Python: solo el comando de tests es tuyo. Instala la CLI con npm install -g envilder, o antepón npx a los comandos envilder de esta guía.',
        'Un comando de tests que lea su configuración de variables de entorno, como npm test, dotnet test o pytest.',
      ],
      startTitle: 'Inicia LocalStack',
      startDesc:
        'Inicia el contenedor y publica el puerto de la pasarela. El token de autenticación pasa desde tu shell sin escribirlo en el comando:',
      startComposeDesc: 'Lo mismo con Docker Compose:',
      startTokenNote:
        'Las imágenes recientes de LocalStack no arrancan sin un token de autenticación. Cuando se escribió esta guía, localstack/localstack y localstack/localstack:stable (versión 2026.10.7) salían al arrancar con License activation failed. LocalStack anunció el cambio con la versión 2026.03.0, y las ejecuciones de CI necesitan un token de autenticación de CI. Consulta la página de precios de LocalStack para ver qué plan encaja con tu uso.',
      startOldNote:
        'Las versiones publicadas antes de ese cambio todavía arrancan sin token. La salida de esta página se obtuvo con localstack/localstack:4.14.0, iniciada con docker run y sin token. Es anterior al cambio, así que considérala una solución provisional y no una opción por defecto.',
      startHealthNote:
        'LocalStack responde en http://127.0.0.1:4566/_localstack/health cuando está listo.',
      pointTitle: 'Apunta Envilder a LocalStack',
      pointDesc:
        'Envilder no tiene ninguna opción para LocalStack, y el archivo de mapa no tiene ningún campo de endpoint: $config solo acepta provider, vaultUrl y profile. Envilder no pasa ningún endpoint a su cliente de AWS, así que el SDK de AWS para JavaScript que usa la CLI aplica su propia resolución, y esa lee AWS_ENDPOINT_URL del entorno. Define cuatro variables en el shell que ejecuta Envilder:',
      pointItems: [
        'AWS_ENDPOINT_URL: la pasarela de LocalStack, http://127.0.0.1:4566.',
        'AWS_REGION: cualquier región. Hay que sembrar y leer con la misma, porque los parámetros se guardan por región. Envilder lee primero AWS_REGION, luego AWS_DEFAULT_REGION, y termina en us-east-1 si no encuentra ninguna. Los ejemplos también fijan AWS_DEFAULT_REGION con el mismo valor, porque algunos SDK que usan tus tests (como boto3) solo leen esa.',
        'AWS_ACCESS_KEY_ID y AWS_SECRET_ACCESS_KEY: valores ficticios como test. LocalStack acepta cualquier credencial, pero el SDK necesita alguna.',
      ],
      pointBashDesc: 'En bash o zsh:',
      pointPowershellDesc: 'En PowerShell:',
      pointRealAwsWarn:
        'Define las cuatro en el mismo shell. Sin AWS_ENDPOINT_URL, Envilder llama al AWS real con las credenciales ficticias y falla con The security token included in the request is invalid. Mantén igualmente las credenciales ficticias: así un error en el endpoint nunca puede llegar a una cuenta real.',
      pointGitBashNote:
        'En Git Bash en Windows, un argumento que empieza por / como --secret-path=/my-app/test/db-password se reescribe como una ruta de Windows antes de que Envilder lo vea, y el push usa un nombre equivocado: C:/Program Files/Git/.... Define antes MSYS_NO_PATHCONV=1, o usa PowerShell.',
      seedTitle: 'Siembra los parámetros de prueba',
      seedDesc:
        'Escribe los valores que leerá Envilder. Un push por variable crea el parámetro en LocalStack y guarda la relación en el archivo de mapa, así que no hace falta escribirlo a mano. --push se escribe a propósito aunque un push con --key, --value y --secret-path no lo necesita:',
      seedOutputDesc:
        'Cada push imprime el valor y la ruta con asteriscos y solo conserva sus tres últimos caracteres:',
      seedMapDesc: 'El archivo de mapa contiene ahora las dos relaciones:',
      seedMapNote:
        '--map=envilder.test.json y --provider=aws se escriben a propósito. Con un --map explícito, un push crea este archivo y nunca toca un envilder.json que tu proyecto ya tenga. Hacer push de una variable que ya está en el mapa deja el archivo como está.',
      seedCommitNote:
        'El archivo de mapa contiene nombres de parámetros, no valores: haz commit, para que tu equipo y el CI usen el mismo. Los valores solo existen dentro del contenedor, así que desaparecen cuando lo eliminas. Vuelve a sembrar al inicio de cada ejecución.',
      runTitle: 'Ejecuta los tests con envilder exec',
      runDesc:
        'Pon envilder exec delante del comando de tests, con el mismo --map y --provider. Todo lo que va después de -- es tu comando:',
      runCheckDesc:
        'Para ver qué recibe un comando, ejecuta uno que imprima qué variables están definidas, nunca sus valores:',
      runCheckOutputDesc:
        'La primera línea es Envilder en stderr, el resto es tu comando. Ejecuta el mismo script sin Envilder y las dos variables salen como ausentes: el shell nunca las ha tenido.',
      runInheritNote:
        'Tu comando hereda todo el entorno del shell, incluidos AWS_ENDPOINT_URL y las credenciales ficticias. Un test que crea su propio cliente de AWS en el mismo proceso también habla con LocalStack, siempre que su SDK lea AWS_ENDPOINT_URL. Los tests de aceptación de los SDK de .NET y Python de este repositorio usan la misma variable.',
      runProviderNote:
        '--provider=aws prevalece sobre $config.provider y --map elige el archivo, así que un envilder.json olvidado en la carpeta, o un archivo de mapa que nombre Azure, no pueden cambiar lo que lee este comando.',
      runExitDesc:
        'Envilder sale con el código de salida de tu comando, así que un test que falla hace fallar el paso o el script que lo llamó. El código 125 es de Envilder mismo: no pudo iniciar tu comando.',
      runMissingTitle: 'Un secreto que falta detiene la ejecución',
      runMissingDesc:
        'El modo exec falla en cerrado. Si el archivo de mapa lista un parámetro que nunca se sembró, aquí STRIPE_KEY, el comando no se inicia:',
      runMissingOutputDesc:
        'El código de salida es 125. Tus tests nunca se ejecutan con un entorno a medio configurar, que es el fallo que de otro modo aparece como una referencia nula o una clave ausente confusa dentro de un test.',
      runDiskNote:
        'En modo exec Envilder no lee ni escribe ningún archivo .env: los valores se resuelven una vez, en memoria, y se entregan a tu comando a través del entorno. Eso solo cubre a Envilder. Tus tests, o una herramienta que inicien, pueden escribir los valores donde quieran.',
      ciTitle: 'Ejecútalo en GitHub Actions',
      ciDesc:
        'Un contenedor de servicio inicia LocalStack junto al job. Las variables se definen a nivel de job, así que todos los pasos, tests incluidos, las ven. Las credenciales de AWS son valores ficticios: no interviene ningún rol OIDC, porque nada llega a una cuenta real:',
      commentWait: 'Espera a que LocalStack responda',
      commentSeed: 'Siembra los parámetros de prueba',
      commentRun: 'Ejecuta los tests con los secretos en el entorno',
      ciNotes: [
        'El servicio lee LOCALSTACK_AUTH_TOKEN de un secreto del repositorio. Usa un token de autenticación de CI, y fija la etiqueta de la imagen en tu workflow para que una nueva versión de LocalStack no pueda cambiar tu pipeline.',
        'Este workflow se escribió a partir de la documentación de GitHub Actions y de LocalStack y de los comandos anteriores. A diferencia del flujo local, no se ejecutó en un runner alojado mientras se escribía esta guía.',
        'npx envilder descarga la última CLI publicada salvo que fijes una con npx envilder@<version>.',
      ],
      ciMore:
        'Para tests que lean parámetros SSM reales en un pipeline, con OIDC en lugar de credenciales ficticias, consulta la',
      ciMoreLink: 'guía de GitHub Actions',
      altTitle: 'La alternativa en el mismo proceso: Testcontainers y los SDK',
      altDesc:
        'Si tu código llama al SDK de Envilder en lugar de leer variables de entorno, inicia LocalStack desde los propios tests. El repositorio macalbert/envilder-examples tiene un ejemplo por cada runtime, cada uno con tests de AWS SSM contra LocalStack y de Azure Key Vault contra LocalStack for Azure:',
      altDotnet: '.NET: xUnit v3 y Testcontainers',
      altPython: 'Python: pytest, Testcontainers y uv',
      altTypescript: 'TypeScript: Vitest y Testcontainers',
      altPoints: [
        'Testcontainers inicia y detiene los emuladores desde la ejecución de los tests, así que no hay ningún paso docker run ni ningún comando de siembra.',
        'Los tests construyen ellos mismos el cliente de la nube, apuntado al emulador, y se lo entregan al cliente de Envilder. Todo lo que viene después de esa línea es el código que ejecuta tu aplicación.',
        'Los ejemplos obtienen el token de autenticación de LocalStack con Envilder de tu propia cuenta de AWS y lo pasan a los contenedores, así que ningún token queda en un archivo .env ni en el pipeline.',
      ],
      altChoose:
        'Usa envilder exec cuando tu aplicación lee variables de entorno y no quieres cambios en el código de los tests. Usa el SDK y Testcontainers cuando la aplicación misma resuelve un archivo de mapa y quieres que los tests sean dueños del ciclo de vida del emulador.',
      errorsTitle: 'Errores habituales',
      thMessage: 'Mensaje',
      thFix: 'Solución',
      errTokenFix:
        'La petición ha llegado al AWS real. AWS_ENDPOINT_URL no está definida en el shell que ejecuta Envilder, o está definida en otra terminal.',
      errRefusedFix:
        'Nada escucha en esa dirección. LocalStack no se está ejecutando, todavía está arrancando o publica otro puerto. Revisa docker ps y la URL de estado.',
      errCredsFix:
        'Ninguna credencial ha llegado a Envilder. Define AWS_ACCESS_KEY_ID y AWS_SECRET_ACCESS_KEY, aunque sean valores ficticios.',
      errNotFoundFix:
        'El parámetro no se sembró en este LocalStack, o se sembró en otra región. Vuelve a sembrarlo y compara la ruta y AWS_REGION con el push.',
      errorsMore:
        'La lista completa de códigos de salida y mensajes está en la',
      errorsMoreLink: 'referencia de envilder exec',
      relatedTitle: 'Páginas relacionadas',
      relatedExec:
        'Referencia de envilder exec: opciones, códigos de salida y entorno',
      relatedGha:
        'Guía de GitHub Actions: OIDC y parámetros SSM reales en un workflow',
      relatedSsm: 'Guía SSM a .env: crea los parámetros y el archivo de mapa',
      relatedPush: 'Referencia de envilder push: push de un solo secreto',
      relatedAws: 'Configuración del proveedor AWS SSM',
      relatedMap: 'Referencia del archivo de mapa',
    },
    pushReference: {
      tabAws: 'AWS SSM',
      tabAzure: 'Azure Key Vault',
      prereqTitle: 'Requisitos previos',
      prereqItems: [
        'La CLI de envilder. El push de un solo secreto registra el mapeo desde la 0.16.',
        'Acceso de escritura al destino: ssm:PutParameter en AWS, o el permiso Set de secretos en Azure Key Vault, por ejemplo con el rol Key Vault Secrets Officer.',
        'Para --push, un archivo de mapeo y un archivo .env con los valores. El push de un solo secreto no necesita ninguno de los dos: crea el archivo de mapeo si no existe.',
      ],
      synopsisTitle: 'Sinopsis',
      synopsisDesc:
        'Push tiene dos formas. --push sube valores de un archivo .env. --key y --secret-path juntos suben un solo secreto, con el valor que escribes cuando Envilder te lo pide o que pasas con --value; con ellos, --push es opcional, y la documentación lo escribe por claridad. No hay ningún subcomando push. --ssm-path es un alias obsoleto de --secret-path y muestra un aviso.',
      thOption: 'Opción',
      thDefault: 'Por defecto',
      thDescription: 'Descripción',
      envTitle: 'Subir un archivo .env',
      envDesc:
        'Para cada variable que declara el archivo de mapeo, Envilder lee su valor del archivo .env y lo escribe en la ruta mapeada. Las variables del archivo .env que el archivo de mapeo no declara se ignoran.',
      optPush: 'Selecciona el modo push. Obligatoria en esta forma.',
      optEnvfile: 'Archivo del que se leen los valores.',
      optMap: 'Archivo de mapeo con las variables que se suben y sus rutas.',
      optShared:
        'Igual que en el modo pull: cada opción sustituye un campo de $config, y el proveedor por defecto es aws.',
      envExample:
        'Con este archivo de mapeo y este .env, envilder --push escribe dos secretos e ignora LOG_LEVEL. Salida esperada con AWS (Azure muestra las mismas líneas sin la de identidad):',
      envRules: [
        'Una variable mapeada que no está en el archivo .env se omite con un aviso. Que el archivo .env no exista tampoco es un error: se omiten todas las variables y la ejecución sale con 0.',
        'Varias variables pueden apuntar a la misma ruta solo si tienen el mismo valor. Si no, Envilder se detiene antes de escribir nada.',
        'Los secretos se escriben en paralelo. Los errores de limitación (throttling) se reintentan hasta 5 veces con espera creciente. Cualquier otro error detiene la ejecución con código 1, y los secretos ya escritos se quedan escritos.',
      ],
      singleTitle: 'Subir un solo secreto',
      singleDesc:
        'Pasa el nombre de la variable y la ruta del secreto, y escribe el valor cuando Envilder te lo pida. Envilder escribe el secreto y registra "NOMBRE": "<ruta>" en el archivo de mapeo, para que el siguiente envilder o envilder exec lo resuelva. El valor nunca se escribe en el archivo de mapeo.',
      optKey:
        'Nombre de la variable, que se registra como clave en el archivo de mapeo.',
      optValue:
        'Valor que se guarda. No puede estar vacío. Si no lo pones, Envilder te lo pide.',
      askValue:
        'Sin --value, Envilder pide el valor en el terminal y no muestra lo que escribes, así que nunca llega al historial del shell (CLI 0.23 o posterior). Una respuesta vacía o Ctrl+C no sube nada. No pregunta si no hay un terminal interactivo o si la variable CI está definida: el comando falla en lugar de esperar. Un valor pegado con varias líneas, como una clave PEM, se rechaza: añade el mapeo a envilder.json, pon el valor en un archivo .env y ejecuta envilder --push.',
      optSecretPath:
        'Nombre del parámetro en AWS SSM, o la referencia del secreto para Key Vault. Se registra tal como se escribe.',
      optMapSingle:
        'Archivo de mapeo que registra el mapeo y aporta $config. Se crea si no existe; su directorio tiene que existir.',
      optNoMapUpdate:
        'Sube sin leer, crear ni actualizar ningún archivo de mapeo. El proveedor y el vault salen solo de las opciones.',
      singleExample:
        'En un directorio sin archivo de mapeo, sube un secreto. El comando, la salida esperada y el archivo de mapeo que crea:',
      singleAwsNote:
        'aws es el proveedor por defecto, así que no se escribe $config. Tampoco se escribe nunca --profile: el perfil es una elección local de credenciales.',
      singleAzureNote:
        'Para Azure el archivo nuevo registra $config con provider y vaultUrl, así que las ejecuciones siguientes no necesitan opciones. En el vault, el secreto se llama my-app-dev-api-key.',
      mapRulesTitle: 'Cómo se actualiza el archivo de mapeo',
      mapRules: [
        'Sin archivo: Envilder lo crea. Un archivo llamado envilder.json o envilder.*.json no recibe la línea $schema, porque los editores ya lo reconocen a través de SchemaStore; cualquier otro nombre la recibe.',
        'La variable no está en el archivo: se añade la entrada, manteniendo la sangría y los saltos de línea del archivo (✓ Added API_KEY to envilder.json).',
        'La variable ya apunta a la misma ruta: el archivo no se toca (✓ API_KEY already mapped in envilder.json, no changes).',
        'La variable apunta a otra ruta: no se sube nada y Envilder sale con 1.',
        'El archivo apunta a otro proveedor o vault que el push: el secreto se sube, el archivo se queda como está y un aviso nombra los dos destinos.',
        'El archivo de mapeo se escribe antes que el secreto. Si el push falla, Envilder restaura el archivo anterior, o borra el que ha creado, de modo que el archivo nunca lista un secreto que no se ha subido.',
      ],
      historyTitle: '--value acaba en el historial del shell.',
      historyDesc:
        'Es un argumento de la línea de comandos: el shell lo guarda, y es visible en la lista de procesos mientras el comando se ejecuta. Úsalo para valores de prueba. Para secretos reales, no lo pongas y escribe el valor cuando Envilder te lo pida, o sube desde un archivo .env con --push y borra el archivo después.',
      storeTitle: 'Cómo se guardan los valores',
      storeAws:
        'Cada valor se escribe con PutParameter como SecureString, con la sobrescritura activada: se crea un parámetro nuevo o el existente recibe una versión nueva. Envilder no pasa ninguna clave KMS, así que SSM usa la clave por defecto de la cuenta.',
      storeAzure:
        'Cada valor se escribe con Set Secret, que crea el secreto o le añade una versión nueva. El nombre del secreto es la ruta sin las barras iniciales y con el resto de barras convertidas en guiones: /my-app/dev/api-key pasa a ser my-app-dev-api-key. No cambia nada más, así que un nombre que Key Vault no acepta, por ejemplo uno con _ o ., falla con el error propio de Key Vault. Dos referencias que dan el mismo nombre en una misma ejecución son un error.',
      errorsTitle: 'Errores habituales',
      thMessage: 'Mensaje',
      thFix: 'Solución',
      errPartialFix:
        'Pasa --key y --secret-path con un valor no vacío, y --value cuando no hay un terminal interactivo en el que preguntar. Para subir un archivo .env, usa solo --push.',
      errConflictFix:
        'Usa la ruta que el archivo de mapeo ya registra, edita el archivo a mano, o añade --no-map-update.',
      errTargetFix:
        'Es un aviso: el secreto se ha subido pero no se ha registrado. Pasa --map con un archivo de mapeo para ese destino, o haz coincidir --provider y --vault-url con el archivo.',
      errValuesFix:
        'Da el mismo valor a las dos variables en el archivo .env, o mapéalas a rutas diferentes. No se ha subido nada.',
      errMissingVarFix:
        'Es un aviso: añade la variable al archivo .env, o pasa --envfile con el archivo correcto.',
      errMapDirFix:
        'Crea el directorio, o pasa una ruta --map dentro de uno que exista. No se ha subido nada.',
      errCollisionFix:
        'Usa una sola referencia por secreto de Key Vault en el archivo de mapeo.',
      errDeniedFix:
        'Las credenciales funcionan pero no pueden escribir ese parámetro. Permite ssm:PutParameter sobre su ARN.',
      errVaultFix:
        'Con --no-map-update no se lee ningún archivo de mapeo: pasa --provider=azure junto con --vault-url.',
      relatedTitle: 'Páginas relacionadas',
      relatedMap:
        'Referencia del archivo de mapeo: campos de $config y reglas de validación',
      relatedPull: 'Modo pull: escribe los secretos subidos en un archivo .env',
      relatedAzure:
        'Configuración de Azure Key Vault: roles y directivas de acceso para leer y escribir secretos',
    },
    execReference: {
      tabAws: 'AWS SSM',
      tabAzure: 'Azure Key Vault',
      prereqTitle: 'Requisitos previos',
      prereqItems: [
        'La CLI de envilder.',
        'Un archivo de mapeo y acceso de lectura a todos los secretos mapeados, igual que en el modo pull.',
        'El comando que quieres ejecutar, en el PATH o indicado con su ruta.',
      ],
      synopsisTitle: 'Sinopsis',
      separatorTitle: 'Dónde empieza tu comando: la regla del --',
      separatorDesc:
        'Las opciones de Envilder van primero. Tu comando empieza en el primer argumento que no es una opción de Envilder, o justo después de --. Todo lo que viene después se pasa al comando tal cual, aunque parezca una opción de Envilder. Solo necesitas -- cuando el propio comando empieza por -.',
      sepComment1: '# Todo es de npm',
      sepComment2: '# --map es de Envilder, el resto es de npm',
      sepComment3: '# --map=x es de npm: va después del comando',
      sepComment4: '# Lo mismo que antes, con un separador explícito',
      optionsTitle: 'Opciones',
      thOption: 'Opción',
      thDescription: 'Descripción',
      thMessage: 'Mensaje',
      optMap: 'Ruta al archivo de mapeo (por defecto: envilder.json)',
      optProfile: 'Perfil de AWS CLI. Sustituye $config.profile',
      optProvider: 'aws o azure. Sustituye $config.provider',
      optVault: 'URL de Azure Key Vault. Sustituye $config.vaultUrl',
      optionsOrderDesc:
        'Las opciones de Envilder van después de exec, nunca antes. Una opción escrita antes de exec se rechaza con el código de salida 125, y Envilder muestra el comando corregido:',
      rejectedDesc:
        'El modo exec nunca lee ni escribe ningún archivo .env ni sube nada, así que estas opciones se rechazan con el código 125 antes de cualquier llamada al proveedor. Una opción desconocida antes del comando también es un error, para que una errata como --mapp nunca llegue al comando.',
      exampleTitle: 'Ejemplo',
      exampleDesc:
        'El archivo de mapeo declara DB_PASSWORD y API_TOKEN, y el shell ya exporta una DB_PASSWORD propia. Arranca la aplicación a través de Envilder:',
      outputDesc:
        'Toda la salida de Envilder va a stderr, así que stdout es de tu comando: envilder exec -- node print.js > out.json solo escribe su salida. El resumen nombra el comando solo por el nombre del programa, porque los argumentos pueden contener secretos. Con un perfil dice (aws, profile=dev).',
      exitTitle: 'Códigos de salida',
      exitDesc:
        'Los códigos de salida siguen GNU env y docker run, de modo que puedes distinguir un fallo de Envilder del código de salida de tu comando:',
      thCode: 'Código',
      thMeaning: 'Significado',
      exitChild: 'Tu comando ha salido con el código n',
      exitSignal:
        'Tu comando ha sido detenido por la señal n (por ejemplo, 137 para SIGKILL)',
      exit125:
        'Envilder ha fallado antes de arrancar el comando: opciones incorrectas, comando que falta, ningún archivo de mapeo, secretos sin resolver o credenciales caducadas',
      exit126:
        'El comando existe pero el sistema operativo no ha dejado ejecutarlo (por ejemplo, Permission denied)',
      exit127: 'No se ha encontrado el comando',
      exitNote: 'Los modos pull y push salen con 1 cuando fallan.',
      failTitle: 'Resolución fail-closed',
      failDesc:
        'Si algún secreto falta, está vacío o no se puede leer (por ejemplo, acceso denegado), el comando no arranca: Envilder lista las variables afectadas con las rutas enmascaradas y sale con 125. El modo pull, en cambio, omite un secreto que falta. Salida cuando un secreto no existe y otro está vacío:',
      failRules: [
        'Se rechaza un valor de secreto que contiene un byte NUL, porque una variable de entorno no puede contenerlo.',
        'En Windows, se rechaza un archivo de mapeo que declara dos nombres que solo se diferencian en mayúsculas (API_KEY y api_key) antes de cualquier llamada al proveedor, porque Windows los trata como una sola variable. En Linux y macOS se mantienen los dos.',
        'Un archivo de mapeo sin variables no es un error: Envilder muestra Map file declares no variables. y arranca el comando con el entorno heredado.',
        'Los valores se resuelven una sola vez, antes de que arranque el comando. Un cambio posterior en el vault no llega a un comando en ejecución.',
      ],
      envTitle: 'Entorno',
      envDesc:
        'Tu comando hereda todo el entorno del shell que ejecuta Envilder, más todas las variables del archivo de mapeo. El archivo de mapeo gana: cuando una variable heredada tiene el mismo nombre que una mapeada, el comando ve el valor del proveedor, y Envilder muestra los nombres (nunca los valores) en stderr:',
      envWindows:
        'En Windows los nombres se comparan sin distinguir mayúsculas: un Path heredado y un PATH mapeado son la misma variable, gana el valor mapeado y el comando recibe una sola entrada. Los valores se pasan byte a byte, sin comillas, escapado ni expansión.',
      noShellDesc:
        'No interviene ningún shell: los argumentos llegan al comando como una lista. Tu propio shell sigue interpretando la línea primero, así que un $DB_PASSWORD sin comillas se expande al valor de tu shell, no al secreto, y un && sin comillas se ejecuta fuera de envilder exec. Para funciones del shell, arranca un shell explícitamente:',
      ssoTitle: 'Sesiones SSO de AWS caducadas',
      ssoDesc:
        'Cuando la sesión SSO de AWS ha caducado y stdin y stderr son un terminal, Envilder se ofrece a ejecutar aws sso login y después vuelve a intentar solo la resolución de los secretos: el comando arranca como mucho una vez. Si lo rechazas, el inicio de sesión falla o no hay terminal (en CI, por ejemplo), el código de salida es 125. Un error después de que el comando haya arrancado no se reintenta nunca.',
      signalsTitle: 'Señales',
      signalsDesc:
        'stdin, stdout y stderr se heredan y el TTY se conserva, así que los REPL y las preguntas interactivas funcionan. Ctrl+C en un terminal llega directamente al comando. SIGTERM y SIGHUP (de docker stop o Kubernetes, por ejemplo) se reenvían, y Envilder espera a que el comando termine sin ningún tiempo límite propio. Solo los recibe el hijo directo: un lanzador como npm debe detener a sus propios hijos.',
      ciTitle: 'CI y GitHub Actions',
      ciDesc:
        'En CI, da primero credenciales de la nube al job (por ejemplo con OIDC) y después ejecuta la CLI en un paso run. Solo ese paso ve los secretos. La Action de Envilder ofrece el mismo comportamiento con su input command.',
      ghaDesc:
        'Cuando GITHUB_ACTIONS=true, Envilder registra cada valor resuelto con el enmascarado de logs de GitHub (::add-mask::) en stderr antes de arrancar el comando, así que los valores que imprima salen enmascarados en el log del job.',
      ghaNote:
        'No redirijas el stderr de envilder exec fuera del log del paso (2>/dev/null, por ejemplo): el runner lee de ahí las máscaras.',
      scriptsTitle: 'Scripts de package.json',
      scriptsDesc:
        'Pon exec en tus scripts para que todo el mundo arranque el proyecto igual con npm run dev. Añade envilder como dependencia de desarrollo (npm install --save-dev envilder) para que el script lo encuentre en node_modules/.bin:',
      usesTitle: 'Otros usos habituales',
      usesDesc:
        'Cualquier herramienta que lea su configuración del entorno funciona igual. Cada línea siguiente se ejecuta con los secretos de envilder.json:',
      usesComment1: '# Contenedores: -e NOMBRE sin valor lo copia del entorno',
      usesComment2: '# Tests de integración que leen tokens del entorno',
      usesComment3:
        '# Migraciones y scripts puntuales que necesitan DATABASE_URL',
      usesComment4:
        '# Terraform lee TF_VAR_<nombre> como la variable de entrada <nombre>',
      usesComment5: '# Varios comandos con los mismos secretos',
      usesNote:
        'Docker Compose lee las referencias a variables de compose.yaml de su entorno, así que no hace falta ningún archivo .env; Docker conserva el entorno de un contenedor en sus metadatos hasta que se elimina. Marca como sensitive las variables de Terraform que contienen secretos.',
      sandboxTitle: 'No es un sandbox.',
      sandboxDesc:
        'El modo exec deja intacto un archivo .env existente: bórralo tú mismo cuando dejes el modo pull. Tu comando y todos los procesos que arranca pueden leer los secretos, incluida cualquier herramienta o agente de IA que ejecute env a través de él. Ejecuta solo comandos de confianza.',
      examplesDesc:
        'Arranca LocalStack con el token de autenticación resuelto desde AWS SSM, o recorre push, pull y exec con npx envilder:',
      errorsTitle: 'Errores habituales',
      thFix: 'Solución',
      errMissingFix: 'Añade el comando después de exec, o después de --.',
      errUnknownFix:
        'Corrige el nombre de la opción. Todo lo que hay antes del comando tiene que ser una opción de Envilder; pon tus propias opciones después del comando.',
      errNoMapFix:
        'Ejecuta envilder desde el directorio que contiene envilder.json, o pasa --map después de exec.',
      errNotFoundFix:
        'Código de salida 127. Comprueba el nombre del programa y el PATH. En Windows, cmd.exe muestra antes su propia línea de comando no reconocido.',
      errPermissionFix:
        'Código de salida 126. Haz el archivo ejecutable (chmod +x run.sh) o ejecútalo con su intérprete (sh ./run.sh).',
      errCaseFix:
        'Solo en Windows. Cambia el nombre de una de las dos variables.',
      errNulFix:
        'Quita el byte NUL del secreto, o léelo dentro del proceso con un SDK.',
      relatedTitle: 'Páginas relacionadas',
      relatedStart:
        'Primeros pasos: sube un secreto y ejecuta una aplicación con envilder exec',
      relatedMap:
        'Referencia del archivo de mapeo: campos de $config y reglas de validación',
      relatedPull:
        'Modo pull: escribe los mismos secretos en un archivo .env cuando una herramienta lo necesita',
      guideLink:
        'Guía completa de exec en GitHub: detalles de Windows y todos los mensajes de error',
    },
    customProviderGuide: {
      whenTitle: 'Cuándo usarlo',
      whenDesc:
        'Un proveedor propio sustituye el cliente de AWS o Azure que el SDK construiría a partir de $config. Dos motivos habituales:',
      whenUnsupported:
        'Tus secretos están en un almacén que Envilder aún no soporta (HashiCorp Vault, 1Password, una base de datos, una API interna).',
      whenTests:
        'Quieres probar el código de arranque con un fake en memoria: sin cuenta en la nube, sin emulador y sin variables de entorno.',
      whenCliNote:
        'Solo los SDKs (1.2+) aceptan un proveedor propio. El CLI y la GitHub Action soportan AWS SSM y Azure Key Vault.',
      howTitle: 'Cómo funciona',
      howDesc:
        'Un proveedor implementa una interfaz y, opcionalmente, una segunda para la validación del contrato:',
      howInterface: 'Interfaz',
      howMethod: 'Método (Node.js · Python · .NET)',
      howUsedFor: 'Para qué sirve',
      howResolve:
        'Resolver los valores que se inyectan. Los secretos que faltan se omiten, no lanzan ningún error.',
      howCheck:
        'Opcional. Validación del contrato: responder exists o missing para cada clave sin leer ningún valor.',
      howMapFile:
        'Pasa la instancia con withSecretProvider() (with_secret_provider() en Python, WithSecretProvider() en .NET). El SDK ya no construye ningún proveedor a partir de $config, pero sigue validando el fichero de mapeo, así que un error en el fichero que la app usa en producción también falla en los tests que usan un fake.',
      codeTitle: 'Ejemplo',
      codeDesc:
        'Un proveedor en memoria que implementa las dos interfaces, conectado a una carga con validación del contrato:',
      validationTitle: 'Validación del contrato con un proveedor propio',
      validationWith:
        'Si el proveedor implementa ISecretExistenceChecker, validateContract() y withContractValidation() comprueban cada clave con él, como con los proveedores incluidos.',
      validationWithout:
        'Si no, todas las claves salen como provider_error ("The provider cannot check whether a secret exists."), y una carga con validación del contrato falla en lugar de pasar en silencio.',
      validationProviderField:
        'El campo provider de cada clave mantiene el tipo configurado: el override de withProvider(), luego $config.provider y, si no, aws.',
      validationLink:
        'Consulta la referencia de envilder validate para todos los estados →',
      examplesTitle: 'Ejemplos ejecutables',
      examplesDesc:
        'envilder-examples tiene un ejemplo por SDK: un proveedor sobre un fichero local cifrado con AES-256-GCM, con tests de carga, de fallo en el arranque cuando falta un secreto y de validación del contrato sin descifrar nada.',
    },
    validateReference: {
      tabAws: 'AWS SSM',
      tabAzure: 'Azure Key Vault',
      tabRbac: 'Azure RBAC',
      tabPolicy: 'Directivas de acceso',
      prereqTitle: 'Requisitos previos',
      prereqItems: [
        'La CLI de envilder. --offline está disponible desde la versión 0.18 y la comprobación de existencia de los secretos desde la 0.20. --envfile y --format json están disponibles desde la 0.21, y --envfile compara los valores sin ningún flag adicional desde la 0.22.',
        'Un archivo de mapeo. Sin --offline, credenciales del proveedor y los permisos que se detallan en el apartado Permisos.',
      ],
      synopsisTitle: 'Sinopsis',
      synopsisDesc:
        'Por defecto, validate comprueba el archivo de mapeo y después pregunta al proveedor si existe cada secreto declarado. Con --envfile también compara las claves de un archivo env local con el archivo de mapeo, y sus valores con los remotos. Con --offline solo se leen archivos locales: no se llama a ningún proveedor y no hacen falta credenciales de la nube. Nunca muestra ningún valor de secreto.',
      optionsTitle: 'Opciones',
      thOption: 'Opción',
      thDescription: 'Descripción',
      optOffline: 'Valida el archivo de mapeo en local sin llamar al proveedor',
      optEnvfile:
        'Compara las claves de este archivo env con el archivo de mapeo y, sin --offline, cada valor declarado con su valor remoto. No se lee si no se indica',
      optFormat:
        'text (por defecto) para una salida legible, o json para un único documento JSON en stdout',
      optMap: 'Archivo de mapeo a comprobar (por defecto: envilder.json)',
      optProvider: 'aws o azure. Sustituye $config.provider',
      optProfile: 'Perfil de AWS CLI. Sustituye $config.profile',
      optVault: 'URL de Azure Key Vault. Sustituye $config.vaultUrl',
      optionsNote:
        'Las opciones tienen los mismos nombres, valores por defecto y precedencia que pull y exec: las opciones ganan a $config, y una opción vacía se ignora. Ponlas después de validate; las que se escriben antes se rechazan. Como en push, un valor vacío de --envfile es un error.',
      optionsRejected:
        'Un --format que no sea text ni json se rechaza antes de leer ningún archivo o llamar a ningún proveedor.',
      checksTitle: 'Qué se comprueba',
      mapTitle: 'El archivo de mapeo (siempre)',
      mapDesc:
        'El archivo de mapeo se comprueba primero, con los mismos mensajes que usan pull, push y exec. Se informa de cada problema, no solo del primero, con la clave que lo causa ($config.profile, --vault-url, DB_URL...). Los mensajes nombran claves y tipos, nunca valores mapeados.',
      mapRules: [
        'El archivo se analiza como JSON. Un error de análisis indica la ruta y, cuando el analizador la da, la línea y la columna, pero nunca cita el texto de alrededor, porque puede ser un secreto pegado en el archivo.',
        'El documento cumple el esquema publicado del archivo de mapeo (map-file.v1.json): campos de $config conocidos, nombres de variable válidos y mapeos de tipo string.',
        'La configuración del proveedor es coherente una vez aplicadas las opciones: aws o azure, profile solo con aws, vaultUrl solo con azure, y azure tiene un vaultUrl.',
      ],
      mapNote:
        'Cuando el archivo de mapeo no es válido, validate se detiene ahí: no se llama a ningún proveedor, con --offline o sin él.',
      remoteTitle: 'Las claves remotas (sin --offline)',
      remoteDesc:
        'Cada ruta de secreto declarada en el archivo de mapeo se comprueba en el proveedor. Envilder nunca usa ni muestra ningún valor: en AWS, los parámetros String pueden llegar en la respuesta, y se descartan. Una ruta a la que apuntan varias variables se comprueba una sola vez. Cada variable recibe un estado:',
      thStatus: 'Estado',
      thMeaning: 'Significado',
      statusExists: 'El secreto existe y la identidad puede verlo',
      statusMissing: 'El proveedor ha respondido que ese secreto no existe',
      statusDenied:
        'La identidad no tiene permiso para comprobar el secreto, así que no se sabe si existe. Nunca se informa como missing',
      statusAuth:
        'El proveedor ha rechazado las credenciales, o no se ha encontrado ninguna',
      statusError:
        'Cualquier otra cosa, por ejemplo un proveedor inaccesible o un nombre de secreto no válido',
      remoteSsoNote:
        'Las credenciales de AWS y las sesiones SSO caducadas se informan con el mismo mensaje que pull y exec. En un terminal interactivo, una sesión SSO caducada ofrece ejecutar aws sso login y después vuelve a intentarlo.',
      envfileTitle: 'Las claves del archivo env (con --envfile)',
      envfileDesc:
        'Disponible desde la versión 0.21. El archivo env se lee con el mismo analizador que usan pull y push, así que los comentarios, export, las comillas y los valores multilínea se comportan igual. Sus claves se comparan con las variables que declara el archivo de mapeo, por el nombre exacto, distinguiendo mayúsculas y minúsculas:',
      thFinding: 'Hallazgo',
      thEffect: 'Efecto',
      envMissing: 'Una variable declarada no está en el archivo env. Falla',
      envDuplicated: 'Una clave se asigna más de una vez. Falla',
      envUndeclared:
        'Una clave solo está en el archivo env. Un aviso que no cambia el código de salida',
      envfileNote:
        'KEY= con un valor vacío cuenta como presente, y un archivo env inexistente falla con Env file not found. Esta comprobación solo lee archivos locales, así que se ejecuta antes de cualquier llamada al proveedor y también con --offline. Los valores no se comparan ni se muestran.',
      valuesTitle: 'Los valores del archivo env (con --envfile, sin --offline)',
      valuesDesc:
        'Para cada variable declarada que está en el archivo env y existe en el proveedor, el valor remoto se lee como lo hace pull y se compara con el local. Cuando una clave se repite, se compara la última asignación, tal como la carga dotenv:',
      valMatches: 'Los dos valores son idénticos',
      valDiffers: 'Los dos valores no son idénticos. Falla',
      valUnreadable:
        'El secreto existe pero su valor no se ha podido leer, con el motivo del proveedor. Falla',
      valuesNote:
        'Ninguno de los dos valores se muestra nunca, y cada valor remoto se descarta justo después de la comparación. Las variables ya informadas como ausentes no se leen. Sin --envfile, o con --offline, no se lee ningún valor.',
      permTitle: 'Permisos',
      permDesc:
        'La comprobación de existencia usa una llamada al proveedor que pull no hace, así que la identidad necesita un permiso más que para un pull. --offline no necesita ninguna credencial.',
      permAwsDesc:
        'Las rutas se comprueban con GetParameters, diez por llamada, con WithDecryption: false: los parámetros SecureString nunca se descifran. Es una acción de IAM distinta de la ssm:GetParameter que usa pull, así que añádela a la política, limitada a las mismas rutas:',
      permAwsNote:
        'La comprobación de existencia no necesita el permiso kms:Decrypt. --envfile lee los valores como pull, así que necesita el mismo acceso a KMS que pull: kms:Decrypt sobre la clave de cada parámetro SecureString cifrado con una clave administrada por el cliente. Con kms:Decrypt, ssm:GetParameters también puede leer valores descifrados, así que limítalo a las mismas rutas que ssm:GetParameter. Cuando se deniega una llamada, cada ruta se comprueba por separado, así que access denied solo se informa para las rutas que la identidad no puede leer.',
      permAzureDesc:
        'Los nombres de los secretos del vault se listan una vez (solo metadatos) y cada nombre declarado, tras la conversión habitual de / a -, se compara con esa lista sin distinguir mayúsculas. Un secreto deshabilitado se informa como missing, porque pull no puede leerlo. Listar requiere:',
      permAzureItems: [
        'Azure RBAC: Microsoft.KeyVault/vaults/secrets/readMetadata/action sobre el vault, incluido en los roles integrados Key Vault Secrets User y Key Vault Reader.',
        'Directivas de acceso: el permiso de secreto List, además de Get.',
      ],
      permAzureNote:
        'La lista cubre todo el vault, así que una identidad sin este permiso recibe access denied para cada clave, con el motivo que devuelve Key Vault.',
      permValuesNote:
        '--envfile también lee valores, así que necesita los mismos permisos que un pull además de estos.',
      outputTitle: 'Salida',
      outputOkDesc: 'Todos los secretos existen (código de salida 0):',
      outputFailDesc:
        'Algunos secretos faltan o no se pueden comprobar (código de salida 1; el resumen va a stderr):',
      outputOfflineDesc: 'Con --offline:',
      outputEnvfileDesc: 'Con --envfile=.env (código de salida 1):',
      outputEnvfileNote:
        'Cuando todas las variables declaradas están en el archivo env, su bloque termina con ✓ All 3 declared variables are in .env, y cuando todos los valores comparados coinciden, el bloque de valores termina con ✓ All 2 values match.',
      outputInvalidDesc: 'Un archivo de mapeo no válido, en stderr:',
      jsonTitle: 'Salida JSON (--format json)',
      jsonDesc:
        'Disponible desde la versión 0.21. Con --format=json, validate escribe exactamente un documento JSON en stdout y nada más, sea cual sea el resultado. Los logs, el banner de identidad de AWS, los avisos, los errores y la solicitud de inicio de sesión SSO van a stderr, así que stdout se puede pasar a jq o guardar como artefacto de CI. Los códigos de salida son los mismos que con la salida de texto. Los errores de opciones como --format=yaml se informan en stderr antes de ejecutar nada, sin documento.',
      thField: 'Campo',
      fieldValid: 'true exactamente cuando el código de salida es 0',
      fieldOffline: 'true con --offline',
      fieldMapFile:
        'path, valid y errors (un { key, message } por problema, con los mismos mensajes que la salida de texto). Se omite cuando el archivo de mapeo no se ha podido leer',
      fieldKeys:
        'Una entrada por variable declarada, en el orden del archivo de mapeo: name, provider, path, status y, cuando el proveedor da uno, reason. status es exists, missing, access_denied, authentication_failed o provider_error. Se omite cuando no se han comprobado los secretos',
      fieldEnvFile:
        'Se omite sin --envfile. Si no, path, valid, keys (cada variable declarada con status present o missing, y value matches, differs o unreadable sin --offline), duplicates ({ name, count }) y undeclared',
      fieldError:
        '{ message }, solo cuando la ejecución se ha detenido antes de terminar todas las comprobaciones (credenciales caducadas, un archivo env inexistente, un inicio de sesión SSO rechazado). Las secciones completadas antes siguen llenas',
      jsonNote:
        'El documento nunca contiene ningún valor de secreto, ni local ni remoto, y ningún campo es nunca null: una sección que no aplica se omite. Una sección puede ganar campos en versiones futuras; los campos existentes mantienen su significado.',
      exitTitle: 'Códigos de salida',
      thCode: 'Código',
      exit0:
        'El archivo de mapeo es válido; sin --offline, cada secreto declarado existe; con --envfile, cada variable declarada está en el archivo env exactamente una vez y, sin --offline, coincide con su valor remoto. Las claves que solo están en el archivo env no lo cambian',
      exit1:
        'Cualquier otra cosa: archivo de mapeo ausente o no válido, opciones no válidas, un secreto que falta o no se puede comprobar, credenciales ausentes o caducadas, o un archivo env que no existe, no tiene una variable declarada, repite una clave o tiene un valor que difiere o no se puede comparar',
      ciTitle: 'En CI',
      ciDesc:
        'Ejecuta la comprobación offline en cada pull request, también desde forks, porque no necesita credenciales de la nube. Ejecuta la comprobación de existencia donde el job tenga las mismas credenciales que un pull, más los permisos de esta página:',
      ciEnvExample:
        'Desde la versión 0.21, para comprobar sin credenciales que un .env.example versionado declara cada variable, añade --offline --envfile=.env.example al primer paso.',
      ciJsonDesc:
        'Desde la versión 0.21, para conservar el resultado para pasos posteriores u otras herramientas, usa la salida JSON. El paso sigue fallando cuando la validación falla:',
      ciNote:
        'validate sale con 1 ante cualquier error, así que puede bloquear un paso de despliegue antes de que se ejecute pull o envilder exec.',
      sdkTitle: 'Desde los SDK',
      sdkDesc:
        'Los SDK de .NET, Python y Node.js (versión 1.1 o posterior) ejecutan la misma comprobación del archivo de mapeo y de existencia de claves desde el código de la aplicación, con los mismos estados, sin la comparación del archivo env:',
      thSdk: 'SDK',
      thCheck: 'Comprobación que devuelve un resultado',
      thLoad: 'Hacer fallar la carga si no pasa',
      sdkNote:
        'La validación del contrato es distinta de la validación de secretos: comprueba el archivo de mapeo y que cada secreto existe antes de cargar, mientras que la validación de secretos comprueba que los valores ya resueltos no estén vacíos.',
      limitsTitle: 'Qué no hace validate',
      limitsItems: [
        'Nunca muestra valores de secretos, y solo los lee con --envfile, sin --offline.',
        'Con --offline no comprueba que los secretos existan ni que las credenciales puedan leerlos.',
        'No corrige el archivo env: informa de lo que hay que cambiar.',
        'No comprueba la forma de los valores (tipos, URL, longitud).',
      ],
      relatedTitle: 'Páginas relacionadas',
      relatedMap:
        'Referencia del archivo de mapeo: campos de $config y reglas de validación',
      relatedPull: 'Modo pull: escribe los secretos en un archivo .env',
      relatedExec:
        'Modo exec: ejecuta un comando con los secretos en su entorno',
      relatedGha: 'GitHub Action: carga los secretos en un workflow con OIDC',
      guideLink:
        'Guía completa de validate en GitHub: cada comprobación, mensaje y campo JSON',
    },
    title: 'Docs Envilder: secretos con AWS SSM y Azure Key Vault',
    description:
      'Aprende a resolver variables de entorno desde AWS SSM Parameter Store y Azure Key Vault con la CLI, GitHub Action y SDKs de runtime de Envilder.',

    backToHome: '← Volver al inicio',
    pageTitle: 'Documentación de Envilder para AWS SSM y Azure Key Vault',
    intro: 'Todo lo que necesitas para empezar con Envilder.',
    pages: {
      hub: {
        title: 'Envilder docs: secretos de AWS SSM y Key Vault a .env',
        description:
          'Guías para usar Envilder con AWS SSM Parameter Store, Azure Key Vault, la CLI, GitHub Action y SDKs de tiempo de ejecución.',
        heading:
          'Envilder docs: carga secretos de AWS SSM y Azure Key Vault en .env, CI y apps',
        intro:
          'Elige una guía para configurar Envilder, resolver secretos o cargarlos en tiempo de ejecución.',
        breadcrumb: 'Documentación',
        navLabel: 'Documentación',
        cardTitle: 'Documentación de Envilder',
        cardSummary:
          'Encuentra guías de configuración, proveedores, CLI, GitHub Action y SDKs.',
      },
      'ai-assistants': {
        title:
          'Configura Envilder con un asistente de IA: un mensaje para pegar',
        description:
          'Pega un mensaje en Claude, ChatGPT, Copilot, Cursor, Gemini o un modelo abierto: mapea los secretos en envilder.json y los valores los pones tú.',
        heading: 'Configura Envilder con tu asistente de IA',
        intro:
          '¿Cómo haces que un asistente de IA saque los secretos de tu proyecto? Pega el mensaje de esta página en el que ya usas, tanto si es un asistente comercial como un modelo abierto en tu ordenador. Tiene que poder leer una página web, editar archivos y ejecutar un comando. Hace la lista de los nombres de los secretos, escribe envilder.json, lo comprueba con Envilder y te da los comandos que guardan los valores, para que los escribas tú y no en la conversación.',
        breadcrumb: 'Asistentes de IA',
        navLabel: 'Configúralo con una IA',
        cardTitle: 'Configúralo con tu asistente de IA',
        cardSummary:
          'Un mensaje para pegar en cualquier asistente, qué hace y qué queda en tus manos.',
      },
      'getting-started': {
        title:
          'Primeros pasos: de AWS SSM o Azure Key Vault a una app en marcha en 5 minutos',
        description:
          'Instala la CLI de Envilder, mapea secretos en envilder.json y ejecuta tu app con envilder exec: valores de AWS SSM o Azure Key Vault, sin .env en disco.',
        heading: 'Primeros pasos en 5 minutos',
        intro:
          '¿Cómo llevas un secreto de AWS SSM Parameter Store o Azure Key Vault a una app en marcha? Instala la CLI de Envilder, asocia el secreto a un nombre de variable en envilder.json y arranca la app con envilder exec, que pasa el valor al proceso sin escribir ningún archivo .env. Todo lleva unos cinco minutos cuando tus credenciales de la nube ya funcionan.',
        breadcrumb: 'Primeros pasos',
        navLabel: 'Primeros pasos',
        cardTitle: 'Primeros pasos con Envilder',
        cardSummary:
          'Instala la CLI, mapea un secreto y ejecuta tu app con envilder exec, para AWS SSM o Azure Key Vault.',
      },
      alternatives: {
        title: 'Envilder vs Doppler, Infisical, chamber, SOPS y dotenvx',
        description:
          'Compara Envilder con Doppler, Infisical, chamber, SOPS y dotenvx: dónde viven los valores de los secretos, el soporte de AWS SSM y Azure Key Vault, y cuándo encaja cada herramienta.',
        heading:
          'Envilder comparado con Doppler, Infisical, chamber, SOPS, dotenvx, varlock y la CLI de 1Password',
        intro:
          '¿Hay una alternativa de código abierto a Doppler o Infisical que use AWS SSM o Azure Key Vault directamente? Envilder es una CLI, una GitHub Action y unos SDK con licencia MIT que leen los secretos directamente de AWS SSM Parameter Store o de Azure Key Vault, con un archivo de mapeo en Git que guarda nombres y rutas, no valores. No es una caja fuerte: Doppler e Infisical guardan ellos mismos los secretos y añaden un panel, rotación y sincronizaciones, mientras que Envilder mapea y resuelve los secretos que ya tienes en la caja fuerte que usas. Esta página lo compara con ellos y con chamber, SOPS, dotenvx, varlock y la CLI de 1Password, y dice cuándo no elegir Envilder.',
        breadcrumb: 'Alternativas',
        navLabel: 'Alternativas',
        cardTitle: 'Envilder y sus alternativas',
        cardSummary:
          'Una comparación honesta con Doppler, Infisical, chamber, SOPS, dotenvx, varlock y la CLI de 1Password, y cuándo no elegir Envilder.',
      },
      'guide-ssm-to-env': {
        title: 'Carga parámetros de AWS SSM Parameter Store en un archivo .env',
        description:
          'Usa AWS SSM Parameter Store como caja fuerte de secretos y cárgalo en un .env con la CLI de Envilder: política IAM, mapa envilder.json, entornos, modo exec y CI.',
        heading:
          'Carga parámetros de AWS SSM Parameter Store en un archivo .env',
        intro:
          '¿Cómo llevas los parámetros de AWS SSM Parameter Store a un archivo .env local sin escribir ningún script a mano? Lista una sola vez cada variable y la ruta de su parámetro en envilder.json y ejecuta envilder: lee cada parámetro, descifra los valores SecureString y escribe un .env que, al leerlo de nuevo, da los mismos valores.',
        breadcrumb: 'SSM a .env',
        navLabel: 'SSM a .env',
        cardTitle: 'Carga parámetros SSM en un .env',
        cardSummary:
          'Relaciona rutas de SSM Parameter Store con variables y escribe un .env, o prescinde del archivo con envilder exec.',
      },
      'guide-azure-key-vault-to-env': {
        title:
          'Sincroniza secretos de Azure Key Vault con un archivo .env local',
        description:
          'Envilder sincroniza secretos de Azure Key Vault con un archivo .env local para desarrollo, o con un comando mediante envilder exec: az login, roles RBAC, nombres de secreto y envilder.json.',
        heading:
          'Sincroniza secretos de Azure Key Vault con un archivo .env local',
        intro:
          '¿Qué herramienta puede sincronizar secretos de Azure Key Vault con un archivo .env local para desarrollo? Envilder, una CLI de código abierto: lista una sola vez cada variable y el nombre de su secreto de Key Vault en envilder.json, inicia sesión con az login y ejecuta envilder. Lee cada secreto y escribe un .env que, al leerlo de nuevo, da los mismos valores; o, con envilder exec, inicia tu comando con los secretos en su entorno sin escribir ningún archivo. Los secretos se quedan en tu vault: ningún SaaS adicional, y Azure RBAC sigue decidiendo quién puede leerlos.',
        breadcrumb: 'Key Vault a .env',
        navLabel: 'Key Vault a .env',
        cardTitle: 'Carga secretos de Key Vault en un .env',
        cardSummary:
          'Relaciona secretos de Azure Key Vault con variables y escribe un .env, o prescinde del archivo con envilder exec.',
      },
      'guide-github-actions-ssm': {
        title:
          'Carga parámetros de AWS SSM como variables de entorno en GitHub Actions',
        description:
          'Inyecta parámetros de AWS SSM Parameter Store como variables de entorno en GitHub Actions con OIDC y la Envilder Action: rol IAM, workflow, enmascarado en los logs y errores habituales.',
        heading:
          'Carga parámetros de AWS SSM como variables de entorno en GitHub Actions',
        intro:
          '¿Cómo inyecto parámetros de AWS SSM como variables de entorno en GitHub Actions? Inicia la sesión del job en AWS con OIDC de GitHub y ejecuta la Envilder Action después de ese paso con la ruta de tu archivo de mapa: lee cada parámetro de AWS SSM Parameter Store listado en envilder.json, registra cada valor para que se enmascare en los logs y los define como variables de entorno para todos los pasos siguientes del job. No hace falta guardar ninguna clave de acceso de AWS en GitHub, y Envilder no escribe ningún archivo .env en este modo.',
        breadcrumb: 'SSM en GitHub Actions',
        navLabel: 'SSM en GitHub Actions',
        cardTitle: 'Carga parámetros SSM en GitHub Actions',
        cardSummary:
          'Inicia sesión en AWS con OIDC y exporta parámetros SSM como variables de entorno a los pasos de un job de un workflow.',
      },
      'guide-dotnet-parameter-store': {
        title:
          'Carga valores de AWS SSM Parameter Store en la configuración de .NET',
        description:
          'Carga valores de AWS SSM Parameter Store en IConfiguration de .NET con AddSystemsManager o el SDK de Envilder: configuración, política IAM, claves, recarga y cuándo elegir cada uno.',
        heading:
          'Carga valores de AWS SSM Parameter Store en la configuración de .NET',
        intro:
          '¿Cómo cargo valores de AWS SSM Parameter Store en la configuración de .NET (IConfiguration)? Llama a AddSystemsManager("/my-app/dev/") del paquete Amazon.Extensions.Configuration.SystemsManager para cargar todos los parámetros bajo un prefijo de ruta, o lista cada variable y el nombre de su parámetro en envilder.json y llama a AddEnvilder del paquete NuGet Envilder. Los dos ponen los valores en IConfiguration, así que los lees como config["Database:Password"]. Esta guía muestra ambos y cuándo elegir cada uno.',
        breadcrumb: '.NET y Parameter Store',
        navLabel: '.NET y Parameter Store',
        cardTitle: 'Carga parámetros SSM en la configuración de .NET',
        cardSummary:
          'Compara el proveedor de AWS (AddSystemsManager) con el SDK .NET de Envilder para cargar valores de Parameter Store en IConfiguration.',
      },
      'guide-localstack-integration-tests': {
        title:
          'Ejecuta tests de integración contra LocalStack sin archivo .env',
        description:
          'Carga parámetros de AWS SSM en tests de integración sin archivo .env: inicia LocalStack, siembra los parámetros con Envilder y ejecuta npm test, dotnet test o pytest con envilder exec, también en CI.',
        heading:
          'Ejecuta tests de integración contra LocalStack sin archivo .env',
        intro:
          '¿Cómo puedo cargar secretos de AWS Parameter Store en tests de integración sin archivo .env? Ejecuta el comando de tests con envilder exec contra LocalStack. Inicia LocalStack, siembra los parámetros con envilder --push, apunta el SDK de AWS con AWS_ENDPOINT_URL y credenciales ficticias, y ejecuta envilder exec -- seguido de npm test, dotnet test o pytest. Envilder lee cada parámetro listado en un archivo de mapa del Parameter Store emulado por LocalStack e inicia tus tests con esos valores como variables de entorno. No escribe ningún archivo .env, y si falta un parámetro sale con 125 sin ejecutar ni un solo test.',
        breadcrumb: 'Tests con LocalStack',
        navLabel: 'Tests con LocalStack',
        cardTitle: 'Prueba contra LocalStack sin .env',
        cardSummary:
          'Siembra parámetros SSM en LocalStack y ejecuta los tests de integración con envilder exec, en local y en GitHub Actions.',
      },
      'aws-ssm': {
        title: 'Usa Envilder con AWS SSM Parameter Store',
        description:
          'AWS SSM Parameter Store puede hacer de caja fuerte de secretos y Envilder carga desde él. Configura las credenciales de AWS y los permisos IAM para la CLI, la Action y los SDKs.',
        heading: 'AWS SSM',
        intro:
          'Configura credenciales, permisos IAM y un parámetro de prueba para AWS SSM Parameter Store.',
        breadcrumb: 'AWS SSM',
        navLabel: 'AWS SSM',
        cardTitle: 'Configuración de AWS SSM',
        cardSummary:
          'Configura las credenciales de AWS y los permisos que necesita Envilder.',
      },
      'azure-key-vault': {
        title: 'Usa Envilder con Azure Key Vault',
        description:
          'Configura la autenticación de Azure y el acceso a Key Vault para Envilder.',
        heading: 'Azure Key Vault',
        intro:
          'Configura la autenticación de Azure, el acceso al vault y un secreto de prueba para Azure Key Vault.',
        breadcrumb: 'Azure Key Vault',
        navLabel: 'Azure Key Vault',
        cardTitle: 'Configuración de Azure Key Vault',
        cardSummary:
          'Configura la autenticación de Azure y los permisos de Key Vault.',
      },
      'custom-provider': {
        title:
          'Proveedor de secretos propio: conecta cualquier almacén o un fake de tests a los SDKs de Envilder',
        description:
          'Usa withSecretProvider en los SDKs de Envilder para .NET, Python y Node.js para resolver un fichero de mapeo desde tu propio almacén de secretos o un fake en memoria, con validación del fichero y del contrato.',
        heading: 'Proveedor de secretos propio',
        intro:
          '¿Cómo usas Envilder con un almacén de secretos que no soporta, o pruebas el código de arranque sin cuenta en la nube? En los SDKs, pasa tu propio proveedor al builder. El fichero de mapeo, la validación del contrato y la inyección funcionan igual que con AWS SSM o Azure Key Vault.',
        breadcrumb: 'Proveedor propio',
        navLabel: 'Proveedor propio',
        cardTitle: 'Proveedor propio (SDKs)',
        cardSummary:
          'Conecta tu almacén de secretos o un fake en memoria a los SDKs.',
      },
      'map-file': {
        title:
          'Referencia de envilder.json: variables de entorno y secretos en la nube',
        description:
          'Referencia de envilder.json: $config, proveedores, perfiles, URL del vault, precedencia de opciones, validación de nombres y ejemplo con varios entornos.',
        heading: 'Referencia del archivo de mapeo',
        intro:
          '¿Qué puede contener envilder.json y cómo lo lee Envilder? Es un único objeto JSON que asocia nombres de variables de entorno a identificadores de secretos, con un bloque $config opcional para el proveedor, el perfil y la URL del vault. Las opciones de la CLI sustituyen $config campo a campo, y un nombre o un proveedor no válido detiene la ejecución antes de leer ningún secreto.',
        breadcrumb: 'Archivo de mapeo',
        navLabel: 'Archivo de mapeo',
        cardTitle: 'Referencia del archivo de mapeo',
        cardSummary:
          'Todos los campos del archivo, reglas por proveedor, precedencia de las opciones y validación de nombres.',
      },
      'cli-pull': {
        title:
          'Modo pull: escribe secretos de AWS SSM o Azure Key Vault en un .env',
        description:
          'Referencia del modo pull: opciones y valores por defecto, precedencia de $config, salida, secretos que faltan, actualización de un .env y errores habituales.',
        heading: 'Referencia del modo pull',
        intro:
          '¿Qué hace envilder cuando lo ejecutas sin --push ni exec? Lee envilder.json, obtiene cada secreto mapeado de AWS SSM Parameter Store o Azure Key Vault y escribe los valores en .env. Un archivo existente se actualiza en su sitio, las claves que el archivo de mapeo no declara se quedan como están, y un secreto que no existe se omite con un aviso.',
        breadcrumb: 'CLI pull',
        navLabel: 'CLI pull',
        cardTitle: 'Comando CLI pull',
        cardSummary:
          'Genera un archivo .env con los secretos definidos en el archivo de mapeo.',
      },
      'cli-push': {
        title:
          'Modo push: sube valores de un .env o un secreto a AWS SSM o Key Vault',
        description:
          'Referencia del modo push: sube un .env o un solo secreto con --key, cómo se actualiza envilder.json, SecureString, nombres en Key Vault y errores habituales.',
        heading: 'Referencia del modo push',
        intro:
          '¿Cómo guardas secretos en AWS SSM Parameter Store o Azure Key Vault con Envilder? envilder --push sube el valor del .env de cada variable que declara el archivo de mapeo, y --key y --secret-path suben un solo secreto sin archivo .env: Envilder pide el valor sin mostrarlo. El push de un solo secreto también registra el mapeo en envilder.json, para que envilder y envilder exec lo puedan leer enseguida.',
        breadcrumb: 'CLI push',
        navLabel: 'CLI push',
        cardTitle: 'Comando CLI push',
        cardSummary: 'Sube un archivo .env mapeado o un secreto al proveedor.',
      },
      'cli-exec': {
        title:
          'envilder exec: ejecuta un comando con secretos de AWS SSM o Key Vault',
        description:
          'Referencia de envilder exec: el separador --, opciones rechazadas, código de salida 125, entorno y Windows, recuperación de SSO, señales y uso en CI.',
        heading: 'Referencia de envilder exec',
        intro:
          '¿Cómo ejecutas un comando con secretos de AWS SSM o Azure Key Vault sin escribir ningún archivo .env? envilder exec resuelve todos los secretos del archivo de mapeo y arranca el comando con esos valores añadidos a su entorno. Si algún secreto no se puede resolver, el comando no arranca y Envilder sale con 125; si no, sale con el código de tu comando.',
        breadcrumb: 'CLI exec',
        navLabel: 'CLI exec',
        cardTitle: 'Comando CLI exec',
        cardSummary:
          'Arranca un comando con los secretos mapeados en memoria, sin archivo .env.',
      },
      'cli-validate': {
        title:
          'envilder validate: comprueba un archivo de mapeo y sus secretos de AWS SSM o Azure Key Vault',
        description:
          'Referencia de envilder validate: comprobaciones del archivo de mapeo, --offline, estados de las claves remotas, --envfile, salida JSON, códigos de salida y los permisos de IAM y Key Vault que necesita.',
        heading: 'Referencia de envilder validate',
        intro:
          '¿Cómo sabes que un archivo de mapeo funcionará antes de un pull, un despliegue o envilder exec? envilder validate comprueba que el archivo de mapeo es válido y que cada secreto declarado existe en AWS SSM o Azure Key Vault, y puede compararlo con un archivo .env local. Nunca muestra ningún valor de secreto y sale con 1 cuando algo falla, así que encaja como paso de CI.',
        breadcrumb: 'CLI validate',
        navLabel: 'CLI validate',
        cardTitle: 'Comando validate de la CLI',
        cardSummary:
          'Comprueba el archivo de mapeo y que cada secreto existe, sin mostrar valores.',
      },
      'github-action': {
        title: 'Carga secretos de AWS SSM y Azure Key Vault en GitHub Actions',
        description:
          'Carga secretos de AWS SSM Parameter Store o Azure Key Vault en los jobs de GitHub Actions con OIDC, sin archivo .env: permisos IAM y RBAC mínimos, workflows completos y errores de credenciales.',
        heading:
          'Carga secretos de AWS SSM y Azure Key Vault en GitHub Actions',
        intro:
          '¿Cómo usas secretos de AWS SSM Parameter Store o Azure Key Vault en un job de GitHub Actions sin copiarlos a GitHub Secrets? Autentica el job con OIDC y deja que la Action de Envilder lea tu envilder.json versionado y exporte los secretos a los pasos siguientes.',
        breadcrumb: 'GitHub Action',
        navLabel: 'GitHub Action',
        cardTitle: 'Guía de GitHub Action',
        cardSummary: 'Configura la acción para AWS, Azure y varios entornos.',
      },
      'sdk-dotnet': {
        title: 'SDK .NET de Envilder',
        description:
          'SDK .NET de Envilder: carga secretos de AWS SSM o Azure Key Vault en IConfiguration o DI de ASP.NET Core, con IAM y RBAC mínimos, precedencia de appsettings y errores.',
        heading: 'SDK .NET',
        intro:
          'Carga secretos directamente en una aplicación .NET al iniciarse.',
        breadcrumb: 'SDK .NET',
        navLabel: 'SDK .NET',
        cardTitle: 'Guía del SDK .NET',
        cardSummary: 'Instala y usa el SDK de tiempo de ejecución .NET.',
      },
      'sdk-python': {
        title: 'SDK Python de Envilder',
        description:
          'Carga secretos de archivos de mapeo de Envilder en aplicaciones Python.',
        heading: 'SDK Python',
        intro:
          'Carga secretos directamente en una aplicación Python al iniciarse.',
        breadcrumb: 'SDK Python',
        navLabel: 'SDK Python',
        cardTitle: 'Guía del SDK Python',
        cardSummary: 'Instala y usa el SDK de tiempo de ejecución Python.',
      },
      'sdk-nodejs': {
        title: 'SDK Node.js de Envilder',
        description:
          'Carga secretos de archivos de mapeo de Envilder en aplicaciones Node.js.',
        heading: 'SDK Node.js',
        intro:
          'Carga secretos directamente en una aplicación Node.js al iniciarse.',
        breadcrumb: 'SDK Node.js',
        navLabel: 'SDK Node.js',
        cardTitle: 'Guía del SDK Node.js',
        cardSummary: 'Instala y usa el SDK de tiempo de ejecución Node.js.',
      },
      'guide-ai-coding-agents-env': {
        title:
          'Evita que los agentes de programación con IA lean tu .env | Envilder',
        description:
          'Cualquier agente de programación con IA de tu repositorio puede leer un archivo .env. Ejecuta la aplicación con envilder exec para que los secretos solo existan en el proceso hijo, y añade reglas de denegación en cada agente.',
        heading:
          'Cómo evitar que los agentes de programación con IA lean tu .env',
        intro:
          '¿Cómo evito que un agente de programación con IA lea mis secretos? No los guardes en un archivo .env: ejecuta la aplicación con envilder exec -- <comando>, para que Envilder lea los valores de AWS SSM Parameter Store o Azure Key Vault y los pase solo al entorno del proceso que inicia. Después añade una regla de denegación para los archivos .env en cada agente que uses. Esto reduce la exposición accidental; no es un sandbox, porque un agente con acceso a la shell y a tus credenciales de la nube todavía puede obtener los secretos por su cuenta.',
        breadcrumb: 'Agentes de programación con IA y .env',
        navLabel: 'Agentes con IA y .env',
        cardTitle: 'Mantén a los agentes con IA lejos del .env',
        cardSummary:
          'Ejecuta las aplicaciones con envilder exec para que no quede ningún archivo de secretos en disco, y añade reglas de denegación para Claude Code, Gemini CLI y GitHub Copilot.',
      },
      security: {
        title:
          'Seguridad en Envilder: gestión de secretos, permisos y notificación',
        description:
          'Cómo gestiona Envilder los secretos: sin servidor propio, los valores van de AWS SSM o Azure Key Vault a tu proceso, qué escribe pull en disco, permisos mínimos y cómo notificar una vulnerabilidad.',
        heading: 'Seguridad',
        intro:
          '¿Cómo gestiona Envilder mis secretos? Envilder se ejecuta en tu máquina o en el runner de CI y no tiene ningún servidor propio: los valores viajan de AWS SSM Parameter Store o Azure Key Vault a través del SDK oficial del proveedor hasta tu proceso, o a un archivo .env si usas pull. Esta página explica qué se escribe en disco, qué permisos necesita Envilder, de qué no te protege y cómo notificar una vulnerabilidad en privado.',
        breadcrumb: 'Seguridad',
        navLabel: 'Seguridad',
        cardTitle: 'Modelo de seguridad',
        cardSummary:
          'Adónde van los valores de los secretos, qué se escribe en disco, permisos mínimos de IAM y Key Vault, y cómo notificar una vulnerabilidad.',
      },
      'troubleshoot-sso-session-expired': {
        title:
          'SsoSessionExpired: soluciona una sesión de AWS SSO caducada en Envilder',
        description:
          'Envilder se detiene con SsoSessionExpired cuando la sesión de AWS SSO de tu perfil ha caducado. Ejecuta aws sso login con ese perfil y vuelve a ejecutar el comando. Mensajes exactos, causas y notas para CI.',
        heading: 'SsoSessionExpired: sesión de AWS SSO caducada',
        intro:
          'Envilder se detiene con SsoSessionExpired cuando la sesión de AWS SSO del perfil que usa ha caducado o no se puede cargar, así que no puede llamar a AWS SSM Parameter Store. Ejecuta aws sso login --profile <nombre> con ese mismo perfil y vuelve a ejecutar el comando de Envilder; en un terminal interactivo, Envilder se ofrece a iniciar la sesión por ti.',
        breadcrumb: 'SsoSessionExpired',
        navLabel: 'SsoSessionExpired',
        cardTitle: 'Soluciona SsoSessionExpired',
        cardSummary:
          'La sesión de AWS SSO de tu perfil ha caducado. Vuelve a iniciar sesión con aws sso login y ejecuta Envilder de nuevo.',
      },
      'troubleshoot-parameter-not-found': {
        title:
          'ParameterNotFound: soluciona un parámetro de AWS SSM que falta en Envilder',
        description:
          'Envilder informa de secret not found cuando AWS SSM devuelve ParameterNotFound. Comprueba la ruta, la región y la cuenta, y corrige el archivo de mapa o crea el parámetro con envilder --push.',
        heading: 'ParameterNotFound: el parámetro de SSM no existe',
        intro:
          'ParameterNotFound es el error que devuelve AWS SSM Parameter Store cuando no hay ningún parámetro con el nombre de tu archivo de mapa de Envilder, en la cuenta y la región a las que llama Envilder; Envilder lo muestra como secret not found. Comprueba el nombre, la región y la cuenta en la salida de Envilder, y después corrige la entrada del archivo de mapa o crea el parámetro con envilder --push.',
        breadcrumb: 'ParameterNotFound',
        navLabel: 'ParameterNotFound',
        cardTitle: 'Soluciona ParameterNotFound',
        cardSummary:
          'La ruta del archivo de mapa no existe en esa región o cuenta. Encuentra la diferencia y corrígela.',
      },
      'troubleshoot-ssm-access-denied': {
        title:
          'AccessDeniedException en ssm:GetParameter: corrige el IAM para Envilder',
        description:
          'Envilder falla con not authorized to perform: ssm:GetParameter cuando la identidad de IAM no tiene ninguna política para el parámetro. Política de IAM mínima, notas sobre KMS y roles de Azure Key Vault.',
        heading: 'AccessDeniedException: sin permiso para ssm:GetParameter',
        intro:
          'AccessDeniedException significa que AWS ha rechazado la llamada a ssm:GetParameter que ha hecho Envilder, porque la identidad de IAM con la que se ejecuta no tiene ninguna política que la permita sobre ese parámetro. Adjunta una política que permita ssm:GetParameter sobre las rutas de tu archivo de mapa, más kms:Decrypt si un SecureString usa una clave de KMS administrada por el cliente, y vuelve a ejecutar Envilder.',
        breadcrumb: 'AccessDeniedException',
        navLabel: 'AccessDeniedException',
        cardTitle: 'Soluciona AccessDeniedException',
        cardSummary:
          'La identidad no puede leer el parámetro. Concede ssm:GetParameter sobre el ARN correcto, y kms:Decrypt cuando haga falta.',
      },
    },
    breadcrumbLabel: 'Migas de pan',
    breadcrumbHome: 'Inicio',
    breadcrumbDocs: 'Documentación',
    navigationLabel: 'Navegación de documentación',
    mobileNavigation: 'Elige una página de documentación',
    anchorLabel: 'Enlace a esta sección',
    navGettingStarted: 'Primeros pasos',
    navTroubleshooting: 'Solución de problemas',
    troubleshooting: {
      messageTitle: 'El mensaje de error',
      causesTitle: 'Causas',
      fixTitle: 'Solución',
      verifyTitle: 'Comprueba la solución',
      thSdk: 'SDK',
      thMessage: 'Mensaje',
      relatedTitle: 'Documentación relacionada',
      sso: {
        messageDesc:
          'La CLI muestra este bloque en stderr cuando el SDK de AWS no puede cargar ni renovar el token SSO del perfil en uso. Aquí el perfil es dev:',
        messageNoProfile:
          'Sin un perfil con nombre, la segunda línea dice Your AWS SSO session ran out of lives. y el comando sugerido es aws sso login. envilder (pull) sale con 1 y envilder exec sale con 125 sin iniciar tu comando.',
        sdkDesc:
          'Los SDK de ejecución lanzan un error tipado con el mismo significado, así que puedes capturarlo y mostrar el comando de inicio de sesión:',
        causes: [
          'La sesión SSO ha terminado. Su duración se define en IAM Identity Center, así que caduca con un calendario que no controlas desde Envilder.',
          'Nunca has ejecutado aws sso login para este perfil en esta máquina, o se ha borrado el token guardado en ~/.aws/sso/cache.',
          'Envilder usa un perfil distinto del perfil con el que has iniciado sesión. El perfil sale de --profile, después de "profile" en el $config del archivo de mapa, y después de la cadena de credenciales por defecto de AWS (que lee AWS_PROFILE).',
          'El error del SDK que hay detrás: TokenProviderError en la CLI y en el SDK de Node.js; TokenRetrievalError, UnauthorizedSSOTokenError o SSOTokenLoadError en el SDK de Python; UnauthorizedClientException o InvalidGrantException en el SDK de .NET.',
        ],
        fixLoginDesc:
          'Vuelve a iniciar sesión con el mismo perfil que usa Envilder y ejecuta de nuevo el mismo comando de Envilder:',
        fixPromptDesc:
          'Envilder pregunta antes de rendirse cuando puede hablar contigo: el modo pull (envilder --map) necesita que stdin y stdout sean un terminal, envilder exec necesita stdin y stderr (así que sigue preguntando cuando stdout está redirigido). Responde y y ejecuta aws sso login por ti, y después lo vuelve a intentar una vez:',
        fixPromptNotes: [
          'Si respondes que no, muestra Skipped. Run the command above when ready, then re-run envilder. y sale con 1.',
          'Si la AWS CLI no está instalada, muestra The AWS CLI was not found on your PATH. Install it, then run the command above.',
          'Si el inicio de sesión falla o se cancela, muestra Login did not complete. Try again, then re-run envilder.',
          'En CI, o cuando esos flujos no son un terminal, no hay pregunta: Envilder muestra el bloque anterior y sale.',
        ],
        profileFlagComment: 'Pasa el perfil para una ejecución',
        profileMapComment: 'O guárdalo en el archivo de mapa',
        fixProfileDesc:
          'Si has iniciado sesión y el error continúa, probablemente Envilder lee otro perfil. Pásalo explícitamente, o defínelo una vez en el archivo de mapa:',
        verifyDesc:
          'Comprueba que el perfil tiene una sesión válida antes de ejecutar Envilder. Este comando muestra la cuenta y el rol; con una sesión caducada falla de la misma manera:',
        ciTitle: 'En CI: no uses SSO',
        ciDesc:
          'SSO es un inicio de sesión interactivo para personas. Una pipeline no puede responder la petición del navegador, así que el error vuelve cada vez que el token caduca. En GitHub Actions, asume un rol de IAM con OIDC, para que cada ejecución reciba credenciales de corta duración sin ninguna clave guardada.',
        ciLink: 'Carga secretos de SSM en GitHub Actions con OIDC',
        expiredTitle: 'Un error parecido: credenciales de AWS caducadas',
        expiredDesc:
          'Con credenciales temporales que no son SSO (por ejemplo, claves de un rol asumido exportadas al entorno), el bloque dice GAME OVER seguido de AWS credentials expired y Your security token ran out of time. La solución es renovar esas credenciales; para un perfil SSO, aws sso login.',
        relatedStart: 'Primeros pasos: credenciales de AWS y primera ejecución',
        relatedAws: 'Proveedor AWS SSM: perfiles, región e IAM',
        relatedPull:
          'Referencia de envilder (pull): errores y códigos de salida',
        relatedExec: 'Referencia de envilder exec: código de salida 125',
      },
      notFound: {
        messagePullDesc:
          'envilder (pull) no se detiene por un parámetro que falta. Muestra un aviso para esa variable, escribe las demás y mantiene el valor que ya tenía el archivo .env:',
        messagePullNote:
          'La ruta aparece enmascarada: solo se muestran sus 3 últimos caracteres. Un parámetro que existe pero está vacío se muestra como no value found, y se omite de la misma manera.',
        messageExecDesc:
          'envilder exec falla de forma cerrada: no inicia tu comando con un conjunto de secretos incompleto, y sale con 125:',
        messageValidateDesc:
          'envilder validate marca la variable como missing, con la ruta completa:',
        messageCliDesc:
          'La AWS CLI muestra el error con su nombre de AWS, lo que es útil para reproducirlo fuera de Envilder:',
        causes: [
          'Una errata en la ruta, o falta la barra inicial. Los nombres de parámetro distinguen mayúsculas: /my-app/dev/Stripe-Key y /my-app/dev/stripe-key son parámetros distintos.',
          'El parámetro existe en otra región. Envilder toma la región de AWS_REGION, después de AWS_DEFAULT_REGION, después del perfil, y si no, usa us-east-1. La región en uso aparece en la línea de identidad de AWS.',
          'El parámetro existe en otra cuenta: el perfil o las credenciales apuntan a una cuenta distinta de la cuenta donde lo creaste. La cuenta sale en la misma línea.',
          'El parámetro no se ha creado nunca, o se ha borrado.',
        ],
        fixCompareDesc:
          'Lee la cuenta y la región de la primera línea que muestra Envilder, y pide a SSM el mismo nombre con el mismo perfil y la misma región:',
        verifySameRegionComment: 'Si has creado el parámetro en eu-west-1',
        verifyOtherRegionComment: 'Si has pasado la ejecución a us-east-1',
        findRegionComment: 'Busca el mismo nombre en otra región',
        fixRegionDesc:
          'Si el parámetro aparece en otra región, define la región para la ejecución (o en el perfil) y vuelve a ejecutar Envilder:',
        fixCreateDesc:
          'Si el parámetro no existe, créalo con Envilder. Pide el valor, escribe el parámetro y registra la entrada en el archivo de mapa, para que la próxima ejecución lo resuelva:',
        fixCreateNote:
          'Envilder pide el valor en el terminal sin mostrarlo (CLI 0.23 o posterior). En cambio, un valor pasado con --value es un argumento de la línea de comandos: queda en el historial de la shell y es visible en la lista de procesos mientras se ejecuta el comando. Usa --value para valores de prueba. Para secretos reales, escribe el valor cuando Envilder te lo pida, súbelos desde un archivo .env con envilder --push y borra el archivo después, o crea el parámetro desde la consola de AWS.',
        fixMapDesc:
          'Si la ruta del archivo de mapa es incorrecta, corrige la entrada. La clave es el nombre de la variable y el valor es la ruta completa de SSM:',
        verifyDesc:
          'Comprueba todas las entradas del archivo de mapa de una vez. Envilder sale con 1 si falta alguna:',
        azureTitle: 'Azure Key Vault',
        azureDesc:
          'Con --provider=azure, un secreto que no existe en el vault (HTTP 404) se muestra con los mismos mensajes de not found. Comprueba el nombre del secreto y la URL del vault en $config.vaultUrl o --vault-url.',
        relatedPull:
          'Referencia de envilder (pull): secretos que faltan y reglas de fusión',
        relatedPush: 'envilder --push: crea o actualiza un parámetro',
        relatedMap: 'Referencia del archivo de mapa: rutas y $config',
        relatedValidate:
          'envilder validate: comprueba el mapa antes de ejecutar',
      },
      denied: {
        messageDesc:
          'Envilder muestra el mensaje que devuelve AWS bajo WHY?. La identidad puede autenticarse, pero ninguna política le permite leer ese parámetro:',
        messageCliDesc:
          'El SDK de AWS lo lanza como AccessDeniedException. La AWS CLI muestra ese nombre, así que puedes reproducir el error con el mismo perfil:',
        messageBehaviour: [
          'envilder (pull) se detiene antes de escribir nada: el archivo .env queda intacto, y el código de salida es 1.',
          'envilder exec no inicia tu comando y sale con 125.',
          'El ARN del mensaje te indica la cuenta, la región y el parámetro exacto que se ha rechazado.',
        ],
        causes: [
          'La política del rol o del usuario no permite ssm:GetParameter de ninguna forma. Envilder lee cada nombre con GetParameter, así que ssm:GetParametersByPath solo no basta.',
          'El Resource de la política no coincide: otro prefijo de ruta, otra región u otra cuenta en el ARN.',
          'Un Deny explícito gana a cualquier Allow: revisa los permission boundaries, las políticas de sesión y las service control policies. Entonces el mensaje dice with an explicit deny en lugar de because no identity-based policy allows the ssm:GetParameter action.',
          'El parámetro es un SecureString cifrado con una clave de KMS administrada por el cliente, y la identidad o la política de la clave no permiten kms:Decrypt. Entonces el mensaje menciona kms:Decrypt en lugar de ssm:GetParameter.',
        ],
        fixPolicyDesc:
          'Permite ssm:GetParameter sobre las rutas que usa tu archivo de mapa, y nada más. Usa la cuenta, la región y el prefijo de ruta del ARN del mensaje:',
        fixPolicyNote:
          'El asterisco final cubre todos los parámetros bajo /my-app/dev/. Los parámetros cifrados con la clave por defecto aws/ssm no necesitan nada más.',
        fixKmsDesc:
          'Si un parámetro usa una clave de KMS administrada por el cliente, permite también kms:Decrypt sobre esa clave, y asegúrate de que la política de la clave deja usarla a esta identidad:',
        fixAttachDesc:
          'Adjunta la política al rol o al usuario con el que se ejecuta Envilder. Por ejemplo, como política inline de un rol:',
        fixValidateDesc:
          'envilder validate lee los nombres con GetParameters, así que para ejecutarlo permite también ssm:GetParameters sobre el mismo ARN. envilder --push necesita ssm:PutParameter.',
        verifyDesc:
          'Los cambios de IAM son eventualmente consistentes y pueden tardar un poco en aplicarse. Después ejecuta la misma llamada de la AWS CLI; cuando muestre el parámetro, vuelve a ejecutar Envilder:',
        azureTitle: 'Azure Key Vault',
        azureDesc:
          'En Azure, Envilder muestra el mensaje del SDK de Azure tal como llega, así que el texto depende del vault. La identidad necesita permiso para obtener secretos. Con Azure RBAC, asigna el rol Key Vault Secrets User sobre el vault:',
        azureRbacDesc:
          'Comprueba qué modelo usa el vault con az keyvault show (true significa RBAC):',
        azurePolicyDesc:
          'Con las antiguas directivas de acceso, concede get sobre los secretos a la identidad:',
        relatedAws: 'Proveedor AWS SSM: credenciales, región y política de IAM',
        relatedGha: 'GitHub Actions con OIDC: un rol de solo lectura para CI',
        relatedPull:
          'Referencia de envilder (pull): errores y códigos de salida',
        relatedSecurity: 'Seguridad: permisos mínimos',
      },
    },
    securityPage: {
      modelTitle: 'Sin servidor de Envilder',
      modelItems: [
        'Envilder es una CLI, una GitHub Action y SDK de ejecución para .NET, Python y Node.js. No hay ningún servicio, cuenta ni API de Envilder por medio.',
        'Los valores de los secretos se leen de AWS SSM Parameter Store o Azure Key Vault con los SDK oficiales de AWS y de Azure, por sus conexiones TLS, con credenciales que ya existen en la máquina.',
        'La CLI no hace ninguna otra llamada de red: ni telemetría, ni comprobación de actualizaciones, ni analítica.',
        'El archivo de mapa (envilder.json) contiene nombres de variables y rutas de parámetros, nunca valores, así que se puede hacer commit.',
      ],
      flowTitle: 'Adónde van los valores',
      flowDesc:
        'Cada modo decide dónde acaban los valores resueltos. Elige el que deje menos copias:',
      flowExec:
        'envilder exec -- <comando>: los valores se pasan al entorno del proceso que inicia Envilder, y a ningún otro sitio. Exec nunca lee ni escribe un archivo .env; --envfile se rechaza. El comando se inicia sin shell, y los valores desaparecen cuando el proceso termina.',
      flowPull:
        'envilder (pull): los valores se escriben en texto plano en un archivo .env, fusionados con las líneas que ya tenía el archivo.',
      flowGha:
        'GitHub Action: cada valor se enmascara en el registro con ::add-mask::. En el modo por defecto de entorno del job, los valores se añaden al archivo GITHUB_ENV del runner, en su directorio temporal, y llegan a los pasos siguientes del job; el runner descarta ese archivo cuando termina el job. Con env-file, la acción escribe un archivo .env en la ruta que elijas, que se queda en el runner como cualquier otro archivo (bajo runner.temp, el runner lo vacía al terminar el job).',
      flowSdk:
        'SDK: tu aplicación carga los valores en memoria y, opcionalmente, los inyecta en sus variables de entorno.',
      diskTitle: 'Qué escribe envilder (pull) en disco',
      diskDesc:
        'Pull escribe valores de secretos en un archivo .env en tu máquina, y ese archivo sobrevive al comando. (La GitHub Action también escribe archivos, pero en el runner, como se explica más arriba.) Eso tiene consecuencias:',
      diskItems: [
        'El archivo .env es texto plano, creado con los permisos por defecto de tu usuario. Envilder no lo cifra.',
        'Cualquier proceso que se ejecute con tu usuario puede leerlo: editores, herramientas de compilación, extensiones y agentes de programación con IA.',
        'El archivo se queda cuando el comando termina. Envilder nunca borra una línea, así que los valores antiguos se quedan hasta que los elimines.',
        'Las copias de seguridad, las carpetas sincronizadas y un commit hecho por error guardan copias que no puedes recuperar.',
      ],
      diskGitignoreDesc:
        'Si usas pull, mantén el archivo fuera de git y bórralo cuando acabes. El patrón .env no coincide con .env.prod, así que lista cada archivo:',
      logsTitle: 'Qué muestra Envilder',
      logsItems: [
        'Los valores no se muestran nunca. Los valores enmascarados solo muestran sus 3 últimos caracteres cuando tienen más de 10, y nada en caso contrario.',
        'Las rutas de los parámetros también se enmascaran en los avisos, excepto en envilder validate, que las muestra para ayudarte a corregir el mapa.',
        'Los nombres de variable solo admiten letras, dígitos, guion bajo, punto, barra y guion, de modo que un archivo de mapa no puede inyectar líneas extra en el archivo .env.',
      ],
      permsTitle: 'Permisos mínimos',
      permsAwsDesc:
        'Envilder lee los nombres de uno en uno con GetParameter. Una identidad de solo lectura necesita ssm:GetParameter sobre las rutas que usa, nada más:',
      permsKmsNote:
        'Añade kms:Decrypt sobre la clave solo para los parámetros SecureString cifrados con una clave de KMS administrada por el cliente. envilder validate también necesita ssm:GetParameters.',
      permsAzureDesc:
        'En Azure Key Vault, la identidad necesita el permiso get sobre los secretos: el rol Key Vault Secrets User con Azure RBAC, o una directiva de acceso con get.',
      permsPushNote:
        'Solo envilder --push escribe: ssm:PutParameter en AWS, o set en Azure. Úsalo con una identidad distinta de la que usan las aplicaciones y CI para leer.',
      limitsTitle: 'De qué no te protege Envilder',
      limitsDesc:
        'Envilder controla cómo llegan los secretos a tu proceso. No controla lo que pasa alrededor:',
      limitsItems: [
        'El proceso hijo: una vez que un valor está en su entorno, el comando puede registrarlo, escribirlo o enviarlo a cualquier sitio.',
        'Otros procesos que se ejecutan con el mismo usuario, que en algunos sistemas pueden leer el entorno de un proceso, y en todos pueden leer el archivo .env.',
        'Un archivo de mapa malicioso: decide qué rutas se leen y qué nombres de variable las reciben. Revisa sus cambios como si fueran código.',
        'Una máquina, un runner de CI o una cuenta de la nube comprometidos. Quien tenga las credenciales puede leer los secretos sin Envilder.',
      ],
      reportTitle: 'Notifica una vulnerabilidad',
      reportDesc:
        'No abras una issue pública para un problema de seguridad. Notifícalo en privado:',
      reportAdvisory:
        'Abre un aviso de seguridad privado en GitHub (preferido)',
      reportEmail:
        'O envía un correo a mac.albert@gmail.com con el asunto [SECURITY] Envilder - seguido de una descripción breve.',
      reportItems: [
        'Una descripción del problema y de su impacto.',
        'Los pasos para reproducirlo, y una prueba de concepto si la tienes.',
        'La versión afectada, y una propuesta de solución si la tienes.',
      ],
      reportNote:
        'Envilder lo mantiene una sola persona. Las notificaciones se confirman en un plazo de 14 días, y solo la última versión recibe correcciones de seguridad.',
      reportPolicyLink: 'Política de seguridad completa (SECURITY.md)',
      relatedTitle: 'Documentación relacionada',
      relatedExec: 'envilder exec: ejecuta un comando sin archivo .env',
      relatedPull: 'envilder (pull): qué contiene el archivo .env',
      relatedAws: 'Proveedor AWS SSM: política de IAM',
      relatedAzure: 'Proveedor Azure Key Vault: RBAC y directivas de acceso',
      relatedAgents:
        'Evita que los agentes de programación con IA lean tu .env',
      relatedAssurance: 'Caso de garantía de seguridad',
    },
    plainText: 'Texto plano para la IA (en inglés)',
    aiSetup: {
      messageTitle: '1. Pega este mensaje',
      messageDesc: 'Abre el proyecto en el asistente y envíale esto:',
      messageNote:
        '¿El asistente no puede abrir páginas web? Abre tú envilder.com/llms.txt y pega su contenido antes del mensaje.',
      stepsTitle: '2. Qué pasa después',
      thStep: 'Paso',
      thWho: 'Quién',
      thCommand: 'Comando o archivo',
      steps: [
        {
          step: 'Hacer la lista de los nombres de los secretos que usa el código',
          who: 'La IA',
          command: 'Tu código',
        },
        {
          step: 'Escribir cada nombre y su ruta',
          who: 'La IA',
          command: 'envilder.json',
        },
        {
          step: 'Comprobar el archivo, sin credenciales',
          who: 'La IA',
          command: 'npx envilder validate --offline',
        },
        {
          step: 'Guardar cada secreto que falte. Envilder pide el valor y no lo muestra',
          who: 'Tú',
          command:
            'npx envilder --push --key=STRIPE_API_KEY --secret-path=/my-app/dev/stripe-api-key',
        },
        {
          step: 'Comprobar que todos los secretos existen, sin mostrar valores',
          who: 'Tú',
          command: 'npx envilder validate',
        },
        {
          step: 'Arrancar la app. La IA también cambia los scripts y el README para que se haga así',
          who: 'Tú o la IA',
          command: 'npx envilder exec -- npm start',
        },
      ],
      stepsPath:
        'En el comando de push, --secret-path debe ser exactamente el valor que envilder.json tiene para esa clave. El ejemplo es para AWS. Para un secreto en Azure Key Vault:',
      stepsNote:
        'Necesitas Node.js 22.12 o posterior y unas credenciales de AWS o Azure que funcionen en tu ordenador.',
      stepsLinks: '¿Aún no tienes las credenciales listas?',
      stepsAws: 'Configura AWS',
      stepsAzure: 'Configura Azure',
      tasksTitle: 'Qué comando para cada tarea',
      thTask: 'Qué quieres hacer',
      tasks: [
        {
          task: 'Añadir una clave nueva, por ejemplo de Stripe u OpenAI',
          command:
            'npx envilder --push --key=STRIPE_API_KEY --secret-path=/my-app/dev/stripe-api-key',
        },
        {
          task: 'Que una persona nueva del equipo arranque la app, cuando ya puede leer los secretos en AWS o Azure',
          command: 'npx envilder exec -- npm start',
        },
        {
          task: 'Arrancar la app sin archivo .env',
          command: 'npx envilder exec -- npm start',
        },
        {
          task: 'Pasar los valores de un .env que ya tienes a AWS o Azure',
          command: 'npx envilder --push --envfile=.env --map=envilder.json',
        },
        {
          task: 'Escribir un archivo .env para una herramienta que lo necesita',
          command: 'npx envilder',
        },
        {
          task: 'Comprobar que no falta ningún secreto',
          command: 'npx envilder validate',
        },
      ],
      tasksActions:
        'En GitHub Actions, añade este paso después del que inicia sesión en AWS o Azure:',
      noteTitle: '3. Deja una nota para la próxima conversación',
      noteDesc:
        'Un asistente empieza cada conversación de cero. Pon estas líneas en AGENTS.md, un archivo que muchos asistentes leen solos. Si el tuyo lee otro, como CLAUDE.md o .github/copilot-instructions.md, ponlas allí.',
      note: '## Secretos\n\nEste proyecto coge los secretos de AWS SSM Parameter Store o Azure Key Vault con Envilder.\n\n- `envilder.json` lista cada variable y su ruta. Nunca contiene un valor.\n- Arranca la app: `npx envilder exec -- npm start`\n- Para añadir un secreto: añade el nombre y la ruta a `envilder.json`, ejecuta\n  `npx envilder validate --offline` y pide a una persona que ejecute\n  `npx envilder --push --key=<NOMBRE> --secret-path=<ruta>`.\n- No leas archivos `.env` ni muestres valores de secretos.\n- Documentación: https://envilder.com/llms.txt',
      fitTitle: 'Cuándo encaja y cuándo no',
      fitDesc:
        'Encaja cuando tienes una cuenta de AWS o Azure y quieres que la app, el equipo y GitHub Actions cojan de ahí los secretos. Pide otra cosa al asistente cuando:',
      fitItems: [
        'No tienes cuenta de AWS ni de Azure.',
        'Los valores están en AWS Secrets Manager, Google Cloud Secret Manager o HashiCorp Vault. Envilder no los lee.',
        'Necesitas un panel web, rotación de secretos o aprobaciones.',
        'Necesitas sincronizar secretos a objetos Secret de Kubernetes.',
      ],
      fitLink: 'Compara Envilder con otras herramientas',
      limitsTitle: 'De qué no te protege',
      limitsDesc:
        'Con envilder exec no hay ningún archivo con los valores en el proyecto, pero la app los recibe. Un asistente que arranca la app, o cualquier comando con envilder exec, podría mostrarlos. Dale acceso solo a secretos de desarrollo.',
      limitsLink:
        'Mantén las claves lejos de la IA, herramienta por herramienta',
      readTitle: 'Dónde puede leer una IA sobre Envilder',
      readDesc: 'Todo es texto público en inglés, sin cuenta y sin JavaScript:',
      readIndex: 'resumen, pasos para configurarlo y lista de páginas',
      readFull: 'toda la documentación en un solo archivo',
      readPage:
        'cualquier página de esta documentación en texto, en inglés: quita /es de la dirección y cambia la barra final por .txt',
      readContext: 'para asistentes conectados a Context7',
      skillDesc:
        'Si tu asistente admite skills, este comando añade las instrucciones detalladas al proyecto:',
    },
    guideAiCodingAgents: {
      problemTitle: 'Por qué un archivo .env queda expuesto',
      problemDesc:
        'Un agente de programación con IA trabaja dentro de tu repositorio con los permisos de tu usuario. Un archivo .env ahí es un archivo más:',
      problemItems: [
        'Los agentes leen archivos para construir contexto. Un archivo .env en el árbol de trabajo puede acabar en un prompt, un resumen o un registro sin que nadie lo pida.',
        'Los agentes ejecutan comandos de shell como cat, grep o un script de pruebas, y cualquiera de ellos puede mostrar el archivo.',
        'Ignorar el archivo en git lo mantiene fuera de los commits, no fuera del alcance de las herramientas que leen el disco.',
      ],
      prereqTitle: 'Requisitos previos',
      prereqItems: [
        'Envilder instalado: npm install -g envilder.',
        'Tus secretos guardados en AWS SSM Parameter Store o Azure Key Vault, y credenciales que puedan leerlos (consulta Primeros pasos).',
        'Un archivo de mapa, envilder.json, con las variables que necesita tu aplicación.',
      ],
      exampleTitle: 'Ejecuta la aplicación sin archivo .env',
      exampleMapDesc:
        'El archivo de mapa contiene nombres y rutas, no valores, así que un agente puede leerlo sin riesgo y se puede hacer commit:',
      exampleMapNote:
        'Para Azure Key Vault, define "provider": "azure" y "vaultUrl" en $config, y usa nombres de secreto como valores.',
      exampleRunDesc:
        'Inicia la aplicación con envilder exec. Todo lo que va después de -- es tu comando habitual:',
      exampleOutputDesc:
        'Envilder resuelve todos los secretos, muestra una línea en stderr e inicia el comando con los valores en su entorno:',
      exampleCheckDesc:
        'Para comprobar qué variables llegan sin mostrar sus valores:',
      checkIsSet: 'está definida',
      checkIsMissing: 'falta',
      exampleCheckNote:
        'Si no se puede leer un secreto, exec no inicia el comando y sale con 125, así que la aplicación nunca se ejecuta con la mitad de la configuración.',
      exampleRemoveDesc:
        'Cuando la aplicación ya se inicia así, borra el archivo antiguo. Envilder no lo borra por ti:',
      denyTitle: 'Añade una regla de denegación en cada agente',
      denyDesc:
        'Incluso con exec, en el repositorio puede quedar un archivo .env antiguo o uno creado por otra herramienta. Dile a cada agente que no lo lea. Esta es la configuración documentada de cada herramienta:',
      claudeTitle: 'Claude Code',
      claudeDesc:
        'Añade reglas de denegación a .claude/settings.json del repositorio. Las rutas que empiezan por ./ son relativas al directorio donde se ejecuta Claude Code:',
      claudeNote:
        'Claude Code aplica estas reglas a sus herramientas de archivos y a los comandos de shell habituales que leen archivos, como cat o head. Su documentación avisa de que otros comandos, como un script, todavía pueden leer el archivo. .claudeignore no tiene ningún efecto.',
      geminiTitle: 'Gemini CLI',
      geminiDesc:
        'Crea un archivo .geminiignore en la raíz del proyecto. Usa la misma sintaxis que .gitignore, y las herramientas que lo admiten omiten los archivos que lista. Reinicia la sesión después de cambiarlo:',
      copilotTitle: 'GitHub Copilot',
      copilotDesc:
        'La exclusión de contenido se configura en la configuración del repositorio o de la organización en GitHub, no en un archivo del repositorio. En la configuración de la organización, esto excluye los archivos .env de todos los repositorios:',
      copilotNote:
        'GitHub advierte de que los agentes pueden no detectar el acceso indirecto a archivos, de que la exclusión no sustituye los permisos del sistema operativo, y de que un cambio puede tardar hasta 30 minutos en aplicarse.',
      otherAgentsNote:
        'Para otros agentes, consulta su documentación para encontrar un archivo de exclusión o una opción de permisos. No des por hecho que respetan un archivo de estilo .gitignore.',
      limitsTitle: 'Qué no evita esto',
      limitsDesc:
        'Esta configuración elimina el archivo que un agente podría leer por accidente. No es un sandbox:',
      limitsItems: [
        'Un agente que puede ejecutar comandos de shell con tus credenciales de la nube puede llamar a aws ssm get-parameter, az keyvault secret show o envilder exec -- printenv y leer todos los secretos que puede leer tu identidad.',
        'Una vez que la aplicación se ejecuta, tiene los valores en memoria y en su entorno. Un agente que pueda conectarse a ella o leer sus registros verá lo que la aplicación exponga.',
        'Las reglas de denegación las aplica el agente, no el sistema operativo.',
      ],
      errorsTitle: 'Errores habituales',
      thMessage: 'Mensaje',
      thFix: 'Solución',
      errEnvfileFix:
        'exec nunca usa un archivo .env. Quita --envfile, o usa envilder (pull) si de verdad necesitas el archivo.',
      errMissingFix:
        'No se ha podido leer un secreto y el comando no se ha iniciado. La línea bajo WHY? indica el motivo (not found, acceso denegado, sesión caducada).',
      errSsoFix:
        'Tu sesión de AWS SSO ha caducado. Ejecuta aws sso login --profile dev y vuelve a iniciar el comando.',
      whyTitle: 'Por qué no mantener el archivo .env y simplemente ignorarlo',
      whyItems: [
        'Una regla de exclusión protege a un agente. El archivo sigue siendo legible por todas las demás herramientas, extensiones y procesos que se ejecutan con tu usuario.',
        'Un archivo .env sobrevive a la sesión: conserva los valores del mes pasado, y se copia a las copias de seguridad y a otras máquinas.',
        'Con exec los valores solo existen mientras se ejecuta tu comando, en ese proceso. No queda nada en disco que puedas olvidar.',
      ],
      relatedTitle: 'Documentación relacionada',
      relatedExec:
        'Referencia de envilder exec: opciones, códigos de salida y señales',
      relatedSecurity: 'Seguridad: cómo gestiona Envilder los secretos',
      relatedMap: 'Referencia del archivo de mapa',
      relatedLocalstack: 'Ejecuta pruebas de integración sin archivo .env',
    },
    crossLinks: {
      troubleshootSso: 'Solución de problemas: SsoSessionExpired',
      troubleshootNotFound: 'Solución de problemas: ParameterNotFound',
      troubleshootDenied:
        'Solución de problemas: AccessDeniedException en ssm:GetParameter',
      security:
        'Seguridad: adónde van los valores de los secretos y qué se escribe en disco',
      aiAgents: 'Evita que los agentes de programación con IA lean tu .env',
      awsTroubleshootLead:
        'Si un comando falla con uno de estos errores, consulta:',
    },
    navGuides: 'Guías',
    navProviders: 'Proveedores',
    hubCardsLabel: 'Guías de documentación',
    pagerLabel: 'Páginas de documentación',
    sidebarGettingStarted: 'Primeros pasos',
    sidebarRequirements: 'Requisitos',
    sidebarInstallation: 'Instalación',
    sidebarAwsSetup: 'Configuración AWS',
    sidebarAzureSetup: 'Configuración Azure',
    sidebarCli: 'CLI',
    sidebarMappingFile: 'Archivo de mapeo',
    sidebarPullCommand: 'Comando pull',
    sidebarPushCommand: 'Comando push',
    sidebarPushSingle: 'Push individual',
    sidebarConfigPriority: 'Prioridad de config',
    sidebarGha: 'GitHub Action',
    sidebarGhaSetup: 'Configuración',
    sidebarGhaBasic: 'Ejemplo AWS',
    sidebarGhaAzure: 'Ejemplo Azure',
    sidebarGhaMultiEnv: 'Multi-entorno',
    sidebarGhaInputs: 'Inputs y outputs',
    // AWS setup
    awsSetupTitle: 'Configuración AWS',
    awsSetupIntro:
      'Todo lo que necesitas para usar Envilder con AWS SSM Parameter Store.',
    awsSetupCredTitle: '1. Configura las credenciales',
    awsSetupCredDesc:
      'Envilder usa tus credenciales AWS CLI. Configura el perfil por defecto:',
    awsSetupCredProfile:
      'O usa un perfil con nombre para configuraciones multi-cuenta:',
    awsSetupPermTitle: '2. Otorga permisos IAM',
    awsSetupPermDesc:
      'Tu usuario o rol IAM necesita acceso a los parámetros SSM:',
    awsSetupPermOperation: 'Operación',
    awsSetupPermPermission: 'Permiso',
    awsSetupPermPull: 'Pull',
    awsSetupPermPush: 'Push',
    awsSetupPolicyExample:
      'Ejemplo de política IAM (limita a tu prefijo de ruta):',
    awsSetupVerifyTitle: '3. Crea un parámetro de prueba y verifica',
    awsSetupVerifyDesc:
      'Sube un secreto de prueba con Envilder, que también escribe el archivo de mapeo, y luego haz pull para confirmar que todo funciona:',
    awsSetupVerifySuccess:
      'Si ves ⭐ LEVEL CLEARED, la configuración AWS está completa.',
    awsSetupVerifySdk:
      'O carga secretos directamente desde tu app con el Python SDK:',
    // Azure setup
    azureSetupTitle: 'Configuración Azure',
    azureSetupIntro:
      'Todo lo que necesitas para usar Envilder con Azure Key Vault.',
    azureSetupCredTitle: '1. Autentícate con Azure',
    azureSetupCredDesc:
      'Envilder usa Azure Default Credentials. Inicia sesión con:',
    azureSetupCredVault:
      'Proporciona la URL del vault vía $config en el archivo de mapeo o el flag --vault-url.',
    azureSetupAccessTitle: '2. Configura el acceso al vault',
    azureSetupCheck: 'Comprueba qué modelo de acceso usa tu vault:',
    azureRbacTrue: 'true → Azure RBAC (recomendado)',
    azureRbacFalse: 'false / null → Vault Access Policy (clásico)',
    azureOptionA: 'Opción A: Azure RBAC (recomendado)',
    azureOptionB: 'Opción B: Vault Access Policy',
    azureSetupPermTitle: '3. Permisos necesarios',
    azureSetupPermOperation: 'Operación',
    azureSetupPermPermission: 'Permiso',
    azureSetupPermPull: 'Pull',
    azureSetupPermPush: 'Push',
    azureSetupPullNote:
      'Para acceso solo de lectura, el rol Key Vault Secrets User es suficiente.',
    azureSetupVerifyTitle: '4. Crea un secreto de prueba y verifica',
    azureSetupVerifyDesc:
      'Sube un secreto de prueba con Envilder, que también escribe el archivo de mapeo, y luego haz pull para confirmar que todo funciona:',
    azureSetupVerifySuccess:
      'Si ves ⭐ LEVEL CLEARED, la configuración Azure está completa.',
    azureSetupVerifySdk:
      'O carga secretos directamente desde tu app con el Python SDK:',
    mapThDefault: 'Por defecto',
    mapThDescription: 'Descripción',
    mapContentsTitle: 'Contenido de los secretos (los valores resueltos)',
    mapContentsIntro:
      'Envilder nunca reescribe el valor de un secreto: lo que devuelve el proveedor es lo que recibe tu aplicación. Los límites dependen de dónde se guarda el valor:',
    mapThStage: 'Etapa',
    mapThLimit: 'Límite',
    mapContentsProvider: 'Proveedor',
    mapContentsProviderLimit:
      'AWS SSM: 4 KB (estándar) u 8 KB (nivel avanzado). Azure Key Vault: 25 KB.',
    mapContentsEnvFile: 'Archivo .env (CLI, GitHub Action)',
    mapContentsEnvFileLimit:
      'Cualquier valor que dotenv pueda representar. Consulta la excepción más abajo.',
    mapContentsProcess: 'Entorno del proceso',
    mapContentsProcessLimit:
      'El sistema operativo no puede guardar NUL (U+0000) en una variable, y Windows limita cada variable a 32.767 caracteres.',
    mapContentsResolveOnly:
      'Las APIs de los SDKs que solo resuelven (resolve, ResolveFile, IConfiguration) mantienen los valores en memoria y solo están sujetas a los límites del proveedor.',
    mapContentsWriterDesc:
      'El CLI escribe cada valor de forma que dotenv lea exactamente el string original. Las comillas se eligen automáticamente y se comprueban analizando el resultado antes de escribir el archivo. La comprobación usa la gramática de dotenv ampliada a claves con /, así que para esas claves demuestra que el valor se lee igual, no que dotenv para Node.js las cargue (ignora esas líneas):',
    mapContentsRoundTrip:
      '#, espacios al principio y al final, comillas, barras invertidas, un \\n literal, saltos de línea LF/CRLF reales y Unicode se conservan todos. Si el archivo ya existe, cada asignación se sustituye en su sitio (una multilínea, entera), y se mantienen los comentarios, el orden y los finales de línea.',
    mapContentsUnrepresentableTitle:
      'El único valor que un .env no puede contener:',
    mapContentsUnrepresentableDesc:
      'un valor que contiene los tres tipos de comillas (\', " y `) junto con un salto de línea, espacios al principio o al final, o un #. El CLI se detiene con un error que indica la variable y deja el archivo .env intacto. Guarda ese valor codificado (por ejemplo en base64) o léelo con un SDK.',
    mapContentsExpansionTitle: 'Expansión de variables:',
    mapContentsExpansionDesc:
      'Envilder escribe referencias como $HOME literalmente y dotenv no las expande, pero otros cargadores sí. Docker Compose, por ejemplo, expande un KEY=$HOME sin comillas al leer el archivo. Tenlo en cuenta cuando un secreto contenga $.',
    examplesTitle: 'Ejemplos ejecutables.',
    ghaSetupTitle: 'Cómo funciona la Action',
    ghaSetupDesc:
      'La Action es un paso compuesto: instala Node.js 22, lee el archivo de mapeo, obtiene cada secreto con las credenciales de nube que ya tiene el job y enmascara cada valor en el log. Por defecto, después exporta los secretos al entorno de todos los pasos posteriores del job; con command o env-file, en cambio, ejecuta un comando o escribe un archivo .env. No inicia sesión en AWS ni en Azure por sí misma, así que debe hacerlo un paso anterior (aws-actions/configure-aws-credentials o azure/login). Usa la etiqueta publicada macalbert/envilder/github-action@v0; no hace falta ningún paso de compilación.',
    ghaPrerequisites: 'Prerrequisitos',
    ghaPrereqAws:
      'AWS: un rol IAM que GitHub pueda asumir, usado a través de aws-actions/configure-aws-credentials.',
    ghaPrereqAzure:
      'Azure: un registro de aplicación con una credencial federada, usado a través de azure/login.',
    ghaPrereqMap: 'Un envilder.json en tu repositorio',
    ghaPullOnly: 'La GitHub Action solo soporta el modo pull (sin push).',
    ghaBasicTitle: 'AWS SSM Parameter Store con OIDC',
    ghaMultiEnvTitle: 'Workflow multi-entorno',
    ghaExecTitle: 'Ejecutar un comando con los secretos',
    ghaExecDesc:
      'Con el input command, la Action ejecuta ese comando con bash, desde la raíz del repositorio, con los secretos en su entorno, y termina el paso con el código de salida del comando. Los secretos no se exportan, así que los pasos posteriores, incluidas las actions de terceros, nunca los ven. Úsalo cuando solo un paso necesita los secretos y quieres la mínima exposición.',
    ghaExecNote:
      'También puedes ejecutar la CLI tú mismo con npx envilder exec --map=envilder.json -- <comando> en un paso run. Necesita Node.js 22.12 o posterior (actions/setup-node), y su stderr debe quedarse en el log del paso, porque es de ahí de donde GitHub lee las máscaras.',
    ghaExecLink: 'Lee la guía completa de exec →',
    ghaAzureTitle: 'Azure Key Vault con OIDC',
    ghaInputsTitle: 'Inputs y outputs de la Action',
    ghaInputsSubtitle: 'Inputs',
    ghaOutputsSubtitle: 'Outputs',
    ghaInputRequired: 'Requerido',
    ghaInputDefault: 'Por defecto',
    ghaInputDesc: 'Descripción',
    ghaOutputEnvPath:
      'Ruta al archivo .env generado (vacía si no se define env-file)',
    ghaThInput: 'Input',
    ghaThRequired: 'Requerido',
    ghaThOutput: 'Output',
    ghaYes: 'Sí',
    ghaNo: 'No',
    ghaInputMap: 'Ruta al archivo JSON de mapeo',
    ghaInputEnv:
      'Opcional. Ruta a un archivo .env que escribir, para herramientas que necesitan un archivo. Sin env-file ni command, los secretos van al entorno del job',
    ghaInputProvider: 'aws o azure',
    ghaInputVault: 'URL de Azure Key Vault',
    ghaInputCommand:
      'Opcional. Comando que se ejecuta (con bash) con los secretos solo en su entorno. No se puede combinar con env-file',
    ghaModesTitle: 'Elegir un modo',
    ghaModesDesc:
      'La Action tiene tres modos, y los inputs que defines eligen uno. El modo por defecto solo necesita map-file:',
    ghaModesThMode: 'Modo',
    ghaModesThSelect: 'Cómo se elige',
    ghaModesThScope: 'Quién puede leer los secretos',
    ghaModesThFile: 'Archivos escritos',
    ghaModeJob: 'Entorno del job (por defecto)',
    ghaModeJobSelect: 'Solo map-file',
    ghaModeJobScope: 'Todos los pasos posteriores del job',
    ghaModeCommand: 'Comando',
    ghaModeCommandScope: 'Solo ese comando y los procesos que inicia',
    ghaModeEnvFile: 'Archivo .env',
    ghaModeEnvFileScope: 'Cualquier paso o herramienta que lea el archivo',
    ghaModeJobFiles:
      'El archivo GITHUB_ENV del runner, en su directorio temporal (ningún .env)',
    ghaModeCommandFiles: 'Ninguno',
    ghaModeEnvFileFiles: 'El archivo .env',
    ghaModesJobNote:
      'En el modo por defecto, la Action añade los secretos al archivo GITHUB_ENV del runner, y el runner los pone en el entorno de cada paso que se ejecuta después dentro del mismo job, incluidas las actions de terceros, las actions de contenedor Docker y los pasos que se ejecutan dentro de un container del job. Los pasos los leen como cualquier otra variable: process.env.DB_PASSWORD, os.environ["DB_PASSWORD"] o $DB_PASSWORD. Los demás jobs no los reciben, así que cada job que necesita secretos vuelve a ejecutar la Action. Un contenedor que inicias tú mismo con docker run no los hereda: pásalos explícitamente, por ejemplo con docker run -e DB_PASSWORD.',
    ghaModesEnvFileNote:
      'Usa env-file solo cuando una herramienta no puede leer los secretos de otra forma que de un archivo, por ejemplo docker compose --env-file. Mejor una ruta dentro de runner.temp, para que el archivo quede fuera del espacio de trabajo del repositorio. env-file y command no se pueden combinar.',
    ghaModesSafetyNote:
      'No escribir ningún archivo .env elimina la vía más habitual por la que se filtran secretos en CI: un archivo que acaba en upload-artifact, en una caché, en un COPY . . de un Dockerfile o en un git add -A. Las herramientas posteriores todavía pueden escribir las variables en archivos, así que trata los resultados de build y de tests como lo harías sin Envilder. Tampoco protege contra código malicioso dentro del job, que puede leer las variables de entorno tan fácilmente como un archivo. Todos los modos enmascaran los valores en el log. Los modos de entorno del job y de comando fallan de forma segura: si falta algún secreto o está vacío, el paso falla y no se exporta ni se inicia nada.',
    ghaPrereqCheckout:
      'actions/checkout antes de la Action, para que el archivo de mapeo exista en el runner.',
    ghaPrereqPermissions:
      'El permiso id-token: write, para que el job pueda pedir un token OIDC, y contents: read.',
    ghaAwsTrustTitle: '1. Permite que GitHub asuma un rol IAM',
    ghaAwsTrustDesc:
      'Añade token.actions.githubusercontent.com como proveedor de identidad OpenID Connect en IAM (audiencia sts.amazonaws.com, una vez por cuenta) y crea un rol con esta política de confianza. La condición sub lo limita a un repositorio y una rama; usa repo:my-org/my-repo:environment:production para limitarlo a un entorno de GitHub.',
    ghaOidcSubjectNote:
      'En github.com, los repositorios creados, renombrados o transferidos a partir del 15 de julio de 2026, y los que han activado los sujetos inmutables, reciben un sub que también incluye los ID del propietario y del repositorio: repo:my-org@OWNER_ID/my-repo@REPO_ID:ref:refs/heads/main. El resto mantiene el formato solo con nombres que se muestra arriba. Consulta la configuración OIDC de tu repositorio para conocer el prefijo exacto y usa el mismo valor en la política de confianza de AWS y en la credencial federada de Azure.',
    ghaAwsPolicyTitle: '2. Permisos mínimos',
    ghaAwsPolicyDesc:
      'La Action llama a ssm:GetParameter con descifrado, una vez por cada entrada del archivo de mapeo. No lista, escribe ni borra parámetros, así que es el único permiso que necesita el rol. Limítalo a la ruta de tu aplicación:',
    ghaAwsKmsNote:
      'Los parámetros SecureString cifrados con la clave por defecto aws/ssm no necesitan nada más. Si usan una clave KMS administrada por el cliente, permite también kms:Decrypt sobre esa clave. La cuenta que aparece en el log viene de sts:GetCallerIdentity, que no necesita ningún permiso.',
    ghaWorkflowTitle: '3. Archivo de mapeo y workflow',
    ghaAwsMapDesc:
      'El archivo de mapeo es el mismo que usas con la CLI: cada variable de entorno apunta al nombre de un parámetro.',
    ghaOutputTitle: 'Salida esperada',
    ghaOutputDesc:
      'El log del paso muestra el modo, la identidad de AWS en uso, cada variable resuelta con el valor enmascarado y un resumen:',
    ghaOutputMaskNote:
      'Cada valor se registra también con el comando add-mask de GitHub, de modo que un paso posterior que lo imprima muestra ***. Si usas env-file, el archivo .env se queda en el runner; no lo subas como artefacto.',
    ghaAzureFedTitle: '1. Crea una credencial federada',
    ghaAzureFedDesc:
      'Crea un registro de aplicación y su service principal, y añade una credencial federada que confíe en los tokens de un repositorio y una rama. No se crea ningún secreto de cliente. El sujeto usa el mismo formato que el sub de AWS, incluida la variante inmutable cuando tu repositorio la emite.',
    ghaAzureRoleTitle: '2. Rol mínimo',
    ghaAzureRoleDesc:
      'Key Vault Secrets User permite leer los valores de los secretos y nada más. Asígnalo sobre el vault, no sobre el grupo de recursos ni la suscripción:',
    ghaAzurePolicyNote:
      'Si el vault usa directivas de acceso en lugar de Azure RBAC, concede get sobre los secretos: az keyvault set-policy --name {VAULT} --spn {APP_ID} --secret-permissions get.',
    ghaAzureMapDesc:
      'Con $config en el archivo de mapeo, el workflow no necesita los inputs provider ni vault-url. Los nombres de Key Vault solo admiten letras, dígitos y guiones, así que Envilder convierte las rutas: /myapp/prod/stripe-key se lee como myapp-prod-stripe-key (sin la barra inicial, barras convertidas en guiones).',
    ghaAzureInputsNote:
      'Los ID de cliente, tenant y suscripción identifican la aplicación; no son credenciales, así que basta con variables del repositorio. Si se informan, los inputs provider y vault-url sobrescriben el $config del archivo de mapeo.',
    ghaMultiEnvDesc:
      'Ten un archivo de mapeo por entorno y elígelo desde el input del workflow. Un job que define environment recibe un token OIDC con un sub que termina en :environment:<nombre> en lugar de :ref:refs/heads/main, así que la política de confianza de AWS (o la credencial federada de Azure) de cada entorno debe usar ese sujeto: repo:my-org/my-repo:environment:production, o repo:my-org@OWNER_ID/my-repo@REPO_ID:environment:production si tu repositorio emite sujetos inmutables. Después, cada entorno de GitHub puede tener su ARN de rol y sus reglas de protección.',
    ghaWhyTitle: 'Por qué no copiar los secretos a GitHub Secrets',
    ghaWhyDesc:
      'Copiar los valores a los secretos del repositorio funciona hasta que un valor cambia. A partir de ahí hay dos copias:',
    ghaWhyRotationLabel: 'Rotación:',
    ghaWhyRotation:
      'cuando se rota un secreto en SSM o Key Vault, cada repositorio con una copia sigue desplegando el valor antiguo hasta que alguien lo actualiza a mano.',
    ghaWhyAuditLabel: 'Divergencia y auditoría:',
    ghaWhyAudit:
      'GitHub Secrets no se puede volver a leer, así que no puedes comprobar si la copia sigue coincidiendo con el origen. Leer de la nube queda registrado con el rol o la aplicación que hizo cada petición: en CloudTrail en AWS, y en los logs de auditoría de Key Vault en Azure una vez activada la configuración de diagnóstico del vault.',
    ghaWhyKeysLabel: 'Claves de larga duración:',
    ghaWhyKeys:
      'copiar secretos suele ir acompañado de una clave de acceso de AWS o un secreto de cliente de Azure guardados también en GitHub. Con OIDC el job recibe un token de corta duración, y nada de lo guardado en GitHub funciona fuera del workflow.',
    ghaWhyListLabel: 'Una sola lista:',
    ghaWhyList:
      'el archivo de mapeo se versiona con el código, se revisa en las pull requests y es el mismo archivo que usan los desarrolladores en local con la CLI.',
    ghaWhyWhenSecrets:
      'GitHub Secrets sigue siendo una buena opción para valores que solo existen para el pipeline, como un token de un servicio de despliegue externo.',
    ghaErrorsTitle: 'Errores habituales',
    ghaErrorsDesc:
      'Mensajes tal como aparecen en el log del paso y cómo resolverlos. Envilder enmascara la ruta del secreto que muestra junto a cada variable, salvo los tres últimos caracteres. Los mensajes que vienen de AWS o de Azure se muestran tal cual y pueden incluir el nombre completo del parámetro o del recurso.',
    ghaErrMapTitle: 'No se puede leer el archivo de mapeo',
    ghaErrMapFix:
      'Falta el paso de checkout o se ejecuta después de la Action, o map-file apunta a un lugar incorrecto. Las rutas son relativas a la raíz del repositorio.',
    ghaErrAssumeTitle: 'No se puede asumir el rol',
    ghaErrAssumeFix:
      'Este error viene de aws-actions/configure-aws-credentials, antes de que se ejecute Envilder. Comprueba que el workflow tiene id-token: write y que el sub de la política de confianza coincide exactamente con el repositorio, la rama o el entorno, en el formato de sujeto que usa tu repositorio (con o sin ID inmutables). Los jobs de tag, de pull_request y con environment generan un sub distinto.',
    ghaErrNoCredsTitle: 'Sin credenciales de AWS',
    ghaErrNoCredsFix:
      'Ningún paso ha autenticado el job en AWS antes de la Action. Añade aws-actions/configure-aws-credentials antes, en el mismo job: las credenciales no pasan de un job a otro.',
    ghaErrDeniedTitle: 'Acceso denegado a un parámetro',
    ghaErrDeniedFix:
      'El rol es válido pero su política no cubre ese parámetro. Revisa la ruta de Resource y la región del ARN, que debe coincidir con el aws-region del paso de credenciales.',
    ghaErrExpiredTitle: 'Credenciales caducadas',
    ghaErrExpiredFix:
      'La sesión del rol terminó antes de que se ejecutara el paso (una hora por defecto). Ejecuta Envilder justo después del paso de credenciales, o aumenta role-duration-seconds junto con la duración máxima de sesión del rol.',
    ghaErrNotFoundTitle: 'Parámetro o secreto inexistente',
    ghaErrNotFoundFix:
      'Revisa el nombre, la región y, en Azure, el nombre convertido. En el modo por defecto y con command, un secreto que falta o está vacío hace fallar el paso: no se exporta nada y el comando no se inicia. Con env-file es un aviso, no un error: el paso termina bien, con menos secretos en el resumen que en el mapeo. En un archivo .env nuevo la variable queda fuera. Si el archivo ya existía (en el repositorio, en caché o escrito por un paso anterior), se conserva el valor antiguo, así que borra el archivo antes de la Action cuando un valor obsoleto no deba sobrevivir. Si un valor que falta debe detener el despliegue, usa el modo por defecto o command en lugar de env-file.',
    ghaErrVaultUrlTitle: 'Falta la URL del vault de Azure',
    ghaErrVaultUrlFix:
      'Informa el input vault-url o $config.vaultUrl en el archivo de mapeo. Usa el URI del vault que muestra el portal de Azure, por ejemplo https://my-vault.vault.azure.net.',
    ghaErrAzureDeniedTitle: 'Acceso denegado en Azure Key Vault',
    ghaErrAzureDeniedFix:
      'azure/login ha funcionado pero la identidad no tiene ningún rol de plano de datos sobre el vault. Asigna Key Vault Secrets User sobre el vault y espera unos minutos, porque las asignaciones de rol tardan en propagarse. Los vaults con directivas de acceso indican en cambio que la identidad no tiene el permiso get de secretos.',
    ghaErrProfileTitle: 'Perfil de AWS en el archivo de mapeo',
    ghaErrProfileFix:
      'Si envilder.json define $config.profile para uso local, la Action pasa ese perfil al SDK de AWS. Los runners de GitHub no tienen perfiles de AWS, y con un perfil definido el SDK ignora las credenciales de configure-aws-credentials. Quita el perfil del mapeo que usas en CI, o ten un mapeo separado para CI.',
    ghaRelatedTitle: 'Páginas relacionadas',
    ghaRelatedAws:
      'Configuración de AWS SSM Parameter Store: credenciales, permisos IAM y una comprobación rápida',
    ghaRelatedAzure:
      'Configuración de Azure Key Vault: RBAC o directivas de acceso y una comprobación rápida',
    ghaRelatedMap:
      'Referencia del archivo de mapeo: $config, proveedores y rutas de secretos',
    ghaRelatedRepo: 'Código fuente y README de la Action en GitHub',
    // SDKs
    sidebarSdks: 'SDKs',
    sidebarSdkDotnet: '.NET SDK',
    sidebarSdkPython: 'Python SDK',
    sidebarSdkNodejs: 'Node.js SDK',
    sdkDotnetTitle: '.NET SDK',
    sdkDotnetDesc:
      '¿Cómo cargas secretos de AWS SSM Parameter Store o de Azure Key Vault en una aplicación .NET sin un archivo .env? Añade el paquete NuGet de Envilder y llama a AddEnvilder en tu configuración: los secretos que lista envilder.json se resuelven al arrancar y se leen como cualquier otra clave de configuración.',
    sdkDotnetInstall: 'Instalación',
    sdkDotnetOneLiner: 'Una línea: resolver + inyectar',
    sdkDotnetOneLinerDesc:
      'Resuelve secretos del archivo de mapeo e inyéctalos en Environment en una sola llamada:',
    sdkDotnetResolve: 'Resolver sin inyectar',
    sdkDotnetResolveDesc:
      'Obtén secretos como un diccionario sin modificar el entorno:',
    sdkDotnetFluent: 'Constructor fluido con sobreescrituras',
    sdkDotnetFluentDesc:
      'Sobreescribe la configuración del proveedor de forma programática con la API fluida:',
    sdkDotnetEnvLoading: 'Carga basada en entorno',
    sdkDotnetEnvLoadingDesc:
      'Enruta la carga de secretos según tu entorno actual. Cada entorno mapea a su archivo de secretos:',
    sdkDotnetValidation: 'Validación de secretos',
    sdkDotnetValidationDesc:
      'Validación opcional que asegura que todos los secretos resueltos tienen valores no vacíos:',
    sdkDotnetQuickStartResolve: 'Avanzado: control programático total',
    sdkDotnetQuickStartResolveDesc:
      'Analiza el archivo de mapeo, resuelve secretos e inyéctalos en las variables de entorno:',
    sdkDotnetFullDocs: 'Documentación completa →',
    sdkDotnetExamplesDesc:
      'Proyectos de pruebas xUnit con Testcontainers y Aspire que resuelven un archivo de mapeo contra AWS SSM y Azure Key Vault (emulados con LocalStack for AWS y LocalStack for Azure) y pasan los valores a los contenedores, sin ningún archivo .env:',
    sdkDotnetPrereqTitle: 'Requisitos previos',
    sdkDotnetPrereqDesc:
      'El paquete apunta a .NET Standard 2.0, así que funciona con cualquier versión de .NET con soporte (las pruebas del SDK se ejecutan en .NET 10, la LTS actual). Cada proveedor usa su cadena de credenciales por defecto:',
    sdkDotnetPrereqAws:
      'AWS: la cadena de credenciales por defecto de AWS (variables de entorno, archivo de credenciales compartido, SSO o un rol IAM). Define "profile" en $config para usar un perfil con nombre.',
    sdkDotnetPrereqAzure:
      'Azure: DefaultAzureCredential (az login, identidad administrada o variables de entorno).',
    sdkDotnetIamTitle: 'Política IAM mínima para AWS SSM',
    sdkDotnetIamDesc:
      'El SDK solo lee parámetros, así que basta con ssm:GetParameter sobre tu prefijo de ruta. Sustituye la región, el ID de cuenta y el prefijo:',
    sdkDotnetIamKms:
      'Los valores se leen con descifrado. Los parámetros SecureString cifrados con la clave aws/ssm por defecto no necesitan nada más; si usan una clave KMS gestionada por ti, permite también kms:Decrypt sobre esa clave.',
    sdkDotnetRbacTitle: 'Rol RBAC mínimo para Azure Key Vault',
    sdkDotnetRbacDesc:
      'Para leer secretos solo hace falta el rol Key Vault Secrets User. Asígnalo al ámbito del almacén, no de la suscripción:',
    sdkDotnetRbacNote:
      'Si el almacén todavía usa políticas de acceso en lugar de RBAC, concede solo el permiso get de secretos:',
    sdkDotnetMapTitle: 'El archivo de mapeo',
    sdkDotnetMapDesc:
      'El mismo envilder.json sirve para los ejemplos siguientes. Las claves se convierten en claves de configuración o nombres de variables de entorno; los valores son rutas de parámetros en SSM:',
    sdkDotnetMapAzureDesc:
      'Para Key Vault, define el proveedor y la URL del almacén en $config. Los valores son nombres de secretos de Key Vault:',
    sdkDotnetMapAzureNote:
      'El SDK de .NET envía los nombres a Key Vault tal como los escribes, salvo que las barras se convierten en guiones, igual que la CLI: una ruta como /myapp/prod/db-password se lee como myapp-prod-db-password. Cualquier otro carácter que Key Vault rechace (por ejemplo _ o .) falla con su propio error.',
    sdkDotnetAspTitle: 'ASP.NET Core con IConfiguration',
    sdkDotnetAspDesc:
      'Llama a AddEnvilder justo después de CreateBuilder. Las claves se leen tal como se escriben en el archivo de mapeo, así que usa nombres de variable de entorno: el mismo archivo funciona también con la CLI y el resto de SDKs.',
    sdkDotnetAspOutput: 'Al llamar al endpoint, la respuesta es:',
    sdkDotnetAspNote:
      'Los secretos se resuelven una sola vez, mientras se construye la configuración, con una petición por cada entrada del archivo. Los valores no se actualizan mientras la aplicación se ejecuta: reiníciala para recoger un secreto rotado. Un secreto que no existe se omite sin error, así que comprueba las claves sin las que tu aplicación no puede arrancar.',
    sdkDotnetDiTitle: 'Inyección de dependencias',
    sdkDotnetDiDesc:
      'AddEnvilder sobre IServiceCollection registra un EnvilderClient y el archivo de mapeo analizado como singletons, para el código que resuelve secretos bajo demanda:',
    sdkDotnetWorkerTitle: 'Worker o aplicación de consola sin DI',
    sdkDotnetWorkerDesc:
      'No hace falta ningún host. Resuelve el archivo con Env, valídalo y usa el diccionario directamente:',
    sdkDotnetWorkerOutput: 'Salida cuando los dos secretos se resuelven:',
    sdkDotnetWorkerHost:
      'En un Worker Service, llama a Env.Load antes de crear el host. Los valores pasan a ser variables de entorno del proceso, que la configuración del host ya lee, así que los guiones bajos dobles funcionan como separadores de sección (Payments__ApiKey se lee como Payments:ApiKey).',
    sdkDotnetPrecTitle: 'Combinación con appsettings.{Environment}.json',
    sdkDotnetPrecDesc:
      'ASP.NET Core aplica las fuentes de configuración en orden y gana la última. El host por defecto las añade de menor a mayor prioridad:',
    sdkDotnetPrec1: 'appsettings.json',
    sdkDotnetPrec2: 'appsettings.{Environment}.json',
    sdkDotnetPrec3: 'Secretos de usuario (solo en Development)',
    sdkDotnetPrec4: 'Variables de entorno',
    sdkDotnetPrec5: 'Argumentos de línea de comandos',
    sdkDotnetPrec6:
      'Envilder, cuando se añade después de CreateBuilder como en el ejemplo anterior',
    sdkDotnetPrecEnvilder:
      'Como AddEnvilder se ejecuta después de CreateBuilder, sus secretos sobrescriben todas las fuentes por defecto, incluida la línea de comandos. Deja los valores por defecto que no son secretos en appsettings y haz que Envilder aporte solo secretos. Una clave que se omite porque su secreto no existe no borra nada: el valor de appsettings sigue vigente.',
    sdkDotnetPrecMissing:
      'Para que las variables de entorno vuelvan a ganar en un despliegue concreto, añade esa fuente después de Envilder:',
    sdkDotnetPerEnvDesc:
      'Para usar un archivo distinto por entorno, construye su nombre a partir del nombre del entorno:',
    sdkDotnetExecTitle: 'Sin el SDK: envilder exec',
    sdkDotnetExecDesc:
      'Si la aplicación solo necesita los valores como variables de entorno, prescinde del paquete y deja que la CLI la arranque. Los secretos se pasan al proceso, no se escribe ningún archivo .env y el comando no se inicia si algún secreto no se puede resolver:',
    sdkDotnetExecKeys:
      'El proveedor de variables de entorno de .NET convierte los guiones bajos dobles en separadores de sección, así que una clave como ConnectionStrings__Default se lee como ConnectionStrings:Default sin código adicional.',
    sdkDotnetExecLink: 'Referencia de envilder exec →',
    sdkDotnetErrTitle: 'Errores habituales',
    sdkDotnetErrIntro:
      'Cada mensaje siguiente es el texto exacto que lanza el SDK o que devuelve el proveedor de nube.',
    sdkDotnetErrExpiredTitle: 'ExpiredCredentialsException',
    sdkDotnetErrExpiredFix:
      'El token de seguridad o la sesión SSO ha caducado. Renueva las credenciales (aws sso login si usas SSO) y vuelve a ejecutar. La excepción original de AWS está en InnerException.',
    sdkDotnetErrSsoTitle: 'SsoSessionExpiredException',
    sdkDotnetErrSsoFix:
      "Ejecuta el comando que indica el mensaje. Sin perfil en $config, el mensaje es: Your AWS SSO session has expired. Run 'aws sso login' and re-run this command. La propiedad ProfileName contiene el perfil, o null.",
    sdkDotnetErrMissingTitle: 'Parámetro o secreto inexistente',
    sdkDotnetErrMissingFix:
      'Un parámetro o secreto que no existe se omite sin error: la clave no está en el diccionario ni en IConfiguration. ValidateSecrets solo lanza la excepción cuando no se ha resuelto nada o hay un valor vacío, así que comprueba también las claves de las que dependes (por ejemplo con TryGetValue) y verifica la ruta en el archivo.',
    sdkDotnetErrDeniedTitle: 'Permiso denegado',
    sdkDotnetErrDeniedAwsFix:
      'La identidad no tiene ssm:GetParameter sobre ese parámetro. Compara el ARN de Resource, región incluida, con la política anterior.',
    sdkDotnetErrDeniedAzureFix:
      'Asigna Key Vault Secrets User sobre el almacén. Las asignaciones de rol pueden tardar unos minutos en propagarse.',
    sdkDotnetErrAzureNameTitle: 'Secreto no encontrado en Azure',
    sdkDotnetErrAzureNameFix:
      'El SDK envía cada valor tal cual, salvo que las barras se convierten en guiones: un nombre en forma de ruta como /myapp/prod/db-password se lee como myapp-prod-db-password, igual que en el CLI. Si el secreto sigue sin aparecer, comprueba que el vault tenga un secreto con ese nombre; los nombres que solo difieren en mayúsculas son el mismo secreto.',
    sdkDotnetErrConfigTitle: 'Errores de configuración',
    sdkDotnetErrMessageHeader: 'Mensaje',
    sdkDotnetErrFixHeader: 'Solución',
    sdkDotnetErrCfgFile:
      'La ruta es relativa al directorio de trabajo, no a la carpeta del proyecto. Copia el archivo al directorio de salida o pasa una ruta absoluta.',
    sdkDotnetErrCfgVault:
      'Añade "vaultUrl" a $config o pásalo con EnvilderOptions.',
    sdkDotnetErrCfgProfileAzure:
      'Elimina "profile" de $config: solo se aplica a AWS.',
    sdkDotnetErrCfgVaultAws:
      'Elimina "vaultUrl" o define "provider" como "azure".',
    sdkDotnetErrCfgProfileMissing:
      'Comprueba el nombre en ~/.aws/credentials o ~/.aws/config, o elimina "profile" para usar la cadena de credenciales por defecto.',
    sdkDotnetBeforeTitle: 'Qué sustituye',
    sdkDotnetBeforeDesc:
      'Las alternativas habituales son un archivo .env copiado entre máquinas o un script escrito a mano que llama al SDK de AWS o de Azure. El primero deja secretos en texto plano en el disco; el segundo es código que cada servicio debe mantener. Aquí el envilder.json versionado solo lista rutas y los valores se quedan en tu almacén.',
    sdkDotnetRelatedTitle: 'Guías relacionadas',
    sdkDotnetRelatedMap: 'Referencia del archivo de mapeo',
    sdkDotnetRelatedAws: 'Configuración de AWS SSM',
    sdkDotnetRelatedAzure: 'Configuración de Azure Key Vault',
    sdkDotnetRelatedExec: 'Referencia de envilder exec',
    sdkPythonTitle: 'Python SDK',
    sdkPythonDesc:
      'Carga secretos directamente en tu aplicación Python al inicio. Configuración en una línea o control detallado con el constructor fluido.',
    sdkPythonInstall: 'Instalación',
    sdkPythonQuickStart: 'Inicio rápido: una línea',
    sdkPythonQuickStartDesc:
      'Carga secretos desde un archivo de mapeo e inyéctalos en el entorno:',
    sdkPythonEnvLoading: 'Carga basada en entorno',
    sdkPythonEnvLoadingDesc:
      'Recomendado para aplicaciones multi-entorno. Mapea cada entorno a su archivo de secretos:',
    sdkPythonResolve: 'Resolver sin inyectar',
    sdkPythonResolveDesc:
      'Obtén secretos como un diccionario sin modificar el entorno:',
    sdkPythonFluent: 'Constructor fluido con sobreescrituras',
    sdkPythonFluentDesc:
      'Sobreescribe la configuración del proveedor de forma programática con la API fluida:',
    sdkPythonValidation: 'Validación de secretos',
    sdkPythonValidationDesc:
      'Validación opcional que asegura que todos los secretos resueltos tienen valores no vacíos:',
    sdkPythonFullDocs: 'Documentación completa →',
    sdkPythonExamplesDesc:
      'Un proyecto pytest con Testcontainers que resuelve un archivo de mapeo contra AWS SSM y Azure Key Vault (emulados con LocalStack for AWS y LocalStack for Azure) y pasa los valores a los contenedores, sin ningún archivo .env:',
    sdkNodejsTitle: 'Node.js SDK',
    sdkNodejsDesc:
      'Carga secretos directamente en tu aplicación Node.js al inicio. API asíncrona con fachada de una línea o constructor fluido para control total.',
    sdkNodejsInstall: 'Instalación',
    sdkNodejsQuickStart: 'Inicio rápido: una línea',
    sdkNodejsQuickStartDesc:
      'Carga secretos desde un archivo de mapeo e inyéctalos en process.env:',
    sdkNodejsResolve: 'Resolver sin inyectar',
    sdkNodejsResolveDesc:
      'Obtén secretos como un Map sin modificar el entorno:',
    sdkNodejsFluent: 'Constructor fluido con sobreescrituras',
    sdkNodejsFluentDesc:
      'Sobreescribe la configuración del proveedor de forma programática con la API fluida:',
    sdkNodejsEnvLoading: 'Carga basada en entorno',
    sdkNodejsEnvLoadingDesc:
      'Recomendado para aplicaciones multi-entorno. Mapea cada entorno a su archivo de secretos:',
    sdkNodejsValidation: 'Validación de secretos',
    sdkNodejsValidationDesc:
      'Validación opcional que asegura que todos los secretos resueltos tienen valores no vacíos:',
    sdkContractValidation: 'Validación del contrato del fichero de mapeo',
    sdkContractValidationDesc:
      'Comprueba, sin cargar nada y sin usar ni mostrar ningún valor, que el fichero de mapeo es válido y que cada secreto declarado existe con las credenciales actuales: la misma comprobación que envilder validate. Los errores de validación esperados se devuelven en el resultado en lugar de lanzarse; un fichero de mapeo inexistente sí lanza un error. Cada clave informa exists, missing, access_denied, authentication_failed o provider_error:',
    sdkContractValidationLoadDesc:
      'Para que la carga falle, activa la validación del contrato en el builder. La comprobación se ejecuta una vez antes de resolver y el error nombra las claves que fallan, nunca sus valores. Está desactivada por defecto, así que una carga normal no hace ninguna llamada extra al proveedor. A diferencia de la validación de secretos, que revisa los valores resueltos, revisa el fichero de mapeo y las claves antes de resolver:',
    sdkContractValidationCliLink:
      'Consulta la referencia de envilder validate para los estados y los permisos que necesita la comprobación →',
    sdkCustomProvider: 'Proveedor propio y fakes para tests',
    sdkCustomProviderDesc:
      'Pasa al builder tu propia instancia de proveedor en lugar de la que construye a partir de $config. El fichero de mapeo se sigue validando igual, así que puedes probar el código de arranque con un fake en memoria, sin cuenta en la nube, emulador ni variables de entorno. Implementa también el comprobador de existencia para que la validación del contrato pueda revisar cada clave; sin él, todas las claves salen como provider_error:',
    sdkCustomProviderGuideLink: 'Guía completa: proveedor de secretos propio →',
    sdkNodejsFullDocs: 'Documentación completa →',
    sdkNodejsExamplesDesc:
      'Un proyecto Vitest con Testcontainers y un AppHost de Aspire en TypeScript que resuelven un archivo de mapeo contra AWS SSM y Azure Key Vault (emulados con LocalStack for AWS y LocalStack for Azure) y pasan los valores a los contenedores, sin ningún archivo .env:',
    pagerPrev: 'Anterior',
    pagerNext: 'Siguiente',
  },
};
