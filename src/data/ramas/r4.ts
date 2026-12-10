import type { RamaSection } from '../types';

export const rama4: RamaSection = {
  id: 'rama-4',
  number: 4,
  title: 'Capa de Red e Infraestructura (Capa 3)',
  unidadLabel: 'Sección 2.3 · Capa 3',
  bloqueId: 'bloque-1',
  centerNode: {
    id: 'r4-capa-red',
    title: '4. Capa de Red e Infraestructura Global',
    shortLabel: '4. Red e Infraestructura (L3)',
    ramaId: 'rama-4',
    ramaTitle: 'Capa de Red e Infraestructura (Capa 3)',
    unidadLabel: 'Capa 3',
    bloqueId: 'bloque-1',
    summary:
      'En la base de la pila analizada, la Capa 3 garantiza que los paquetes encuentren la ruta más rápida o más privada según el escenario: enrutamiento BGP global e interno, CDNs con Anycast para distribución masiva, túneles VPN IPsec sobre Internet y enlaces físicos dedicados como AWS Direct Connect.',
    keyPoints: [
      {
        term: 'Distribución global de alta velocidad',
        detail:
          'BGP + redes CDN + direccionamiento Anycast acercan los archivos al usuario final reduciendo latencia y saltos.',
      },
      {
        term: 'Intercambio privado sobre Internet público',
        detail:
          'VPN IPsec (políticas RFC 4301 + IKEv2 + ESP) protege tráfico corporativo entre organizaciones en Capa 3.',
      },
      {
        term: 'Conectividad privada sin Internet público',
        detail:
          'Enlaces físicos privados hacia la nube como AWS Direct Connect ofrecen máxima estabilidad y aislamiento para datos críticos.',
      },
    ],
    comparison: {
      title: 'Escenarios de Capa 3 según necesidad de negocio',
      headers: ['Tecnología Capa 3', 'Escenario ideal', 'Beneficio clave'],
      rows: [
        ['BGP (RFC 7938)', 'Internet entre AS y Data Centers a gran escala', 'Enrutamiento global y escalabilidad modular por racks'],
        ['CDN + Anycast (RFC 8499)', 'Distribución web masiva a millones de usuarios', 'Misma IP global; BGP envía al nodo más cercano'],
        ['VPN IPsec (RFC 4301/7296)', 'Envío privado empresa a empresa sobre Internet', 'Túnel cifrado con IKEv2 + ESP en Capa 3'],
        ['AWS Direct Connect', 'Datos críticos corporativos hacia la nube', 'Conexión física dedicada sin tocar Internet público'],
      ],
    },
    examTip:
      'Conectá Capa 3 con Capa 7 en tu exposición: HTTPS brilla junto a CDNs + Anycast/BGP, mientras que MFT (AWS Transfer Family) brilla junto a VPC Endpoints, VPN IPsec y AWS Direct Connect.',
    resources: [
      { kind: 'TP', title: 'Sección 2.3 — Capa de red e infraestructura (pág. 5)' },
      { kind: 'RFC', title: '[5] RFC 7938 · [6] RFC 8499 · [7] RFC 4301 · [8] RFC 7296' },
    ],
    quiz: [
      {
        question: '¿Qué tecnologías conforman la Capa 3 e infraestructura de red analizada en la Sección 2.3 del informe?',
        options: [
          'BGP, CDNs con Anycast, túneles VPN IPsec y enlaces dedicados AWS Direct Connect.',
          'TLS 1.3, SSH y S/MIME.',
          'Git Smart Protocol y subsistema SFTP.',
          'TCP BBR y QUIC.',
        ],
        correctIndex: 0,
        explanation:
          'La Sección 2.3 analiza BGP, CDNs + Anycast, VPN IPsec (RFC 4301 / IKEv2 / ESP) y enlaces físicos privados AWS Direct Connect.',
      },
    ],
  },
  left: [
    {
      type: 'node',
      node: {
        id: 'r4-bgp',
        title: '4.1 BGP en Internet y Centros de Datos',
        shortLabel: 'BGP Global y Data Centers',
        ramaId: 'rama-4',
        ramaTitle: 'Capa de Red e Infraestructura (Capa 3)',
        unidadLabel: 'RFC 7938',
        bloqueId: 'bloque-1',
        summary:
          'BGP (Border Gateway Protocol) es el protocolo de enrutamiento que conecta grandes redes independientes (Sistemas Autónomos) en Internet y que hoy también se usa internamente dentro de centros de datos modernos a gran escala.',
        keyPoints: [
          {
            term: 'Enrutamiento entre Sistemas Autónomos (AS)',
            detail:
              'Intercambia rutas IP entre proveedores, empresas y nubes que operan como redes independientes (AS) en Internet.',
          },
          {
            term: 'BGP interno en Data Centers (RFC 7938)',
            detail:
              'Interconecta los switches de red de cada rack bajo arquitecturas modulares, evitando sobrecargar las tablas de enrutamiento a medida que crece la infraestructura.',
          },
        ],
        examTip:
          'El detalle del RFC 7938 sorprende muy bien en el examen: casi todos saben que BGP une AS en Internet, pero pocos explican que también se usa INTERNAMENTE en data centers masivos entre racks para escalar sin colapsar tablas de enrutamiento.',
        resources: [{ kind: 'RFC', title: '[5] RFC 7938 — Use of BGP in Large-Scale Data Centers (2016) · Pág. 5' }],
        quiz: [
          {
            question: 'Además del enrutamiento entre Sistemas Autónomos (AS) en Internet, ¿para qué se emplea BGP según el RFC 7938?',
            options: [
              'Para cifrar archivos en reposo en S3.',
              'Internamente en centros de datos a gran escala para interconectar switches de racks de forma modular sin sobrecargar tablas de enrutamiento.',
              'Para autenticar usuarios SSH con Ed25519.',
              'Para reemplazar a DNS en navegadores web.',
            ],
            correctIndex: 1,
            explanation:
              'El RFC 7938 describe el uso modular de BGP dentro de grandes centros de datos para interconectar switches de racks.',
          },
        ],
      },
    },
    {
      type: 'node',
      node: {
        id: 'r4-cdn-anycast',
        title: '4.2 Redes CDN y Direccionamiento Anycast',
        shortLabel: 'CDNs + Anycast (RFC 8499)',
        ramaId: 'rama-4',
        ramaTitle: 'Capa de Red e Infraestructura (Capa 3)',
        unidadLabel: 'RFC 8499',
        bloqueId: 'bloque-1',
        summary:
          'Para entregar archivos y contenido web velozmente a millones de personas alrededor del planeta, se combinan redes distribuidas de caché (CDNs) con direccionamiento Anycast enrutado por BGP.',
        keyPoints: [
          {
            term: 'CDN (Content Delivery Network)',
            detail:
              'Mantiene copias replicadas de archivos y recursos web en servidores ubicados en distintas regiones del mundo.',
          },
          {
            term: 'Direccionamiento Anycast',
            detail:
              'Permite que todos esos servidores distribuidos geográficamente compartan una MISMA dirección IP.',
          },
          {
            term: 'Sinergia con BGP',
            detail:
              'BGP dirige automáticamente a cada usuario hacia el servidor más cercano a su ubicación, logrando descargas más veloces y menor demora.',
          },
        ],
        example: {
          title: 'Cómo funciona cuando descargás un archivo desde Buenos Aires',
          content:
            'Un archivo popular está replicado en nodos de una CDN en Buenos Aires, San Pablo, Miami y Madrid, todos anunciando la misma IP mediante Anycast. Cuando tu PC solicita esa IP, los routers BGP la dirigen automáticamente al nodo de Buenos Aires en vez de cruzar el océano.',
        },
        examTip:
          'Explicá la relación exacta en una frase: "La CDN replica los archivos por el mundo, Anycast les da la misma IP a todos esos servidores, y BGP enruta automáticamente a cada usuario al nodo más cercano".',
        resources: [{ kind: 'RFC', title: '[6] RFC 8499 — DNS Terminology / Anycast (2019) · Pág. 5' }],
        quiz: [
          {
            question: 'Cuando una CDN utiliza direccionamiento Anycast, ¿qué protocolo dirige automáticamente al usuario hacia el servidor más cercano?',
            options: ['FTP.', 'BGP.', 'S/MIME.', 'SSH UserAuth.'],
            correctIndex: 1,
            explanation:
              'Como todos los servidores de la CDN comparten la misma IP (Anycast), BGP selecciona automáticamente la ruta hacia el nodo más cercano.',
          },
        ],
      },
    },
  ],
  right: [
    {
      type: 'node',
      node: {
        id: 'r4-vpn-ipsec',
        title: '4.3 Túneles VPN IPsec (Políticas, IKEv2 y ESP)',
        shortLabel: 'VPN IPsec (IKEv2 + ESP)',
        ramaId: 'rama-4',
        ramaTitle: 'Capa de Red e Infraestructura (Capa 3)',
        unidadLabel: 'RFC 4301 / 7296',
        bloqueId: 'bloque-1',
        summary:
          'Cuando dos empresas necesitan enviar archivos de forma privada atravesando el Internet público, emplean túneles VPN IPsec que protegen el tráfico directamente en Capa 3.',
        keyPoints: [
          {
            term: 'Paso 1: Políticas de seguridad (RFC 4301)',
            detail:
              'Se definen las reglas que indican exactamente qué tráfico IP debe viajar protegido por el túnel.',
          },
          {
            term: 'Paso 2: IKEv2 (RFC 7296)',
            detail:
              'Internet Key Exchange v2 acuerda de forma automática las claves criptográficas de seguridad entre ambos extremos.',
          },
          {
            term: 'Paso 3: ESP (Encapsulating Security Payload)',
            detail:
              'Cifra el contenido de los paquetes IP para garantizar confidencialidad en el camino y que ningún tercero pueda leerlos.',
          },
        ],
        formulas: [
          {
            label: 'Secuencia operativa de VPN IPsec',
            expression: 'Reglas de tráfico (RFC 4301) → Acuerdo de claves (IKEv2, RFC 7296) → Cifrado de paquetes (ESP)',
            note: 'Opera de forma transparente en Capa 3 debajo de TCP/UDP y de las aplicaciones.',
          },
        ],
        examTip:
          'Memorizá el rol exacto de cada sigla: RFC 4301 define qué tráfico proteger, IKEv2 (RFC 7296) negocia las claves automáticamente y ESP cifra el contenido de los paquetes.',
        resources: [
          { kind: 'RFC', title: '[7] RFC 4301 — Security Architecture for IP (2005)' },
          { kind: 'RFC', title: '[8] RFC 7296 — IKEv2 (2014) · Sección 2.3 del TP (pág. 5)' },
        ],
        quiz: [
          {
            question: 'En un túnel VPN IPsec, ¿qué función cumple IKEv2 y qué función cumple ESP?',
            options: [
              'IKEv2 enruta entre AS y ESP abre puertos dinámicos.',
              'IKEv2 acuerda automáticamente las claves de seguridad entre extremos y ESP cifra el contenido de los paquetes.',
              'IKEv2 firma recibos MDN y ESP comprime cabeceras HTTP.',
              'Ambos operan únicamente en Capa 7.',
            ],
            correctIndex: 1,
            explanation:
              'En IPsec, primero se definen las reglas (RFC 4301), luego IKEv2 (RFC 7296) acuerda las claves y ESP cifra el payload de los paquetes.',
          },
        ],
      },
    },
    {
      type: 'node',
      node: {
        id: 'r4-direct-connect',
        title: '4.4 Enlaces Privados (AWS Direct Connect)',
        shortLabel: 'AWS Direct Connect',
        ramaId: 'rama-4',
        ramaTitle: 'Capa de Red e Infraestructura (Capa 3)',
        unidadLabel: 'Infraestructura Cloud',
        bloqueId: 'bloque-1',
        summary:
          'Las organizaciones que manejan información crítica y buscan máxima estabilidad pueden complementar o reemplazar las VPN sobre Internet con conexiones físicas privadas directas hacia la nube, como AWS Direct Connect.',
        keyPoints: [
          {
            term: 'Sin atravesar el Internet público',
            detail:
              'Establece una conexión física dedicada y directa desde la infraestructura de la empresa hacia la nube de AWS.',
          },
          {
            term: 'Estabilidad y previsibilidad',
            detail:
              'Evita congestiones, desvíos de rutas y exposición propias del Internet público, asegurando latencia y ancho de banda consistentes.',
          },
          {
            term: 'Integración con MFT',
            detail:
              'Combinado con VPC Endpoints y AWS Transfer Family, permite transferir archivos sensibles sin exponer el servicio a Internet.',
          },
        ],
        examTip:
          'Si el profesor pregunta la diferencia entre VPN IPsec y AWS Direct Connect: ambos dan privacidad hacia la nube, pero la VPN cifra tráfico sobre el Internet público, mientras Direct Connect usa una conexión física privada dedicada que no toca el Internet público.',
        resources: [
          { kind: 'Docs', title: '[13] AWS Transfer Family User Guide (2023)' },
          { kind: 'TP', title: 'Sección 2.3 y 3.5 (págs. 5 y 10)' },
        ],
        quiz: [
          {
            question: '¿Por qué una empresa con datos críticos complementa o reemplaza una VPN IPsec con AWS Direct Connect?',
            options: [
              'Porque Direct Connect usa FTP en texto plano.',
              'Para lograr máxima estabilidad y privacidad conectándose físicamente a la nube sin pasar por el Internet público.',
              'Porque Direct Connect reemplaza a S/MIME en documentos EDI.',
              'Porque la VPN IPsec no funciona con IPv4.',
            ],
            correctIndex: 1,
            explanation:
              'AWS Direct Connect ofrece enlaces físicos privados y directos hacia la nube sin atravesar el Internet público.',
          },
        ],
      },
    },
  ],
};
