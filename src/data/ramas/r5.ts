import type { RamaSection } from '../types';

export const rama5: RamaSection = {
  id: 'rama-5',
  number: 5,
  title: 'HTTPS (HTTP/2 y HTTP/3) y Git Smart Protocol',
  unidadLabel: 'Sección 3.1 y 3.2 · Capa 7',
  bloqueId: 'bloque-2',
  centerNode: {
    id: 'r5-https-git',
    title: '5. Distribución Web (HTTPS) y Código (Git)',
    shortLabel: '5. HTTPS (H2/H3) y Git',
    ramaId: 'rama-5',
    ramaTitle: 'HTTPS (HTTP/2 y HTTP/3) y Git Smart Protocol',
    unidadLabel: 'Capa 7 · Web y Código',
    bloqueId: 'bloque-2',
    summary:
      'Las dos primeras tecnologías de Capa 7 del estudio cubren los dos escenarios de transferencia masiva más cotidianos de Internet: HTTPS (HTTP/2 y HTTP/3) para distribución web/CDNs/APIs a máxima velocidad, y Git (Smart Protocol sobre HTTPS o SSH) para sincronizar repositorios de código enviando solo deltas comprimidos.',
    keyPoints: [
      {
        term: 'HTTPS (HTTP/2 y HTTP/3)',
        detail:
          'Bloques binarios (frames), multiplexación de streams, compresión de cabeceras (HPACK/QPACK), TLS 1.3 y puerto estándar 443 (TCP o UDP).',
      },
      {
        term: 'Git (Smart Protocol)',
        detail:
          'Control de versiones distribuido que negocia ramas (refs), calcula diferencias incrementales (deltas), las comprime con zlib en un packfile y dispara hooks en el servidor.',
      },
      {
        term: 'Compatibilidad total con firewalls/NAT',
        detail:
          'Ambas concentran toda la sesión en un único puerto saliente estándar (443 o 22), sin abrir puertos dinámicos secundarios.',
      },
    ],
    comparison: {
      title: 'HTTPS vs. Git en Capa 7',
      headers: ['Aspecto', 'HTTPS (HTTP/2 y HTTP/3)', 'Git (Smart Protocol)'],
      rows: [
        ['Qué resuelve', 'Distribución web masiva, CDNs y APIs', 'Control de versiones y cambios incrementales (deltas)'],
        ['Capa 7', 'Frames binarios, HPACK/QPACK, streams', 'git-receive-pack / git-upload-pack, blobs/trees/commits'],
        ['Seguridad (Capas 6-5)', 'TLS 1.3 (integrado en QUIC para H3)', 'TLS 1.3 (Tokens/OAuth) o SSH (RSA/Ed25519)'],
        ['Transporte y puertos', 'TCP 443 (H2) / UDP 443 (H3)', 'TCP 443 (HTTPS) / TCP 22 (SSH)'],
      ],
    },
    examTip:
      'Contrastá la eficiencia de ambos: HTTPS optimiza entregar archivos completos a millones de usuarios mediante streams y CDNs; Git optimiza sincronizar proyectos de código evitando reenviar todo gracias a los deltas comprimidos en packfiles.',
    resources: [
      { kind: 'TP', title: 'Sección 3.1 y 3.2 — HTTPS y Git (págs. 5-7)' },
      { kind: 'RFC', title: '[9] RFC 9113 (HTTP/2) · [10] RFC 9114 (HTTP/3)' },
      { kind: 'Libro', title: '[11] Pro Git, 2da ed. — Chacon & Straub (2014)' },
    ],
    quiz: [
      {
        question: '¿Qué característica comparten HTTPS y Git frente a firewalls corporativos y routers NAT?',
        options: [
          'Ambos abren puertos dinámicos mediante PASV.',
          'Ambos concentran toda la comunicación en una única conexión saliente hacia puertos estándar (443 o 22).',
          'Ambos exigen DPI en texto plano.',
          'Ambos requieren recibos MDN firmados.',
        ],
        correctIndex: 1,
        explanation:
          'Tanto HTTPS (TCP/UDP 443) como Git (TCP 443 o TCP 22) operan en un único puerto estándar saliente, atravesando NAT y firewalls sin fricción.',
      },
    ],
  },
  left: [
    {
      type: 'group',
      id: 'r5-https-group',
      title: '5.1 HTTPS (HTTP/2 y HTTP/3)',
      layout: 'stack',
      children: [
        {
          id: 'r5-https-pila',
          title: 'Pila OSI, Frames Binarios y Compresión HPACK/QPACK',
          shortLabel: 'HTTPS: Pila OSI y HPACK/QPACK',
          ramaId: 'rama-5',
          ramaTitle: 'HTTPS (HTTP/2 y HTTP/3) y Git Smart Protocol',
          unidadLabel: 'Sección 3.1',
          bloqueId: 'bloque-2',
          summary:
            'HTTP/2 (RFC 9113) y HTTP/3 (RFC 9114) reemplazan el formato de texto secuencial antiguo por bloques binarios (frames), flujos simultáneos multiplexados (streams) y compresión de cabeceras.',
          keyPoints: [
            {
              term: 'Capa 7 (Aplicación)',
              detail:
                'Semántica HTTP, bloques binarios (frames), streams multiplexados y compresión de cabeceras HPACK (en HTTP/2) o QPACK (en HTTP/3).',
            },
            {
              term: 'Capas 6-5 (Presentación/Sesión)',
              detail:
                'TLS 1.3 para cifrado de canal, autenticación del servidor por certificado X.509 e integridad (integrado nativamente en QUIC para HTTP/3).',
            },
            {
              term: 'Capas 4 y 3',
              detail:
                'Capa 4: TCP para HTTP/2 o UDP/QUIC para HTTP/3. Capa 3: IP (IPv4/IPv6) con direccionamiento global y enrutamiento interredes.',
            },
          ],
          comparison: {
            title: 'Tabla de pila de red de HTTPS (Sección 3.1.b)',
            headers: ['Capa OSI', 'Protocolo', 'Función'],
            rows: [
              ['Capa 7', 'HTTP/2 / HTTP/3', 'Semántica HTTP, frames binarios, HPACK/QPACK y streams'],
              ['Capas 6-5', 'TLS 1.3 (en QUIC para H3)', 'Cifrado de canal, certificado X.509 e integridad'],
              ['Capa 4', 'TCP (H2) / UDP (H3-QUIC)', 'Control de flujo y transmisión multiplexada'],
              ['Capa 3', 'IP (IPv4/IPv6)', 'Direccionamiento global y enrutamiento interredes'],
            ],
          },
          examTip:
            'No confundas las siglas de compresión de cabeceras: HPACK es de HTTP/2 y QPACK es de HTTP/3 (adaptado a QUIC).',
          resources: [
            { kind: 'RFC', title: '[9] RFC 9113 (HTTP/2) · [10] RFC 9114 (HTTP/3)' },
            { kind: 'TP', title: 'Sección 3.1 — HTTPS (págs. 5-6)' },
          ],
          quiz: [
            {
              question: '¿Qué algoritmos de compresión de cabeceras usan HTTP/2 y HTTP/3 respectivamente?',
              options: [
                'zlib en HTTP/2 y ESP en HTTP/3.',
                'HPACK en HTTP/2 y QPACK en HTTP/3.',
                'S/MIME en HTTP/2 y MDN en HTTP/3.',
                'ECDHE en HTTP/2 y BBR en HTTP/3.',
              ],
              correctIndex: 1,
              explanation:
                'HTTP/2 comprime cabeceras con HPACK y HTTP/3 lo hace con QPACK.',
            },
          ],
        },
        {
          id: 'r5-https-flujo',
          title: 'Conexión Paso a Paso: SETTINGS, DATA, RST_STREAM y GOAWAY',
          shortLabel: 'HTTPS: Conexión paso a paso',
          ramaId: 'rama-5',
          ramaTitle: 'HTTPS (HTTP/2 y HTTP/3) y Git Smart Protocol',
          unidadLabel: 'Sección 3.1.c',
          bloqueId: 'bloque-2',
          summary:
            'Desde la resolución DNS hasta el cierre ordenado, HTTPS establece el canal seguro, acuerda parámetros mediante SETTINGS, transfiere bloques binarios DATA en streams independientes y cierra limpiamente con RST_STREAM o GOAWAY.',
          keyPoints: [
            {
              term: '1. DNS + Transporte + Seguridad',
              detail:
                'Resolución DNS → en HTTP/2: handshake TCP 3 vías + handshake TLS 1.3 (1-RTT); en HTTP/3: arranque QUIC sobre UDP con TLS 1.3 integrado.',
            },
            {
              term: '2. Negociación SETTINGS',
              detail:
                'Una vez creado el canal seguro, ambos extremos intercambian un bloque inicial SETTINGS para acordar parámetros operativos.',
            },
            {
              term: '3. Streams + Cabeceras + DATA',
              detail:
                'El cliente abre streams independientes con cabeceras comprimidas (HPACK/QPACK) y el archivo se transfiere en bloques binarios DATA con control de flujo dinámico.',
            },
            {
              term: '4. Cierre ordenado',
              detail:
                'Si ocurre un error o la sesión termina, los extremos cierran un flujo puntual con RST_STREAM o la conexión completa con GOAWAY.',
            },
          ],
          example: {
            title: 'Secuencia resumida de una descarga HTTPS',
            isCode: true,
            content: `1. DNS -> resuelve IP del servidor/CDN
2. H2: TCP 3-way + TLS 1.3 (1-RTT)  |  H3: QUIC sobre UDP (TLS 1.3 integrado)
3. Intercambio de trama SETTINGS (parámetros operativos)
4. Streams independientes: cabeceras (HPACK/QPACK) + bloques binarios DATA
5. Cierre ordenado: RST_STREAM (un flujo) o GOAWAY (toda la conexión)`,
          },
          examTip:
            'Nombrar las 4 tramas exactas del informe (`SETTINGS`, `DATA`, `RST_STREAM` y `GOAWAY`) te diferencia muchísimo en el examen oral.',
          resources: [
            { kind: 'RFC', title: '[9] RFC 9113 (HTTP/2) · [10] RFC 9114 (HTTP/3)' },
            { kind: 'TP', title: 'Sección 3.1.c — Conexión paso a paso (pág. 6)' },
          ],
          quiz: [
            {
              question: 'En HTTP/2 y HTTP/3, ¿para qué sirven las tramas SETTINGS, RST_STREAM y GOAWAY?',
              options: [
                'Negociar puertos dinámicos como FTP.',
                'SETTINGS acuerda parámetros iniciales; RST_STREAM y GOAWAY cierran de forma ordenada un flujo o la conexión.',
                'Firmar documentos EDI y devolver recibos MDN.',
                'Calcular deltas y comprimir packfiles.',
              ],
              correctIndex: 1,
              explanation:
                'SETTINGS acuerda parámetros al arrancar; DATA lleva el archivo en bloques binarios; RST_STREAM/GOAWAY cierran flujos o la conexión.',
            },
          ],
        },
        {
          id: 'r5-https-puertos',
          title: 'Puertos 443, Firewall/NAT y Casos de Uso',
          shortLabel: 'HTTPS: Puertos 443 y Usos',
          ramaId: 'rama-5',
          ramaTitle: 'HTTPS (HTTP/2 y HTTP/3) y Git Smart Protocol',
          unidadLabel: 'Sección 3.1.d-e',
          bloqueId: 'bloque-2',
          summary:
            'HTTPS tiene el mejor comportamiento posible frente a firewalls y NAT al usar un único puerto estándar saliente (443), lo que lo hace el estándar universal para web pública, CDNs y APIs.',
          keyPoints: [
            {
              term: 'Puertos estándar',
              detail:
                'TCP 443 para HTTP/2 y UDP 443 para HTTP/3. Elimina los puertos dinámicos secundarios que rompían al FTP tradicional.',
            },
            {
              term: 'Confirmación de entrega',
              detail:
                'Confirmaciones de transporte (ACK) y códigos de respuesta HTTP.',
            },
            {
              term: 'Cuándo conviene usarla',
              detail:
                'Descargas web por usuarios finales, consumo de APIs RESTful, distribución pública mediante CDNs y aplicaciones que requieren compatibilidad universal sin reglas especiales en routers o firewalls.',
            },
          ],
          examTip:
            'Si en el examen proponen "distribuir un instalador a millones de usuarios detrás de firewalls corporativos sin pedirles configuraciones especiales", la respuesta inmediata es HTTPS (HTTP/2 y HTTP/3 + CDN/Anycast).',
          resources: [{ kind: 'TP', title: 'Sección 3.1.d-e y Sección 4 (págs. 6 y 11)' }],
          quiz: [
            {
              question: '¿Qué puertos necesita HTTPS para operar en HTTP/2 y HTTP/3 respectivamente?',
              options: [
                'TCP 21 y TCP 22.',
                'TCP 443 (HTTP/2) y UDP 443 (HTTP/3).',
                'TCP 80 y TCP 990.',
                'UDP 53 y TCP 8080.',
              ],
              correctIndex: 1,
              explanation:
                'HTTPS utiliza TCP 443 para HTTP/2 y UDP 443 para HTTP/3 sobre QUIC.',
            },
          ],
        },
      ],
    },
  ],
  right: [
    {
      type: 'group',
      id: 'r5-git-group',
      title: '5.2 Git (sobre HTTPS y SSH)',
      layout: 'stack',
      children: [
        {
          id: 'r5-git-pila',
          title: 'Git Smart Protocol, Objetos y Pila OSI',
          shortLabel: 'Git: Objetos y Smart Protocol',
          ramaId: 'rama-5',
          ramaTitle: 'HTTPS (HTTP/2 y HTTP/3) y Git Smart Protocol',
          unidadLabel: 'Sección 3.2',
          bloqueId: 'bloque-2',
          summary:
            'Git resuelve el control de versiones distribuido transfiriendo eficientemente grafos de objetos (blobs, trees y commits) e historiales incrementales mediante el Git Smart Protocol sobre un canal cifrado HTTPS o SSH.',
          keyPoints: [
            {
              term: 'Objetos Git en Capa 7',
              detail:
                'blobs (contenido de archivos), trees (estructura de directorios) y commits (instantáneas identificadas por checksums SHA-1/SHA-256).',
            },
            {
              term: 'Programas del Smart Protocol en el servidor',
              detail:
                'git-receive-pack cuando se suben cambios (git push) y git-upload-pack cuando se descargan o clonan (git fetch / git clone).',
            },
            {
              term: 'Capas 6-5, 4 y 3',
              detail:
                'Seguridad: TLS 1.3 (vía HTTPS con Tokens/OAuth) o SSH Transport/UserAuth (claves RSA/Ed25519). Transporte: TCP. Red: IP (IPv4/IPv6).',
            },
          ],
          comparison: {
            title: 'Tabla de pila de red de Git (Sección 3.2.b)',
            headers: ['Capa OSI', 'Protocolo', 'Función'],
            rows: [
              ['Capa 7', 'Git Smart Protocol', 'git-receive-pack / git-upload-pack, blobs/trees/commits y refs'],
              ['Capas 6-5', 'TLS 1.3 (HTTPS) o SSH', 'Cifrado y auth por Tokens/OAuth o claves RSA/Ed25519'],
              ['Capa 4', 'TCP', 'Transporte confiable y orientado a conexión'],
              ['Capa 3', 'IP (IPv4/IPv6)', 'Enrutamiento de datagramas'],
            ],
          },
          examTip:
            'Regla nemotécnica infalible desde el punto de vista del SERVIDOR: cuando vos hacés `push`, el servidor RECIBE (`git-receive-pack`); cuando vos hacés `fetch/clone`, el servidor SUBE hacia vos (`git-upload-pack`).',
          resources: [
            { kind: 'Libro', title: '[11] Pro Git, 2da ed. — S. Chacon & B. Straub (2014)' },
            { kind: 'TP', title: 'Sección 3.2 — Git sobre HTTPS y SSH (págs. 6-7)' },
          ],
          quiz: [
            {
              question: '¿Qué programa ejecuta el servidor remoto al recibir un `git push` y cuál al atender un `git fetch` o `git clone`?',
              options: [
                'git-upload-pack para push y git-receive-pack para fetch.',
                'git-receive-pack para push y git-upload-pack para fetch/clone.',
                'sftp-subsystem para push y http3 para fetch.',
                'zlib-pack para ambos casos.',
              ],
              correctIndex: 1,
              explanation:
                'El nombre se mira desde el servidor: git-receive-pack recibe cambios (push) y git-upload-pack los entrega al cliente (fetch/clone).',
            },
          ],
        },
        {
          id: 'r5-git-flujo',
          title: 'Negociación de Refs, Deltas, zlib, Packfile y Hooks',
          shortLabel: 'Git: Refs, Deltas y Packfile',
          ramaId: 'rama-5',
          ramaTitle: 'HTTPS (HTTP/2 y HTTP/3) y Git Smart Protocol',
          unidadLabel: 'Sección 3.2.c',
          bloqueId: 'bloque-2',
          summary:
            'A diferencia de copiar carpetas enteras por FTP, Git negocia exactamente qué commits faltan, calcula solo las diferencias (deltas), las comprime con zlib y las envía en un único binario llamado packfile.',
          keyPoints: [
            {
              term: '1. Descubrimiento de ramas (refs)',
              detail:
                'El servidor informa su lista de ramas (refs) junto con los checksums (SHA-1/SHA-256) de sus últimos commits.',
            },
            {
              term: '2. Comparación y cálculo de deltas',
              detail:
                'El cliente compara esa lista con su historial local para detectar exactamente qué objetos faltan y el origen calcula solo las diferencias (deltas).',
            },
            {
              term: '3. Compresión zlib y Packfile',
              detail:
                'Las deltas se comprimen con zlib y se agrupan en un único archivo binario llamado packfile que se transmite en flujo continuo sobre el canal cifrado.',
            },
            {
              term: '4. Actualización y Hooks',
              detail:
                'Al recibirlo, el servidor descomprime el packfile, actualiza los punteros de las ramas y ejecuta validaciones automáticas (hooks como pre-receive o update).',
            },
          ],
          example: {
            title: 'Flujo de un `git push` sobre el Smart Protocol',
            isCode: true,
            content: `1. Cliente abre canal cifrado (HTTPS TCP 443 o SSH TCP 22) -> servidor lanza git-receive-pack.
2. Servidor envía lista de refs + checksums SHA-1/SHA-256.
3. Cliente compara con historial local -> calcula solo diferencias (deltas).
4. Comprime deltas con zlib -> arma un único binario: PACKFILE.
5. Transmite packfile en flujo continuo -> servidor descomprime, mueve punteros y corre hooks (pre-receive / update).`,
          },
          examTip:
            'Recordá la cadena de 5 palabras mágicas de Git en tu TP: `refs` → `deltas` → `zlib` → `packfile` → `hooks (pre-receive / update)`.',
          resources: [{ kind: 'TP', title: 'Sección 3.2.c — Conexión paso a paso (pág. 7)' }],
          quiz: [
            {
              question: '¿Cómo empaqueta y comprime Git las diferencias (deltas) antes de enviarlas por el canal cifrado?',
              options: [
                'En un sobre S/MIME firmado con X.509.',
                'Las comprime con zlib y las agrupa en un único archivo binario llamado packfile.',
                'Las envía una por una abriendo un puerto TCP por archivo.',
                'Las comprime con HPACK dentro de tramas GOAWAY.',
              ],
              correctIndex: 1,
              explanation:
                'Git calcula solo las deltas faltantes, las comprime con zlib y las transfiere en un único binario llamado packfile.',
            },
          ],
        },
        {
          id: 'r5-git-puertos',
          title: 'Puertos 443/22, Autenticación y Casos de Uso',
          shortLabel: 'Git: Puertos 443/22 y Usos',
          ramaId: 'rama-5',
          ramaTitle: 'HTTPS (HTTP/2 y HTTP/3) y Git Smart Protocol',
          unidadLabel: 'Sección 3.2.d-e',
          bloqueId: 'bloque-2',
          summary:
            'Git ofrece flexibilidad de transporte cifrado eligiendo entre HTTPS (puerto TCP 443) o SSH (puerto TCP 22), con excelente comportamiento frente a firewalls corporativos y NAT.',
          keyPoints: [
            {
              term: 'Puertos estándar',
              detail:
                'TCP 443 cuando opera sobre HTTPS (ideal si la red corporativa bloquea el puerto 22) o TCP 22 cuando opera sobre SSH.',
            },
            {
              term: 'Autenticación',
              detail:
                'Tokens / OAuth sobre HTTPS (TLS 1.3) o pares de claves criptográficas RSA / Ed25519 sobre SSH.',
            },
            {
              term: 'Cuándo conviene usarla',
              detail:
                'Desarrollo colaborativo de software, gestión de código fuente y proyectos que requieren historial completo de cambios, trabajo con ramas y transferencia exclusiva de deltas.',
            },
          ],
          examTip:
            'Si te preguntan cuándo conviene usar Git sobre HTTPS en vez de Git sobre SSH: cuando un firewall corporativo bloquea el puerto saliente TCP 22, ya que el TCP 443 suele estar siempre habilitado.',
          resources: [{ kind: 'TP', title: 'Sección 3.2.d-e y Sección 4 (págs. 7 y 11)' }],
          quiz: [
            {
              question: '¿Qué puertos utiliza Git según opere sobre HTTPS o sobre SSH?',
              options: [
                'TCP 80 y TCP 21.',
                'TCP 443 (HTTPS) o TCP 22 (SSH).',
                'UDP 443 y UDP 22.',
                'TCP 990 y TCP 443.',
              ],
              correctIndex: 1,
              explanation:
                'Git corre sobre una única conexión TCP saliente al puerto 443 (HTTPS) o al puerto 22 (SSH).',
            },
          ],
        },
      ],
    },
  ],
};
