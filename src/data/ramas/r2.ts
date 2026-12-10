import type { RamaSection } from '../types';

export const rama2: RamaSection = {
  id: 'rama-2',
  number: 2,
  title: 'Seguridad de Sesión y Cifrado (Capas 6 y 5)',
  unidadLabel: 'Sección 2.1 · Capas 6-5',
  bloqueId: 'bloque-1',
  centerNode: {
    id: 'r2-seguridad-sesion',
    title: '2. Seguridad de Sesión: TLS 1.3 y SSH',
    shortLabel: '2. Seguridad (TLS 1.3 y SSH)',
    ramaId: 'rama-2',
    ramaTitle: 'Seguridad de Sesión y Cifrado (Capas 6 y 5)',
    unidadLabel: 'Capas 6 y 5',
    bloqueId: 'bloque-1',
    summary:
      'La protección criptográfica en las Capas 6 y 5 del modelo OSI se sustenta en dos estándares complementarios: TLS 1.3 (RFC 8446) para el ecosistema web, Git sobre HTTPS, AS2 y cloud; y SSH (RFC 4251) para administración segura, SFTP y Git sobre SSH.',
    keyPoints: [
      {
        term: 'TLS 1.3 (RFC 8446)',
        detail:
          'Optimiza velocidad (handshake en 1-RTT y reanudación 0-RTT), impone Forward Secrecy con ECDHE, elimina algoritmos obsoletos y cifra el certificado X.509 del servidor.',
      },
      {
        term: 'SSH (RFC 4251)',
        detail:
          'Arquitectura modular en 3 capas internas (Transport, UserAuth y Connection) que autentica servidor y cliente y multiplexa múltiples canales lógicos sobre un único puerto TCP 22.',
      },
      {
        term: 'Qué garantizan ambos',
        detail:
          'Confidencialidad (nadie lee), integridad (nadie modifica sin ser detectado), autenticidad (sabés con quién hablás) y privacidad frente a dispositivos intermediarios.',
      },
    ],
    comparison: {
      title: 'TLS 1.3 vs. SSH en las Capas 6 y 5',
      headers: ['Aspecto', 'TLS 1.3 (RFC 8446)', 'SSH (RFC 4251)'],
      rows: [
        ['Autenticación típica', 'Servidor por certificado X.509 (PKI); cliente por token/OAuth/mTLS', 'Servidor por host key; cliente por clave pública (RSA/Ed25519) o contraseña'],
        ['Multiplexación nativa', 'Delegada a HTTP/2 o QUIC', 'Nativa en SSH Connection Protocol con ventana por canal'],
        ['Puertos habituales', 'TCP 443 / UDP 443 (en QUIC)', 'TCP 22'],
        ['Protocolos del TP que lo usan', 'HTTPS, Git (HTTPS), AS2, MFT', 'SFTP, Git (SSH), MFT'],
      ],
    },
    examTip:
      'Una pregunta clásica de examen es comparar qué autentica TLS vs. SSH: TLS suele apoyarse en certificados X.509 emitidos por autoridades certificantes (PKI), mientras SSH divide explícitamente la autenticación del servidor (Transport) y del cliente por clave pública/contraseña (UserAuth).',
    resources: [
      { kind: 'TP', title: 'Sección 2.1 — Seguridad de sesión y cifrado (pág. 4)' },
      { kind: 'RFC', title: '[1] RFC 8446 — TLS 1.3 (2018) · [2] RFC 4251 — SSH Architecture (2006)' },
    ],
    quiz: [
      {
        question: '¿Cuáles son los dos estándares principales de seguridad en las Capas 6 y 5 analizados en el informe?',
        options: [
          'BGP y Anycast.',
          'TLS 1.3 (RFC 8446) y SSH (RFC 4251).',
          'TCP y UDP.',
          'HPACK y QPACK.',
        ],
        correctIndex: 1,
        explanation:
          'La seguridad de sesión y cifrado en Capas 6 y 5 se apoya principalmente en TLS 1.3 (RFC 8446) y SSH (RFC 4251).',
      },
    ],
  },
  left: [
    {
      type: 'group',
      id: 'r2-tls-group',
      title: '2.1 TLS 1.3 (RFC 8446)',
      layout: 'grid',
      children: [
        {
          id: 'r2-tls-rtt',
          title: 'Handshake en 1-RTT y Reanudación 0-RTT',
          shortLabel: '1-RTT y 0-RTT',
          ramaId: 'rama-2',
          ramaTitle: 'Seguridad de Sesión y Cifrado (Capas 6 y 5)',
          unidadLabel: 'RFC 8446',
          bloqueId: 'bloque-1',
          summary:
            'TLS 1.3 reduce a la mitad la latencia de establecimiento de sesión respecto a TLS 1.2 al completar el saludo criptográfico inicial en un único viaje de ida y vuelta (1-RTT) y habilitar la reanudación instantánea en 0-RTT.',
          keyPoints: [
            {
              term: '1-RTT (Handshake inicial)',
              detail:
                'El cliente envía en el primer vuelo sus parámetros y clave efímera, completando el acuerdo criptográfico en un solo ida y vuelta (TLS 1.2 requería 2-RTT).',
            },
            {
              term: '0-RTT (Reanudación)',
              detail:
                'Permite retomar sesiones recientes sin demora adicional enviando datos desde el primer paquete.',
            },
            {
              term: 'Impacto en transferencias',
              detail:
                'Especialmente valioso en enlaces de alta latencia (móviles o intercontinentales), donde cada RTT extra retrasa el inicio real de la descarga.',
            },
          ],
          formulas: [
            {
              label: 'Latencia de arranque criptográfico',
              expression: 'TLS 1.2 = 2-RTT  →  TLS 1.3 inicial = 1-RTT  |  Reanudación = 0-RTT',
              note: 'En HTTP/3, TLS 1.3 se fusiona con el arranque de QUIC para no sumar un RTT aparte de TCP.',
            },
          ],
          examTip:
            'Recordá qué significa RTT: Round-Trip Time (tiempo de viaje de ida y vuelta). Bajar de 2-RTT a 1-RTT reduce drásticamente el tiempo hasta el primer byte descargado.',
          resources: [{ kind: 'RFC', title: '[1] RFC 8446 — TLS 1.3 · Sección 2.1 del TP (pág. 4)' }],
          quiz: [
            {
              question: '¿En cuántos viajes de ida y vuelta (RTT) completa TLS 1.3 su handshake inicial y su reanudación de sesión reciente?',
              options: [
                '3-RTT inicial y 2-RTT en reanudación.',
                '1-RTT inicial y 0-RTT en reanudación.',
                '2-RTT inicial y 1-RTT en reanudación.',
                '0-RTT inicial y 1-RTT en reanudación.',
              ],
              correctIndex: 1,
              explanation:
                'TLS 1.3 completa el handshake inicial en 1-RTT y permite retomar sesiones recientes sin demora adicional (0-RTT).',
            },
          ],
        },
        {
          id: 'r2-tls-ecdhe',
          title: 'ECDHE y Forward Secrecy',
          shortLabel: 'ECDHE y Forward Secrecy',
          ramaId: 'rama-2',
          ramaTitle: 'Seguridad de Sesión y Cifrado (Capas 6 y 5)',
          unidadLabel: 'RFC 8446',
          bloqueId: 'bloque-1',
          summary:
            'TLS 1.3 exige el acuerdo de claves temporales y descartables por cada sesión mediante ECDHE (Elliptic Curve Diffie-Hellman Ephemeral), garantizando Forward Secrecy de forma obligatoria.',
          keyPoints: [
            {
              term: 'ECDHE (claves descartables)',
              detail:
                'Cada conexión genera su propio par de claves efímeras sobre curvas elípticas que se destruyen al terminar la sesión.',
            },
            {
              term: 'Forward Secrecy (Secreto hacia adelante)',
              detail:
                'Incluso si un atacante compromete o roba la clave privada del servidor en el futuro, el tráfico cifrado capturado en el pasado NO podrá descifrarse.',
            },
            {
              term: 'Por qué fue un cambio obligatorio',
              detail:
                'En TLS 1.2 todavía existía el intercambio de claves RSA estático, que no protegía sesiones pasadas si la clave del servidor se filtraba.',
            },
          ],
          examTip:
            'Si te piden explicar Forward Secrecy con un ejemplo simple: "Es como si alguien graba hoy una conversación cifrada y dentro de un año roba la llave privada del servidor; con ECDHE igual no puede descifrar lo de hoy porque las claves de sesión eran efímeras y ya no existen".',
          resources: [{ kind: 'RFC', title: '[1] RFC 8446 — TLS 1.3 · Sección 2.1 del TP (pág. 4)' }],
          quiz: [
            {
              question: '¿Qué propiedad criptográfica garantiza el uso obligatorio de ECDHE en TLS 1.3?',
              options: [
                'No repudio legal mediante MDN.',
                'Forward Secrecy: tráfico capturado antes no puede descifrarse aunque la clave del servidor se comprometa en el futuro.',
                'Compresión de cabeceras sin pérdida.',
                'Enrutamiento Anycast por BGP.',
              ],
              correctIndex: 1,
              explanation:
                'ECDHE negocia claves temporales descartables por sesión, asegurando Forward Secrecy.',
            },
          ],
        },
        {
          id: 'r2-tls-x509',
          title: 'Cifrado del Certificado X.509',
          shortLabel: 'Certificado X.509 cifrado',
          ramaId: 'rama-2',
          ramaTitle: 'Seguridad de Sesión y Cifrado (Capas 6 y 5)',
          unidadLabel: 'RFC 8446',
          bloqueId: 'bloque-1',
          summary:
            'A diferencia de TLS 1.2, donde el certificado del servidor viajaba legible durante el handshake, TLS 1.3 cifra el certificado digital X.509 para reforzar la privacidad frente a observadores pasivos.',
          keyPoints: [
            {
              term: '¿Qué es un certificado X.509?',
              detail:
                'Es el documento digital estándar que acredita la identidad del servidor (o entidad en AS2) y vincula esa identidad con su clave pública.',
            },
            {
              term: 'Mejora frente a TLS 1.2',
              detail:
                'En TLS 1.3 el certificado se envía ya dentro del tramo cifrado del handshake, evitando que terceros que inspeccionan la red pasivamente identifiquen a los extremos.',
            },
          ],
          examTip:
            'Conectá este concepto con AS2: los certificados X.509 aparecen en DOS lugares de tu TP — en TLS 1.3 (para autenticar servidores web y cifrarse durante el handshake) y en AS2 (para cifrar el sobre S/MIME con el certificado público de la empresa destinataria).',
          resources: [{ kind: 'RFC', title: '[1] RFC 8446 — TLS 1.3 · Sección 2.1 del TP (pág. 4)' }],
          quiz: [
            {
              question: '¿Qué mejora de privacidad introduce TLS 1.3 sobre el certificado digital X.509 respecto a TLS 1.2?',
              options: [
                'Reemplaza X.509 por contraseñas en texto plano.',
                'Cifra el certificado X.509 del servidor durante el handshake para dificultar la identificación pasiva de los extremos.',
                'Lo envía únicamente por el puerto TCP 21.',
                'Lo almacena en AWS CloudWatch.',
              ],
              correctIndex: 1,
              explanation:
                'En TLS 1.3 el certificado X.509 viaja cifrado durante el handshake, protegiendo la identidad de los extremos frente a observadores pasivos.',
            },
          ],
        },
        {
          id: 'r2-tls-obsoletos',
          title: 'Eliminación de Algoritmos Obsoletos',
          shortLabel: 'Sin cifrados obsoletos',
          ramaId: 'rama-2',
          ramaTitle: 'Seguridad de Sesión y Cifrado (Capas 6 y 5)',
          unidadLabel: 'RFC 8446',
          bloqueId: 'bloque-1',
          summary:
            'TLS 1.3 depuró la lista histórica de suites criptográficas eliminando algoritmos débiles o vulnerables y dejando únicamente esquemas modernos seguros de cifrado autenticado.',
          keyPoints: [
            {
              term: 'Reducción de superficie de ataque',
              detail:
                'Impide ataques de degradación (downgrade) hacia algoritmos viejos e inseguros que permanecían por compatibilidad en versiones anteriores.',
            },
            {
              term: 'Cifrado autenticado moderno',
              detail:
                'Combina confidencialidad e integridad en un único paso eficiente (esquemas AEAD), evitando debilidades históricas de modos heredados.',
            },
          ],
          examTip:
            'Destacá que TLS 1.3 no solo es "más rápido" (1-RTT/0-RTT), sino "más limpio y seguro por diseño": obliga a usar ECDHE y borra el legado vulnerable de TLS 1.2.',
          resources: [{ kind: 'RFC', title: '[1] RFC 8446 — TLS 1.3 · Sección 2.1 del TP (pág. 4)' }],
          quiz: [
            {
              question: '¿Cuál es una ventaja clave de eliminar algoritmos obsoletos en TLS 1.3?',
              options: [
                'Permite usar FTP sin NAT.',
                'Reduce la superficie de ataque y elimina cifrados débiles o sin Forward Secrecy.',
                'Hace que TCP no necesite handshake.',
                'Elimina la necesidad de resolución DNS.',
              ],
              correctIndex: 1,
              explanation:
                'Eliminar algoritmos obsoletos evita debilidades criptográficas y ataques de degradación, obligando a usar suites modernas seguras.',
            },
          ],
        },
      ],
    },
  ],
  right: [
    {
      type: 'group',
      id: 'r2-ssh-layers-group',
      title: '2.2 Arquitectura SSH en 3 Capas (RFC 4251)',
      layout: 'stack',
      children: [
        {
          id: 'r2-ssh-transport',
          title: 'Capa 1: SSH Transport Layer Protocol',
          shortLabel: '1) SSH Transport Layer',
          ramaId: 'rama-2',
          ramaTitle: 'Seguridad de Sesión y Cifrado (Capas 6 y 5)',
          unidadLabel: 'RFC 4251',
          bloqueId: 'bloque-1',
          summary:
            'Es la base de SSH sobre TCP (puerto 22): establece el túnel criptográfico seguro antes de que el usuario envíe cualquier credencial.',
          keyPoints: [
            {
              term: 'Intercambio de claves',
              detail:
                'Acuerda las claves de sesión para proteger toda la comunicación posterior.',
            },
            {
              term: 'Autenticación del SERVIDOR',
              detail:
                'Verifica la identidad del servidor remoto (clave de host) para evitar ataques Man-in-the-Middle.',
            },
            {
              term: 'Cifrado simétrico e integridad',
              detail:
                'Aplica cifrado simétrico sobre todo el flujo y verifica que ningún paquete haya sido alterado en tránsito.',
            },
          ],
          examTip:
            'Ojo con el orden: primero se autentica el SERVIDOR en SSH Transport; recién cuando el túnel ya está cifrado, el cliente se autentica en la capa siguiente.',
          resources: [{ kind: 'RFC', title: '[2] RFC 4251 — SSH Architecture · Sección 2.1 y 3.3 del TP' }],
          quiz: [
            {
              question: '¿Qué responsabilidades cumple el SSH Transport Layer Protocol?',
              options: [
                'Autenticar al cliente y ejecutar comandos SFTP.',
                'Intercambio de claves, autenticación del servidor, cifrado simétrico e integridad.',
                'Enrutar paquetes IP entre Sistemas Autónomos.',
                'Comprimir packfiles de Git con zlib.',
              ],
              correctIndex: 1,
              explanation:
                'SSH Transport arma el túnel seguro: intercambia claves, autentica al servidor y garantiza cifrado simétrico e integridad.',
            },
          ],
        },
        {
          id: 'r2-ssh-userauth',
          title: 'Capa 2: SSH User Authentication Protocol',
          shortLabel: '2) SSH User Authentication',
          ramaId: 'rama-2',
          ramaTitle: 'Seguridad de Sesión y Cifrado (Capas 6 y 5)',
          unidadLabel: 'RFC 4251',
          bloqueId: 'bloque-1',
          summary:
            'Opera completamente dentro del túnel ya cifrado por SSH Transport para demostrar la identidad del cliente frente al servidor.',
          keyPoints: [
            {
              term: 'Autenticación por clave pública',
              detail:
                'Método recomendado y automatizable usando pares criptográficos como RSA o Ed25519 (ideal para Git y scripts SFTP).',
            },
            {
              term: 'Autenticación por contraseña',
              detail:
                'También soportada, viajando siempre cifrada dentro del túnel SSH Transport (nunca en texto plano como FTP).',
            },
          ],
          examTip:
            'Mencioná explícitamente los algoritmos de clave pública citados en tu TP: RSA y Ed25519 (tanto en Git sobre SSH como en SFTP).',
          resources: [{ kind: 'RFC', title: '[2] RFC 4251 — SSH Architecture · Sección 2.1 y 3.3 del TP' }],
          quiz: [
            {
              question: '¿Qué mecanismos de autenticación del cliente contempla el SSH User Authentication Protocol en el informe?',
              options: [
                'Solo certificados X.509 y recibos MDN.',
                'Clave pública criptográfica (como RSA o Ed25519) o contraseña.',
                'Comandos PORT y PASV.',
                'Políticas IPsec e IKEv2.',
              ],
              correctIndex: 1,
              explanation:
                'SSH UserAuth autentica al cliente mediante clave pública (RSA/Ed25519) o contraseña dentro del túnel cifrado.',
            },
          ],
        },
        {
          id: 'r2-ssh-connection',
          title: 'Capa 3: SSH Connection Protocol',
          shortLabel: '3) SSH Connection Protocol',
          ramaId: 'rama-2',
          ramaTitle: 'Seguridad de Sesión y Cifrado (Capas 6 y 5)',
          unidadLabel: 'RFC 4251',
          bloqueId: 'bloque-1',
          summary:
            'Una vez autenticados servidor y cliente, la capa SSH Connection multiplexa múltiples canales lógicos independientes sobre la misma conexión TCP cifrada.',
          keyPoints: [
            {
              term: 'Multiplexación sobre un único puerto',
              detail:
                'Permite ejecutar sesiones interactivas, túneles y el subsistema SFTP compartiendo una sola conexión TCP al puerto 22.',
            },
            {
              term: 'Soporte directo de SFTP',
              detail:
                'SFTP se activa solicitando el subsistema "sftp" dentro de una sesión administrada por esta tercera capa.',
            },
          ],
          examTip:
            'Si te preguntan en cuál de las 3 capas de SSH vive SFTP, la respuesta exacta es: como un subsistema ("sftp") multiplexado por el SSH Connection Protocol.',
          resources: [{ kind: 'RFC', title: '[2] RFC 4251 — SSH Architecture · Sección 2.1 y 3.3 del TP' }],
          quiz: [
            {
              question: '¿Cuál de las tres capas de SSH administra la multiplexación de canales lógicos y habilita el subsistema SFTP?',
              options: [
                'SSH Transport Layer Protocol.',
                'SSH User Authentication Protocol.',
                'SSH Connection Protocol.',
                'TLS 1.3.',
              ],
              correctIndex: 2,
              explanation:
                'SSH Connection Protocol multiplexa canales lógicos (incluidos subsistemas como sftp) sobre el túnel autenticado.',
            },
          ],
        },
      ],
    },
    {
      type: 'node',
      node: {
        id: 'r2-ssh-canales',
        title: '2.3 Canales SSH y Control de Flujo por Ventana',
        shortLabel: 'Canales SSH y Ajuste de Ventana',
        ramaId: 'rama-2',
        ramaTitle: 'Seguridad de Sesión y Cifrado (Capas 6 y 5)',
        unidadLabel: 'RFC 4251',
        bloqueId: 'bloque-1',
        summary:
          'El SSH Connection Protocol soporta cuatro tipos de canales lógicos y aplica control de flujo independiente para cada uno mediante mensajes de ajuste de ventana.',
        keyPoints: [
          {
            term: 'Tipos de canales lógicos',
            detail:
              'session (shell interactiva o ejecución de comandos), direct-tcpip y forwarded-tcpip (reenvío de puertos / túneles TCP) y subsystem (aplicaciones como "sftp").',
          },
          {
            term: 'Control de flujo independiente por canal',
            detail:
              'Cada canal gestiona su propia ventana mediante mensajes de ajuste de ventana, evitando que un canal con transferencia intensa ahogue al resto de los canales en la misma conexión.',
          },
        ],
        formulas: [
          {
            label: 'Canales lógicos de SSH Connection Protocol',
            expression: 'session  |  direct-tcpip  |  forwarded-tcpip  |  subsystem ("sftp")',
            note: 'Todos conviven multiplexados dentro de un solo socket TCP en el puerto 22.',
          },
        ],
        examTip:
          'Memorizá los 4 nombres de canales tal como figuran en la página 4 del TP (`session`, `direct-tcpip`, `forwarded-tcpip`, `subsystem`) y el mecanismo: mensajes de ajuste de ventana por canal.',
        resources: [{ kind: 'RFC', title: '[2] RFC 4251 — Sección 2.1 del TP (pág. 4)' }],
        quiz: [
          {
            question: '¿Cómo implementa SSH Connection Protocol el control de flujo independiente para cada canal lógico?',
            options: [
              'Abriendo un puerto dinámico distinto por cada canal.',
              'Mediante mensajes de ajuste de ventana independientes por canal.',
              'Cambiando de TCP a UDP.',
              'Usando el algoritmo BBR en Capa 7.',
            ],
            correctIndex: 1,
            explanation:
              'Cada canal lógico dentro de SSH Connection Protocol regula su flujo de forma independiente mediante mensajes de ajuste de ventana.',
          },
        ],
      },
    },
  ],
};
