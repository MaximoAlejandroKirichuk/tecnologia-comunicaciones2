import type { RamaSection } from '../types';

export const rama1: RamaSection = {
  id: 'rama-1',
  number: 1,
  title: 'Obsolescencia de FTP y Marco OSI',
  unidadLabel: 'Sección 1 · Intro y OSI',
  bloqueId: 'bloque-1',
  centerNode: {
    id: 'r1-crisis-ftp',
    title: '1. Obsolescencia de FTP y Enfoque OSI',
    shortLabel: '1. Crisis de FTP y OSI',
    ramaId: 'rama-1',
    ramaTitle: 'Obsolescencia de FTP y Marco OSI',
    unidadLabel: 'Sección 1',
    bloqueId: 'bloque-1',
    summary:
      'FTP (File Transfer Protocol) fue el estándar histórico para intercambiar archivos entre sistemas heterogéneos, pero quedó obsoleto por dos fallas estructurales: transmitir todo en texto plano y separar el canal de control de los puertos dinámicos de datos, lo que choca frontalmente con los firewalls y routers NAT modernos.',
    keyPoints: [
      {
        term: 'Origen del problema',
        detail:
          'FTP fue concebido en las primeras etapas de las redes de conmutación de paquetes, sin criptografía nativa ni contemplación de NAT o firewalls con inspección de estado.',
      },
      {
        term: 'Dos deficiencias críticas',
        detail:
          '1) Credenciales y datos en texto plano (FTP y TFTP). 2) Desacople entre el canal de control (TCP 21) y los sockets de datos dinámicos en modo activo o pasivo.',
      },
      {
        term: 'Pregunta de investigación del TP',
        detail:
          '¿Qué protocolos y tecnologías de red hacen posible que Git, HTTPS, SFTP, AS2 y las plataformas MFT funcionen, y en qué capas del modelo OSI actúa cada una?',
      },
    ],
    formulas: [
      {
        label: 'Eje de evolución arquitectónica',
        expression: 'FTP heredado (texto plano + puertos dinámicos) → Pila moderna (Capas 3 a 7 OSI, cifrada y de puerto único)',
        note: 'No existe un único sustituto universal para FTP, sino cinco especialistas en Capa 7.',
      },
    ],
    example: {
      title: 'Hilo conductor para abrir tu examen oral',
      content:
        'Para defender el informe arrancá por el problema: FTP no murió solo por falta de cifrado, sino porque su arquitectura de doble canal depende de que firewalls y NAT espíen el texto plano (DPI). Al cifrarlo, los middleboxes quedan ciegos y bloquean los datos. De ahí nace la necesidad de analizar toda la pila de Capas 7 a 3.',
    },
    examTip:
      'Nunca digas solamente "FTP era inseguro". La respuesta que demuestra dominio técnico es mencionar AMBAS causas: (1) texto plano frente a ataques pasivos/activos y (2) puertos dinámicos fuera del canal de control incompatibles con NAT y firewalls stateful cuando se cifra el tráfico.',
    resources: [
      { kind: 'TP', title: 'Resumen (Abstract) y Sección 1 — Introducción (págs. 2-3)' },
    ],
    quiz: [
      {
        question: '¿Cuáles son las dos deficiencias estructurales críticas que explican la obsolescencia de FTP?',
        options: [
          'Usar UDP por defecto y no admitir nombres de archivo largos.',
          'Transmisión de credenciales y datos en texto plano, y apertura dinámica de puertos de datos fuera del canal de control.',
          'Requerir certificados X.509 obligatorios y enlaces AWS Direct Connect.',
          'No funcionar sobre Ethernet ni fibra óptica.',
        ],
        correctIndex: 1,
        explanation:
          'FTP expone credenciales/datos en texto plano y desacopla el puerto TCP 21 de control de los puertos dinámicos de datos, rompiéndose frente a NAT y firewalls modernos.',
      },
      {
        question: '¿Cuál es la conclusión central que responde a la pregunta de investigación del trabajo?',
        options: [
          'SFTP reemplazó por completo a todos los demás protocolos.',
          'HTTP/3 eliminó la necesidad de usar Capa 3 y Capa 4.',
          'No existe un reemplazo universal para FTP, sino soluciones especializadas (HTTPS, Git, SFTP, AS2 y MFT) sobre una pila OSI modular de Capas 7 a 3.',
          'FTPS resolvió definitivamente los problemas de NAT sin restricciones.',
        ],
        correctIndex: 2,
        explanation:
          'Cada tecnología moderna de Capa 7 responde a necesidades específicas (velocidad web, deltas de código, administración remota, no repudio B2B o gobernanza en la nube).',
      },
    ],
  },
  left: [
    {
      type: 'node',
      node: {
        id: 'r1-texto-plano',
        title: '1.1 Texto plano en FTP y TFTP',
        shortLabel: 'Texto plano (FTP y TFTP)',
        ramaId: 'rama-1',
        ramaTitle: 'Obsolescencia de FTP y Marco OSI',
        unidadLabel: 'Sección 1.2',
        bloqueId: 'bloque-1',
        summary:
          'Tanto FTP como TFTP (Trivial FTP) carecen de mecanismos nativos de cifrado e integridad: credenciales, comandos y archivos viajan completamente legibles a través de la infraestructura IP.',
        keyPoints: [
          {
            term: 'Ataques pasivos (escucha / sniffing)',
            detail:
              'Un tercero que observa la red puede capturar usuario, contraseña y el contenido completo de los archivos sin alterar el tráfico ni dejar rastro.',
          },
          {
            term: 'Ataques activos (inyección / modificación)',
            detail:
              'Sin autenticación criptográfica ni integridad, un atacante en el camino puede alterar comandos o inyectar contenido malicioso en la sesión.',
          },
          {
            term: 'Exigencia actual',
            detail:
              'Garantizar confidencialidad, integridad y autenticidad de extremo a extremo de forma transparente a través del Internet global.',
          },
        ],
        comparison: {
          title: 'Vectores de ataque sobre canales en texto plano',
          headers: ['Tipo de ataque', 'Qué hace el atacante', 'Qué protege en la pila moderna'],
          rows: [
            ['Pasivo (escucha)', 'Captura paquetes para leer credenciales y archivos', 'Cifrado simétrico y ECDHE (TLS 1.3 / SSH)'],
            ['Activo (inyección)', 'Modifica o inyecta tráfico en la sesión', 'Integridad criptográfica y autenticación de extremos (X.509 / host keys)'],
          ],
        },
        examTip:
          'Diferenciá claramente ataque pasivo (escucha sin alterar paquetes) de ataque activo (inyección o modificación de tráfico). Ambos son posibles porque FTP/TFTP viajan sin cifrado ni verificación de integridad.',
        resources: [
          { kind: 'TP', title: 'Sección 1.1 y 1.2 — Contextualización y Justificación (pág. 2)' },
        ],
        quiz: [
          {
            question: '¿Qué expone la transmisión en texto plano de FTP y TFTP?',
            options: [
              'Únicamente la latencia del enlace físico.',
              'Credenciales y datos a ataques pasivos de escucha e inyecciones activas de tráfico.',
              'Solo el número de Sistema Autónomo BGP.',
              'El cifrado en reposo de AWS KMS.',
            ],
            correctIndex: 1,
            explanation:
              'Al carecer de protección criptográfica nativa, cualquier intermediario puede espiar (pasivo) o inyectar/modificar tráfico (activo).',
          },
        ],
      },
    },
    {
      type: 'group',
      id: 'r1-doble-canal-group',
      title: '1.2 Arquitectura de Doble Canal y Middleboxes',
      layout: 'stack',
      children: [
        {
          id: 'r1-port-pasv',
          title: 'Canal de control (TCP 21) y Modo Activo vs. Pasivo',
          shortLabel: 'PORT/EPRT vs. PASV/EPSV',
          ramaId: 'rama-1',
          ramaTitle: 'Obsolescencia de FTP y Marco OSI',
          unidadLabel: 'Sección 1.2',
          bloqueId: 'bloque-1',
          summary:
            'FTP separa la sesión en dos conexiones independientes: un canal fijo de control (puerto TCP 21) y sockets de datos que se abren dinámicamente mediante comandos negociados en Capa 7.',
          keyPoints: [
            {
              term: 'Canal de control (TCP 21)',
              detail:
                'Lleva la autenticación, navegación y la negociación de qué IP y puerto se usarán para mover cada archivo.',
            },
            {
              term: 'Modo Activo (PORT / EPRT)',
              detail:
                'El cliente le envía su IP y un puerto al servidor; el servidor intenta abrir la conexión de datos hacia el cliente (el firewall/NAT del cliente suele bloquearla).',
            },
            {
              term: 'Modo Pasivo (PASV / EPSV)',
              detail:
                'El servidor abre un puerto dinámico alto y se lo informa al cliente en la carga útil de Capa 7 para que el cliente inicie la conexión de datos (requiere abrir puertos en el firewall del servidor).',
            },
          ],
          formulas: [
            {
              label: 'Comandos de negociación en Capa 7',
              expression: 'Activo: PORT (IPv4) / EPRT (IPv6)  |  Pasivo: PASV (IPv4) / EPSV (IPv6)',
              note: 'Las variantes extendidas (EPRT/EPSV) adaptan la negociación de direcciones y puertos a IPv6.',
            },
          ],
          examTip:
            'Si te preguntan quién inicia la conexión de datos: en modo Activo (PORT/EPRT) la inicia el SERVIDOR hacia el cliente; en modo Pasivo (PASV/EPSV) la inicia el CLIENTE hacia un puerto dinámico del servidor.',
          resources: [{ kind: 'TP', title: 'Sección 1.2 — Justificación del estudio (pág. 2)' }],
          quiz: [
            {
              question: '¿Qué puerto utiliza FTP para el canal de control y qué comandos negocian el canal de datos?',
              options: [
                'TCP 22; comandos OPEN/READ.',
                'TCP 21; comandos PORT/EPRT (activo) y PASV/EPSV (pasivo).',
                'UDP 443; comandos SETTINGS/GOAWAY.',
                'TCP 80; cabeceras AS2-From y AS2-To.',
              ],
              correctIndex: 1,
              explanation:
                'FTP mantiene el canal de control en TCP 21 y negocia sockets de datos dinámicos con PORT/EPRT (activo) o PASV/EPSV (pasivo).',
            },
          ],
        },
        {
          id: 'r1-dpi-pinholes',
          title: 'NAT, Stateful Firewalls, DPI y Pinholes',
          shortLabel: 'NAT, DPI y Pinholes',
          ramaId: 'rama-1',
          ramaTitle: 'Obsolescencia de FTP y Marco OSI',
          unidadLabel: 'Sección 1.2',
          bloqueId: 'bloque-1',
          summary:
            'Para que FTP pudiera atravesar redes corporativas con NAT y firewalls con inspección de estado (stateful), los dispositivos intermedios debían leer la Capa 7 mediante DPI y abrir agujeros temporales llamados pinholes.',
          keyPoints: [
            {
              term: 'Inspección Profunda de Paquetes (DPI)',
              detail:
                'Los firewalls stateful y routers NAT inspeccionan la carga útil de Capa 7 buscando los comandos PORT/PASV en texto plano.',
            },
            {
              term: 'Reescritura de IP y puertos internos',
              detail:
                'El router NAT modifica dentro del propio mensaje de Capa 7 la dirección IP privada interna por la IP pública.',
            },
            {
              term: 'Pinholes temporales',
              detail:
                'El firewall abre dinámicamente un puerto temporal ("pinhole") únicamente para permitir pasar ese socket de datos negociado y luego lo cierra.',
            },
          ],
          examTip:
            'Recordá la palabra exacta del informe: "pinholes temporales". Un firewall stateful por sí solo no sabe qué puerto aleatorio negoció FTP a menos que haga DPI en Capa 7.',
          resources: [{ kind: 'TP', title: 'Sección 1.2 — Justificación del estudio (pág. 2)' }],
          quiz: [
            {
              question: '¿Por qué los routers NAT y firewalls stateful necesitaban aplicar DPI sobre el tráfico FTP tradicional?',
              options: [
                'Para comprimir las cabeceras con HPACK.',
                'Para leer los comandos PORT/PASV en Capa 7, reescribir IPs/puertos internos y habilitar pinholes temporales para el canal de datos.',
                'Para generar recibos MDN firmados.',
                'Para calcular deltas con zlib.',
              ],
              correctIndex: 1,
              explanation:
                'Sin leer la negociación de puertos en Capa 7 mediante DPI, los NAT/firewalls no saben qué conexión secundaria de datos permitir.',
            },
          ],
        },
      ],
    },
  ],
  right: [
    {
      type: 'node',
      node: {
        id: 'r1-cifrado-rompe-ftp',
        title: '1.3 ¿Por qué el cifrado rompe al FTP clásico?',
        shortLabel: 'Cifrado vs. Middleboxes en FTP',
        ramaId: 'rama-1',
        ramaTitle: 'Obsolescencia de FTP y Marco OSI',
        unidadLabel: 'Sección 1.2',
        bloqueId: 'bloque-1',
        summary:
          'Este es el dilema irresoluble de FTP: si lo dejás sin cifrar te roban credenciales y datos; pero si cifrás la carga útil de Capa 7, los middleboxes (NAT y firewalls) pierden visibilidad y bloquean el canal de datos.',
        keyPoints: [
          {
            term: 'Pérdida de visibilidad del middlebox',
            detail:
              'Al introducir cifrado sobre el canal de control (como ocurre al cifrar FTP), los firewalls y routers NAT ya no ven texto plano en Capa 7.',
          },
          {
            term: 'Bloqueo total de datos',
            detail:
              'Sin poder leer los comandos PORT/PASV, el firewall no puede abrir el pinhole temporal y el NAT no puede traducir direcciones incrustadas → la conexión de datos es descartada.',
          },
          {
            term: 'Solución de la arquitectura moderna',
            detail:
              'Protocolos que encapsulan control y datos dentro de una única conexión saliente a un puerto estándar (TCP/UDP 443 o TCP 22), sin requerir DPI ni puertos dinámicos.',
          },
        ],
        example: {
          title: 'Cadena causal de 4 pasos (oro puro para el oral)',
          isCode: true,
          content: `1. FTP usa control en TCP 21 + datos en puertos dinámicos (PORT/PASV).
2. NAT/Firewall necesitan DPI sobre Capa 7 en texto plano para abrir pinholes.
3. Si cifrás Capa 7 para proteger credenciales/datos -> DPI queda ciego.
4. Resultado: no se abre el pinhole -> bloqueo total del canal de datos.`,
        },
        examTip:
          'Si el profesor pregunta "¿y por qué no usar simplemente FTP cifrado y listo?", respondé esta cadena de 4 pasos. Es el argumento técnico más sólido de toda tu introducción.',
        resources: [{ kind: 'TP', title: 'Sección 1.2 — Justificación del estudio (pág. 2)' }],
        quiz: [
          {
            question: '¿Qué sucede en un firewall/NAT cuando se cifra el canal de control de FTP?',
            options: [
              'El firewall descifra automáticamente la clave privada del servidor.',
              'Los middleboxes pierden visibilidad sobre los comandos en texto plano, no pueden habilitar pinholes y se bloquea la conexión de datos.',
              'FTP cambia automáticamente a QUIC sobre UDP.',
              'Se habilita Forward Secrecy en Capa 2.',
            ],
            correctIndex: 1,
            explanation:
              'Al cifrarse la carga útil de Capa 7, los middleboxes no pueden inspeccionar los puertos negociados ni abrir pinholes temporales.',
          },
        ],
      },
    },
    {
      type: 'node',
      node: {
        id: 'r1-alcance-osi',
        title: '1.4 Modelo OSI (Capas 7 a 3) vs. TCP/IP y Alcance',
        shortLabel: 'Marco OSI (7 a 3) y Alcance',
        ramaId: 'rama-1',
        ramaTitle: 'Obsolescencia de FTP y Marco OSI',
        unidadLabel: 'Sección 1.5',
        bloqueId: 'bloque-1',
        summary:
          'Aunque en la práctica estos protocolos corren sobre la arquitectura TCP/IP, el informe utiliza las Capas 7 a 3 del modelo OSI como marco conceptual para separar limpiamente la aplicación de la seguridad/sesión, el transporte y la red.',
        keyPoints: [
          {
            term: 'Por qué elegir OSI (Capas 7 a 3)',
            detail:
              'En TCP/IP las capas 5, 6 y 7 se funden en una sola capa de Aplicación. OSI permite diferenciar la lógica de transferencia (Capa 7) del cifrado y manejo de sesión (Capas 6-5: TLS 1.3 y SSH).',
          },
          {
            term: 'Qué incluye el informe',
            detail:
              'Capa 7 (HTTPS, Git, SFTP, AS2, MFT), Capas 6-5 (TLS 1.3, SSH, KMS), Capa 4 (TCP, BBR, QUIC/UDP) y Capa 3 (IP, BGP, Anycast, CDNs, VPN IPsec, AWS Direct Connect).',
          },
          {
            term: 'Qué excluye el informe',
            detail:
              'No incluye sintaxis interna de FTP/TFTP ni especificaciones físicas o de enlace de Capa 1 y Capa 2 (Ethernet, Wi-Fi o fibra óptica).',
          },
        ],
        comparison: {
          title: 'Mapeo conceptual del informe (Capas 7 a 3)',
          headers: ['Capa OSI', 'Rol en el intercambio moderno', 'Tecnologías estudiadas'],
          rows: [
            ['Capa 7 (Aplicación)', 'Lógica de archivos, deltas, EDI, gobernanza', 'HTTPS (H2/H3), Git, SFTP, AS2, MFT'],
            ['Capas 6 y 5 (Pres./Sesión)', 'Cifrado, autenticación y multiplexación', 'TLS 1.3, SSH (3 capas), AWS KMS'],
            ['Capa 4 (Transporte)', 'Entrega confiable, flujo, congestión y streams', 'TCP (MSS, BBR) y QUIC sobre UDP'],
            ['Capa 3 (Red)', 'Rutas globales, cercanía, túneles y fibra privada', 'IP, BGP, Anycast/CDNs, IPsec, Direct Connect'],
          ],
        },
        examTip:
          'Si te preguntan "¿por qué no analizaron Ethernet, Wi-Fi o fibra óptica?", contestá que las Capas 1 y 2 quedan fuera de delimitación porque la pila moderna de Capas 3 a 7 opera de forma agnóstica respecto al medio físico.',
        resources: [{ kind: 'TP', title: 'Sección 1.4 y 1.5 — Objetivos, Alcance y Delimitaciones (pág. 3)' }],
        quiz: [
          {
            question: '¿Por qué el informe toma el modelo OSI (Capas 7 a 3) si en la práctica los protocolos operan sobre TCP/IP?',
            options: [
              'Porque TCP/IP no soporta cifrado TLS 1.3.',
              'Como marco conceptual para diferenciar la aplicación (Capa 7) de los mecanismos de seguridad y sesión (Capas 6 y 5).',
              'Porque el modelo OSI reemplaza a IPv6 en Internet.',
              'Para incluir detalles de cables Ethernet y señales Wi-Fi.',
            ],
            correctIndex: 1,
            explanation:
              'OSI permite separar conceptualmente los protocolos de aplicación (Capa 7) de la seguridad y sesión (Capas 6 y 5: TLS 1.3 y SSH).',
          },
        ],
      },
    },
  ],
};
