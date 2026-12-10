import type { RamaSection } from '../types';

export const rama8: RamaSection = {
  id: 'rama-8',
  number: 8,
  title: 'Comparación, Síntesis y Defensa Final',
  unidadLabel: 'Secciones 4, 5 y 6 · Cierre',
  bloqueId: 'bloque-3',
  centerNode: {
    id: 'r8-sintesis-final',
    title: '8. Síntesis Comparativa y Conclusión Final',
    shortLabel: '8. Síntesis y Defensa Final',
    ramaId: 'rama-8',
    ramaTitle: 'Comparación, Síntesis y Defensa Final',
    unidadLabel: 'Secciones 4 y 5',
    bloqueId: 'bloque-3',
    summary:
      'El cierre de todo el informe demuestra que el intercambio moderno de archivos funciona gracias a una arquitectura modular coordinada de Capas 7 a 3 del modelo OSI, y explica por qué hoy conviven cinco tecnologías especializadas en vez de un único reemplazo de FTP.',
    keyPoints: [
      {
        term: 'Pila coordinada Capas 3 a 6',
        detail:
          'Capa 3 (BGP, Anycast, IPsec, Direct Connect) + Capa 4 (TCP con BBR y QUIC sobre UDP) + Capas 6-5 (TLS 1.3 y SSH) superan las dos fallas estructurales de FTP.',
      },
      {
        term: 'Especialización en Capa 7',
        detail:
          'HTTPS (velocidad y distribución web), Git (código y deltas), SFTP (administración remota), AS2 (validez legal y no repudio) y MFT (gobernanza y nube).',
      },
      {
        term: 'Respuesta final a la pregunta de investigación',
        detail:
          'Todas estas tecnologías conviven hoy en lugar de reemplazarse entre sí porque resuelven exigencias operativas, legales y de rendimiento completamente distintas.',
      },
    ],
    examTip:
      'Si el tribunal te pide cerrar en 30 segundos: recorré la pila de abajo hacia arriba (Capa 3 rutea/aísla → Capa 4 optimiza con BBR/QUIC → Capas 6-5 cifran con TLS 1.3/SSH → Capa 7 especializa en 5 protocolos) y rematá diciendo que no existe un reemplazo universal de FTP.',
    resources: [
      { kind: 'TP', title: 'Sección 4 y 5 — Comparación, Síntesis y Conclusión (págs. 11-12)' },
    ],
    quiz: [
      {
        question: '¿Por qué concluye el estudio que no existe un sustituto único universal para FTP?',
        options: [
          'Porque ningún protocolo moderno funciona sobre IPv4.',
          'Porque las necesidades actuales son muy distintas (velocidad masiva, deltas de código, gestión remota, no repudio legal y gobernanza en la nube) y cada protocolo de Capa 7 se especializó en una.',
          'Porque los firewalls bloquearon todos los puertos excepto el 21.',
          'Porque TLS 1.3 solo funciona en redes locales.',
        ],
        correctIndex: 1,
        explanation:
          'La diversidad de demandas operativas (velocidad, trazabilidad, administración, respaldo legal y gobernanza cloud) explica por qué las cinco tecnologías conviven hoy.',
      },
    ],
  },
  left: [
    {
      type: 'node',
      node: {
        id: 'r8-matriz-completa',
        title: '8.1 Matriz Completa: Seguridad, Puertos y Entrega',
        shortLabel: 'Matriz Comparativa (Sección 4)',
        ramaId: 'rama-8',
        ramaTitle: 'Comparación, Síntesis y Defensa Final',
        unidadLabel: 'Sección 4',
        bloqueId: 'bloque-3',
        summary:
          'El cuadro maestro de la Sección 4 resume en una sola vista las cinco tecnologías de Capa 7: cómo cifran, qué puertos y transporte usan, cómo confirman la entrega y cuál es su caso de uso principal.',
        keyPoints: [
          {
            term: 'Puertos para saber de memoria',
            detail:
              'HTTPS: TCP/UDP 443 · Git: TCP 443 / 22 · SFTP: TCP 22 · AS2: TCP 80 / 443 · MFT: TCP 22 / 443 / 21 y 990.',
          },
          {
            term: 'Cifrado en tránsito vs. mensaje vs. reposo',
            detail:
              'TLS 1.3 y SSH cifran el canal en tránsito; AS2 suma S/MIME a nivel de mensaje; MFT suma AWS KMS para cifrado en reposo en S3/EFS.',
          },
          {
            term: 'Confirmación técnica vs. prueba legal',
            detail:
              'Un ACK de TCP o 200 OK de HTTP confirma transmisión técnica; solo el MDN firmado digitalmente de AS2 otorga no repudio legal.',
          },
        ],
        comparison: {
          title: 'Tabla comparativa oficial del informe (Sección 4, pág. 11)',
          headers: ['Protocolo (Capa 7)', 'Seguridad / Cifrado', 'Transporte y Puertos', 'Confirmación de entrega', 'Caso de uso principal'],
          rows: [
            ['HTTPS', 'TLS 1.3', 'TCP 443 (H2) / UDP 443 (H3)', 'ACKs de transporte y respuestas HTTP', 'Distribución web masiva y APIs'],
            ['Git', 'TLS 1.3 o SSH', 'TCP 443 / TCP 22', 'Negociación de refs y packfiles', 'Control de versiones y código fuente'],
            ['SFTP', 'SSH (clave pública o contraseña)', 'TCP 22', 'Confirmación por operación del subsistema SFTP', 'Administración remota de servidores'],
            ['AS2', 'S/MIME y TLS 1.3', 'TCP 80 / TCP 443', 'Recibo MDN firmado digitalmente (no repudio)', 'Transacciones B2B y documentos EDI'],
            ['MFT (AWS)', 'TLS 1.3 / SSH / AWS KMS', 'TCP 22 / 443 / 21 y 990', 'Workflows, auditoría CloudWatch y S3', 'Gobernanza empresarial en la nube'],
          ],
        },
        examTip:
          'Practicá dibujar esta tabla en una hoja en blanco antes de rendir: si la dominás de memoria, podés responder casi cualquier pregunta cruzada del examen.',
        resources: [{ kind: 'TP', title: 'Sección 4 — Comparación y Síntesis (pág. 11)' }],
        quiz: [
          {
            question: '¿Qué tecnología de la tabla combina cifrado en tránsito (TLS 1.3/SSH) con cifrado en reposo mediante AWS KMS?',
            options: ['HTTPS.', 'Git.', 'MFT (AWS Transfer Family).', 'SFTP clásico.'],
            correctIndex: 2,
            explanation:
              'En el caso AWS Transfer Family (MFT), TLS 1.3/SSH protegen el tránsito y AWS KMS cifra los archivos en reposo en S3/EFS.',
          },
          {
            question: '¿Qué confirmación de entrega distingue específicamente a AS2 del resto de las tecnologías?',
            options: [
              'ACK de TCP únicamente.',
              'Negociación de refs y packfiles.',
              'Recibo MDN firmado digitalmente (no repudio).',
              'Tramas SETTINGS y GOAWAY.',
            ],
            correctIndex: 2,
            explanation:
              'AS2 exige el recibo MDN firmado digitalmente como prueba irrefutable de recepción (no repudio).',
          },
        ],
      },
    },
    {
      type: 'node',
      node: {
        id: 'r8-guia-eleccion',
        title: '8.2 Guía de Decisión por Escenario de Examen',
        shortLabel: 'Qué Elegir en Cada Escenario',
        ramaId: 'rama-8',
        ramaTitle: 'Comparación, Síntesis y Defensa Final',
        unidadLabel: 'Aplicación Práctica',
        bloqueId: 'bloque-3',
        summary:
          'Los exámenes de redes suelen plantear un caso práctico real y pedirte elegir la tecnología adecuada y justificar en qué capas actúa. Acá tenés la regla rápida de decisión.',
        keyPoints: [
          {
            term: 'Descarga pública masiva / APIs / usuarios móviles',
            detail:
              'Elegí HTTPS (HTTP/2 y HTTP/3 sobre QUIC) + CDN con Anycast/BGP. Justificación: puerto 443 universal, sin HoL blocking, migración Wi-Fi/4G con Connection ID.',
          },
          {
            term: 'Equipo de software compartiendo código e historial',
            detail:
              'Elegí Git (Smart Protocol sobre HTTPS o SSH). Justificación: ramas, historial con SHA-1/SHA-256 y transferencia exclusiva de deltas comprimidas en packfiles.',
          },
          {
            term: 'Scripts nocturnos o sysadmin en Linux/UNIX',
            detail:
              'Elegí SFTP (Subsistema SSH). Justificación: puerto único TCP 22, clave Ed25519/RSA, reemplazo nativo de FTP sin DPI ni pinholes.',
          },
          {
            term: 'Facturas/órdenes EDI con auditoría legal B2B',
            detail:
              'Elegí AS2. Justificación: sobre S/MIME (firma privada + cifrado X.509) sobre HTTP/S POST y recibo MDN firmado (no repudio).',
          },
          {
            term: 'Empresa migrando socios SFTP/AS2 a la nube',
            detail:
              'Elegí MFT (AWS Transfer Family). Justificación: no cambia el software de los socios, suma IAM/Lambda, antivirus, S3/EFS, KMS, CloudWatch y VPC/Direct Connect.',
          },
        ],
        examTip:
          'Al responder un caso práctico en el examen, siempre justificá en DOS niveles: (1) por qué elegís ese protocolo de Capa 7 y (2) qué tecnología de Capas 6 a 3 lo respalda.',
        resources: [{ kind: 'TP', title: 'Sección 3 y 4 — Casos de uso y síntesis (págs. 6-12)' }],
        quiz: [
          {
            question: 'Una cadena minorista debe intercambiar órdenes de compra y facturas EDI con proveedores exigiendo prueba legal irrefutable de envío y recepción. ¿Qué tecnología corresponde?',
            options: ['Git sobre SSH.', 'AS2 (S/MIME + MDN sobre HTTP/HTTPS).', 'HTTPS simple con HTTP/2.', 'TFTP.'],
            correctIndex: 1,
            explanation:
              'AS2 está diseñado específicamente para EDI B2B con validez legal y no repudio bidireccional mediante S/MIME y MDN.',
          },
          {
            question: 'Un equipo de desarrollo necesita sincronizar cambios diarios de código fuente entre repositorios enviando solo diferencias comprimidas. ¿Qué tecnología corresponde?',
            options: ['AS2.', 'Git (Smart Protocol).', 'SFTP.', 'FTP pasivo.'],
            correctIndex: 1,
            explanation:
              'Git negocia refs y transfiere únicamente deltas comprimidas con zlib dentro de un packfile.',
          },
        ],
      },
    },
  ],
  right: [
    {
      type: 'node',
      node: {
        id: 'r8-tesis-conclusion',
        title: '8.3 Tesis Final: Especialización y Arquitectura Modular',
        shortLabel: 'Tesis Final (Sección 5)',
        ramaId: 'rama-8',
        ramaTitle: 'Comparación, Síntesis y Defensa Final',
        unidadLabel: 'Sección 5 · Conclusión',
        bloqueId: 'bloque-3',
        summary:
          'La conclusión formal del informe integra todas las capas estudiadas para responder con precisión a la pregunta de investigación planteada en la Sección 1.3.',
        keyPoints: [
          {
            term: 'Obsolescencia superada en Capas 6-5',
            detail:
              'TLS 1.3 y SSH superan el texto plano y los puertos dinámicos, garantizando confidencialidad, autenticidad y privacidad frente a dispositivos intermediarios.',
          },
          {
            term: 'Fortalecimiento en Capa 4',
            detail:
              'TCP optimizado con el algoritmo BBR y la eliminación del Head-of-Line Blocking mediante QUIC sobre UDP.',
          },
          {
            term: 'Sustento en Capa 3',
            detail:
              'Enrutamiento BGP, direccionamiento Anycast, túneles VPN IPsec y enlaces físicos privados como AWS Direct Connect.',
          },
          {
            term: 'Convivencia especializada en Capa 7',
            detail:
              'No hay un único sustituto universal de FTP: cada protocolo de Capa 7 responde a velocidad, trazabilidad, administración, respaldo legal o gobernanza en la nube.',
          },
        ],
        example: {
          title: 'Discurso de cierre de 20 segundos para el examen oral',
          content:
            '"En conclusión, el intercambio moderno de archivos no reemplazó a FTP por un único protocolo, sino por una arquitectura modular de Capas 3 a 7: BGP, Anycast, IPsec y Direct Connect en red; TCP con BBR y QUIC en transporte; TLS 1.3 y SSH en seguridad; y cinco especialistas en Capa 7 —HTTPS, Git, SFTP, AS2 y MFT— que conviven porque cada uno resuelve una demanda distinta."',
        },
        examTip:
          'Practicá decir ese párrafo final con tus propias palabras: resume absolutamente todo el informe en una sola respiración y deja una impresión impecable.',
        resources: [{ kind: 'TP', title: 'Sección 5 — Conclusión (pág. 12)' }],
        quiz: [
          {
            question: 'Según la conclusión del informe, ¿qué papel cumple la modularidad del modelo OSI (Capas 7 a 3) en el intercambio de archivos moderno?',
            options: [
              'Obliga a usar un único protocolo para todos los casos.',
              'Permite coordinar infraestructura (L3), transporte optimizado (L4) y cifrado/sesión (L5-6) para sostener cinco protocolos especializados en Capa 7.',
              'Elimina la necesidad de direcciones IP.',
              'Reemplaza la Capa 4 por enlaces físicos Direct Connect.',
            ],
            correctIndex: 1,
            explanation:
              'La arquitectura modular coordina Capas 3 a 6 como base segura y veloz para cinco tecnologías especializadas en Capa 7.',
          },
        ],
      },
    },
    {
      type: 'node',
      node: {
        id: 'r8-mapa-rfcs',
        title: '8.4 Mapa de RFCs y Bibliografía Oficial [1]–[13]',
        shortLabel: 'Mapa de RFCs [1]–[13]',
        ramaId: 'rama-8',
        ramaTitle: 'Comparación, Síntesis y Defensa Final',
        unidadLabel: 'Sección 6 · Referencias',
        bloqueId: 'bloque-3',
        summary:
          'Conocer los principales RFCs que citaste en tu informe te da un respaldo académico enorme si el profesor pregunta en qué estándar se apoya cada afirmación.',
        keyPoints: [
          {
            term: 'Seguridad (Capas 6-5)',
            detail:
              '[1] RFC 8446 — TLS 1.3 (2018) · [2] RFC 4251 — SSH Protocol Architecture (2006).',
          },
          {
            term: 'Transporte (Capa 4)',
            detail:
              '[3] RFC 9293 — TCP (2022) · [4] RFC 9000 — QUIC (2021).',
          },
          {
            term: 'Red e Infraestructura (Capa 3)',
            detail:
              '[5] RFC 7938 — BGP en Large-Scale Data Centers (2016) · [6] RFC 8499 — DNS/Anycast (2019) · [7] RFC 4301 — IPsec Architecture (2005) · [8] RFC 7296 — IKEv2 (2014).',
          },
          {
            term: 'Aplicación (Capa 7)',
            detail:
              '[9] RFC 9113 — HTTP/2 (2022) · [10] RFC 9114 — HTTP/3 (2022) · [11] Pro Git 2da ed. (2014) · [12] RFC 4130 — AS2 (2005) · [13] AWS Transfer Family User Guide (2023).',
          },
        ],
        comparison: {
          title: 'Referencia rápida de RFCs clave para el examen',
          headers: ['Estándar', 'RFC / Fuente', 'Tema central'],
          rows: [
            ['TLS 1.3', 'RFC 8446 [1]', '1-RTT, 0-RTT, ECDHE, X.509 cifrado'],
            ['SSH', 'RFC 4251 [2]', '3 capas internas y canales multiplexados'],
            ['TCP', 'RFC 9293 [3]', 'Ventana deslizante, secuencia y MSS'],
            ['QUIC', 'RFC 9000 [4]', 'Streams sobre UDP, sin HoL, Connection ID'],
            ['BGP en DC', 'RFC 7938 [5]', 'BGP modular en grandes centros de datos'],
            ['Anycast', 'RFC 8499 [6]', 'Misma IP compartida en nodos CDN'],
            ['IPsec / IKEv2', 'RFC 4301 [7] / 7296 [8]', 'Políticas de tráfico, acuerdo de claves y ESP'],
            ['HTTP/2 y HTTP/3', 'RFC 9113 [9] / 9114 [10]', 'Frames binarios, HPACK/QPACK, SETTINGS/GOAWAY'],
            ['AS2', 'RFC 4130 [12]', 'EDI, S/MIME y recibos MDN sobre HTTP/S'],
          ],
        },
        examTip:
          'No hace falta memorizar los 13 números de RFC, pero acordarte de los 5 más citados —TLS 1.3 (8446), SSH (4251), TCP (9293), QUIC (9000) y AS2 (4130)— impresiona muchísimo en un final universitario.',
        resources: [{ kind: 'TP', title: 'Sección 6 — Referencias Bibliográficas [1]–[13] (págs. 12-13)' }],
        quiz: [
          {
            question: '¿Cuál es el emparejamiento correcto entre protocolo y RFC citado en el informe?',
            options: [
              'TLS 1.3 → RFC 4130 · AS2 → RFC 8446.',
              'TLS 1.3 → RFC 8446 · SSH → RFC 4251 · QUIC → RFC 9000 · AS2 → RFC 4130.',
              'QUIC → RFC 7938 · BGP → RFC 9000.',
              'HTTP/3 → RFC 4251 · TCP → RFC 7296.',
            ],
            correctIndex: 1,
            explanation:
              'Según la bibliografía del TP: TLS 1.3 es RFC 8446, SSH es RFC 4251, QUIC es RFC 9000 y AS2 es RFC 4130.',
          },
        ],
      },
    },
  ],
};
