import type { RamaSection } from '../types';

export const rama3: RamaSection = {
  id: 'rama-3',
  number: 3,
  title: 'Capa de Transporte: TCP, BBR y QUIC',
  unidadLabel: 'Sección 2.2 · Capa 4',
  bloqueId: 'bloque-1',
  centerNode: {
    id: 'r3-capa-transporte',
    title: '3. Transporte Optimizado: TCP, BBR y QUIC',
    shortLabel: '3. Transporte (TCP, BBR, QUIC)',
    ramaId: 'rama-3',
    ramaTitle: 'Capa de Transporte: TCP, BBR y QUIC',
    unidadLabel: 'Capa 4',
    bloqueId: 'bloque-1',
    summary:
      'En Capa 4 la transferencia moderna de archivos se apoya en dos pilares: TCP (RFC 9293) —potenciado con el algoritmo de control de congestión BBR— y QUIC sobre UDP (RFC 9000), diseñado para eliminar el bloqueo de cabeza de línea, resistir cambios de red e integrar TLS 1.3 de forma nativa.',
    keyPoints: [
      {
        term: 'TCP (RFC 9293)',
        detail:
          'Garantiza entrega completa y ordenada, aplica control de flujo por ventana deslizante y negocia MSS en los segmentos SYN. Sostiene a HTTP/2, Git, SFTP, AS2 y MFT.',
      },
      {
        term: 'BBR (Bottleneck Bandwidth and RTT)',
        detail:
          'Moderniza el control de congestión de TCP estimando capacidad real y RTT en vez de reaccionar tarde ante la pérdida de paquetes.',
      },
      {
        term: 'QUIC sobre UDP (RFC 9000)',
        detail:
          'Base de HTTP/3 (RFC 9114): streams independientes sin Head-of-Line Blocking, Connection ID independiente de IP/puerto y handshake TLS 1.3 nativo.',
      },
    ],
    comparison: {
      title: 'TCP + TLS 1.3 (HTTP/2) vs. QUIC sobre UDP (HTTP/3)',
      headers: ['Característica', 'TCP + TLS 1.3 (HTTP/2)', 'QUIC sobre UDP (HTTP/3)'],
      rows: [
        ['Protocolo base Capa 4', 'TCP (RFC 9293)', 'UDP + QUIC (RFC 9000)'],
        ['Puerto estándar HTTPS', 'TCP 443', 'UDP 443'],
        ['Head-of-Line Blocking (Capa 4)', 'Sí (un paquete perdido frena todos los streams)', 'No (streams independientes en Capa 4)'],
        ['Identidad de sesión', 'IP + puerto (se corta al cambiar de red)', 'Connection ID (sobrevive cambio Wi-Fi ↔ 4G/5G)'],
        ['Handshake TLS 1.3', 'Separado luego del 3-way handshake TCP', 'Integrado nativamente en el arranque QUIC'],
      ],
    },
    examTip:
      'Si el profesor pregunta "si UDP no es confiable, ¿cómo puede HTTP/3 transferir archivos íntegros sobre UDP?", respondé sin dudar: la confiabilidad, retransmisión, orden por stream y control de congestión los implementa QUIC encima de UDP.',
    resources: [
      { kind: 'TP', title: 'Sección 2.2 — Capa de transporte (pág. 4)' },
      { kind: 'RFC', title: '[3] RFC 9293 (TCP) · [4] RFC 9000 (QUIC) · [10] RFC 9114 (HTTP/3)' },
    ],
    quiz: [
      {
        question: '¿Qué combinación describe correctamente las tecnologías de Capa 4 analizadas en el informe?',
        options: [
          'TCP (ventana deslizante, MSS y BBR) y QUIC sobre UDP.',
          'BGP, Anycast y VPN IPsec.',
          'S/MIME, MDN y AWS KMS.',
          'HPACK, QPACK y zlib.',
        ],
        correctIndex: 0,
        explanation:
          'En Capa 4 el estudio analiza TCP (RFC 9293), el algoritmo de congestión BBR y QUIC sobre UDP (RFC 9000).',
      },
    ],
  },
  left: [
    {
      type: 'node',
      node: {
        id: 'r3-tcp-base',
        title: '3.1 TCP: Secuencia, Ventana Deslizante y MSS',
        shortLabel: 'TCP: Ventana y MSS',
        ramaId: 'rama-3',
        ramaTitle: 'Capa de Transporte: TCP, BBR y QUIC',
        unidadLabel: 'RFC 9293',
        bloqueId: 'bloque-1',
        summary:
          'TCP garantiza que cada byte de un archivo llegue completo y en orden, regulando el envío según la capacidad libre del receptor y el tamaño máximo de segmento negociado al inicio.',
        keyPoints: [
          {
            term: 'Numeración de secuencia y entrega ordenada',
            detail:
              'Numera cada secuencia de datos y confirma la recepción para detectar pérdidas, retransmitir y reconstruir el archivo en orden exacto.',
          },
          {
            term: 'Control de flujo por ventana deslizante',
            detail:
              'Mecanismo extremo a extremo mediante el cual el receptor informa cuánto espacio libre tiene en su buffer para evitar saturarse.',
          },
          {
            term: 'MSS (Maximum Segment Size)',
            detail:
              'Negociado durante el handshake inicial en los segmentos SYN. Si no se especifica otro valor, adopta por defecto 536 bytes en IPv4 o 1220 bytes en IPv6.',
          },
        ],
        formulas: [
          {
            label: 'MSS por defecto si no se negocia en SYN (RFC 9293)',
            expression: 'IPv4: 536 bytes   |   IPv6: 1220 bytes',
            note: 'Deriva de restar las cabeceras mínimas IP+TCP a la MTU mínima garantizada (576 - 40 = 536 en IPv4; 1280 - 60 = 1220 en IPv6).',
          },
        ],
        examTip:
          'No confundas nunca Control de Flujo con Control de Congestión: la ventana deslizante (control de flujo) protege al RECEPTOR de saturarse; BBR (control de congestión) protege a la RED intermedia.',
        resources: [{ kind: 'RFC', title: '[3] RFC 9293 — TCP · Sección 2.2 del TP (pág. 4)' }],
        quiz: [
          {
            question: '¿Qué valor de MSS adopta TCP por defecto si no se especifica otro durante el handshake SYN?',
            options: [
              '128 bytes en IPv4 o 256 bytes en IPv6.',
              '536 bytes en IPv4 o 1220 bytes en IPv6.',
              '1500 bytes en IPv4 y 1500 bytes en IPv6.',
              '443 bytes en ambos protocolos.',
            ],
            correctIndex: 1,
            explanation:
              'Según RFC 9293 (citado en el TP), el MSS por defecto es 536 bytes en IPv4 y 1220 bytes en IPv6.',
          },
          {
            question: '¿Cuál es el propósito del control de flujo por ventana deslizante en TCP?',
            options: [
              'Elegir la ruta BGP más corta.',
              'Que el receptor informe cuánto espacio libre tiene para evitar saturarse.',
              'Cifrar el certificado X.509.',
              'Permitir migrar de Wi-Fi a 4G sin cortar la conexión.',
            ],
            correctIndex: 1,
            explanation:
              'La ventana deslizante permite al receptor anunciar su espacio libre disponible y regular el ritmo del emisor.',
          },
        ],
      },
    },
    {
      type: 'node',
      node: {
        id: 'r3-tcp-bbr',
        title: '3.2 Control de Congestión: BBR vs. Clásicos',
        shortLabel: 'Algoritmo TCP BBR',
        ramaId: 'rama-3',
        ramaTitle: 'Capa de Transporte: TCP, BBR y QUIC',
        unidadLabel: 'Capa 4 · Congestión',
        bloqueId: 'bloque-1',
        summary:
          'BBR (Bottleneck Bandwidth and RTT) es un algoritmo moderno de control de congestión para TCP diseñado para lograr altísimo rendimiento en enlaces de gran ancho de banda y alta latencia sin saturar las colas de la red.',
        keyPoints: [
          {
            term: 'Limitación de métodos clásicos (basados en pérdida)',
            detail:
              'Los esquemas clásicos (como Reno o CUBIC) solo reducen la velocidad cuando detectan pérdida de paquetes, llenando primero los buffers de los routers y desplomando el rendimiento ante cualquier pérdida.',
          },
          {
            term: 'Enfoque basado en modelo de BBR',
            detail:
              'Estima continuamente dos magnitudes físicas del camino: la capacidad real del enlace (Bottleneck Bandwidth) y el tiempo mínimo de ida y vuelta (RTT).',
          },
          {
            term: 'Beneficio directo en transferencias',
            detail:
              'Maximiza la tasa de transferencia efectiva (throughput) manteniendo baja la latencia y evitando congestionar la red.',
          },
        ],
        comparison: {
          title: 'Control de congestión clásico vs. BBR',
          headers: ['Criterio', 'Algoritmos clásicos (loss-based)', 'BBR (model-based)'],
          rows: [
            ['Señal principal', 'Pérdida de paquetes', 'Capacidad real del cuello de botella + RTT'],
            ['Cuándo reaccionan', 'Tarde (cuando el router ya descartó paquetes)', 'Continuamente, ajustando el ritmo de envío'],
            ['Enlaces rápidos con alta latencia', 'Desperdician ancho de banda ante mínimas pérdidas', 'Maximizan throughput sin saturar buffers'],
          ],
        },
        examTip:
          'Mencioná qué significa la sigla BBR ("Bottleneck Bandwidth and RTT") y su diferencia clave: NO espera a perder paquetes para bajar la velocidad, sino que estima en tiempo real la capacidad del enlace y el RTT.',
        resources: [{ kind: 'TP', title: 'Sección 2.2 — Capa de transporte (pág. 4)' }],
        quiz: [
          {
            question: '¿Cómo decide BBR la tasa de envío en TCP a diferencia de los algoritmos clásicos de control de congestión?',
            options: [
              'Solo frena cuando el router descarta el 50% de los paquetes.',
              'Estima continuamente la capacidad real del enlace (Bottleneck Bandwidth) y el RTT para maximizar throughput sin saturar la red.',
              'Desactiva los números de secuencia y los ACKs.',
              'Envía todos los paquetes por UDP sin confirmación.',
            ],
            correctIndex: 1,
            explanation:
              'BBR modela continuamente el ancho de banda del cuello de botella y el RTT en lugar de reaccionar únicamente a pérdidas de paquetes.',
          },
        ],
      },
    },
  ],
  right: [
    {
      type: 'node',
      node: {
        id: 'r3-quic-hol',
        title: '3.3 QUIC sobre UDP y Fin del Head-of-Line Blocking',
        shortLabel: 'QUIC y Fin del HoL Blocking',
        ramaId: 'rama-3',
        ramaTitle: 'Capa de Transporte: TCP, BBR y QUIC',
        unidadLabel: 'RFC 9000',
        bloqueId: 'bloque-1',
        summary:
          'QUIC sobre UDP (RFC 9000) traslada la multiplexación de flujos independientes a la Capa 4, eliminando el bloqueo de cabeza de línea (Head-of-Line Blocking) que TCP imponía incluso sobre HTTP/2.',
        keyPoints: [
          {
            term: 'Múltiples streams independientes',
            detail:
              'Una misma conexión QUIC transporta varios flujos (streams) separados con ordenamiento independiente entre sí.',
          },
          {
            term: 'Eliminación del Head-of-Line (HoL) Blocking',
            detail:
              'En TCP, si se pierde un paquete del Stream A, los paquetes ya recibidos del Stream B quedan retenidos esperando la retransmisión. En QUIC, la pérdida en un flujo NO detiene a los demás.',
          },
          {
            term: 'Base de HTTP/3 (RFC 9114)',
            detail:
              'Toda la arquitectura de HTTP/3 se apoya sobre QUIC corriendo sobre UDP en el puerto 443.',
          },
        ],
        example: {
          title: 'HTTP/2 sobre TCP vs. HTTP/3 sobre QUIC ante 1 paquete perdido',
          isCode: true,
          content: `Escenario: descargás imagen.png (Stream 1) y informe.pdf (Stream 2) en paralelo.
Se pierde 1 paquete de imagen.png:

- HTTP/2 sobre TCP: TCP congela la entrega de informe.pdf aunque sus paquetes
  ya llegaron bien -> Head-of-Line Blocking.
- HTTP/3 sobre QUIC: solo espera la retransmisión de imagen.png; informe.pdf
  sigue entregando datos sin pausarse.`,
        },
        examTip:
          '¡Pregunta trampa favorita de examen! "Si HTTP/2 ya tiene streams multiplexados, ¿por qué sigue teniendo HoL Blocking?" Respuesta: porque HTTP/2 multiplexa en Capa 7, pero abajo TCP sigue siendo un único flujo ordenado en Capa 4. QUIC lo resuelve bajando los streams independientes a Capa 4.',
        resources: [
          { kind: 'RFC', title: '[4] RFC 9000 — QUIC · [10] RFC 9114 — HTTP/3' },
          { kind: 'TP', title: 'Sección 2.2 y 3.1 (págs. 4 y 6)' },
        ],
        quiz: [
          {
            question: '¿Cómo elimina QUIC el bloqueo de cabeza de línea (Head-of-Line Blocking) propio de TCP?',
            options: [
              'Eliminando el cifrado TLS 1.3.',
              'Manejando múltiples streams independientes dentro de una misma conexión, donde la pérdida de un paquete en un flujo no detiene a los demás.',
              'Forzando el uso de puertos dinámicos como FTP.',
              'Reduciendo el MSS a 536 bytes.',
            ],
            correctIndex: 1,
            explanation:
              'En QUIC cada stream es independiente a nivel de transporte, por lo que una pérdida afecta solo a ese stream y no bloquea a los restantes.',
          },
        ],
      },
    },
    {
      type: 'node',
      node: {
        id: 'r3-quic-cid',
        title: '3.4 Connection ID y TLS 1.3 Nativo en QUIC',
        shortLabel: 'Connection ID y TLS Integrado',
        ramaId: 'rama-3',
        ramaTitle: 'Capa de Transporte: TCP, BBR y QUIC',
        unidadLabel: 'RFC 9000',
        bloqueId: 'bloque-1',
        summary:
          'QUIC desvincula la identidad de la conexión de la IP y el puerto mediante un Connection ID, e integra de forma nativa el handshake de TLS 1.3 dentro de su propio arranque.',
        keyPoints: [
          {
            term: 'Connection ID (migración de red)',
            detail:
              'Al identificar la sesión por un Connection ID independiente de IP y puerto, el usuario puede cambiar de Wi-Fi a datos móviles sin cortar la transferencia.',
          },
          {
            term: 'TLS 1.3 integrado nativamente',
            detail:
              'Combina el establecimiento del transporte y la negociación criptográfica TLS 1.3 en un solo arranque, ahorrando RTTs y garantizando cifrado obligatorio.',
          },
        ],
        formulas: [
          {
            label: 'Identificación de sesión en Capa 4',
            expression: 'TCP = (IP origen, puerto origen, IP destino, puerto destino)   vs.   QUIC = Connection ID',
            note: 'Si cambia la IP del celular al salir del Wi-Fi, TCP se corta; QUIC migra la sesión de forma transparente.',
          },
        ],
        examTip:
          'Usá el ejemplo concreto del informe: "Si estás descargando un archivo en el celular y pasás de Wi-Fi a datos móviles, TCP corta la transferencia porque cambió tu IP; QUIC la mantiene viva gracias al Connection ID".',
        resources: [{ kind: 'RFC', title: '[4] RFC 9000 — QUIC · Sección 2.2 del TP (pág. 4)' }],
        quiz: [
          {
            question: '¿Qué mecanismo permite a QUIC cambiar de Wi-Fi a datos móviles sin interrumpir una transferencia en curso?',
            options: [
              'El MSS de 1220 bytes.',
              'El Connection ID independiente de la dirección IP y el puerto.',
              'El comando PASV.',
              'El protocolo IKEv2.',
            ],
            correctIndex: 1,
            explanation:
              'QUIC identifica cada sesión mediante un Connection ID desacoplado de la IP y el puerto, permitiendo migración de red sin cortes.',
          },
        ],
      },
    },
  ],
};
