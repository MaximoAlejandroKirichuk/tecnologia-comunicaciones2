import type { RamaSection } from '../types';

export const rama6: RamaSection = {
  id: 'rama-6',
  number: 6,
  title: 'SFTP (Subsistema de SSH) y AS2 (EDI B2B)',
  unidadLabel: 'Sección 3.3 y 3.4 · Capa 7',
  bloqueId: 'bloque-2',
  centerNode: {
    id: 'r6-sftp-as2',
    title: '6. Administración (SFTP) y No Repudio (AS2)',
    shortLabel: '6. SFTP y AS2 (No Repudio)',
    ramaId: 'rama-6',
    ramaTitle: 'SFTP (Subsistema de SSH) y AS2 (EDI B2B)',
    unidadLabel: 'Capa 7 · Servidores y B2B',
    bloqueId: 'bloque-2',
    summary:
      'SFTP y AS2 resuelven dos necesidades corporativas donde HTTPS y Git no alcanzan: SFTP reemplaza directamente a FTP para administrar archivos en servidores de forma segura sobre TCP 22, mientras AS2 aporta validez legal y no repudio bidireccional para documentos comerciales EDI entre empresas.',
    keyPoints: [
      {
        term: 'SFTP (Subsistema de SSH)',
        detail:
          'Gestión remota segura de archivos y directorios (open, read, write, close, remove, list) multiplexada en el puerto TCP 22 sin puertos dinámicos.',
      },
      {
        term: 'AS2 (Applicability Statement 2 · RFC 4130)',
        detail:
          'Intercambio B2B de documentos EDI envueltos en S/MIME (firma privada + cifrado X.509) sobre HTTP/HTTPS POST con recibo firmado MDN (no repudio).',
      },
      {
        term: 'Diferencia clave en confirmación de entrega',
        detail:
          'SFTP confirma cada operación de archivo dentro de la sesión SSH; AS2 emite un acuse de recibo MDN firmado criptográficamente con valor legal.',
      },
    ],
    comparison: {
      title: 'SFTP vs. AS2 en entornos corporativos',
      headers: ['Criterio', 'SFTP (Subsistema SSH)', 'AS2 (RFC 4130)'],
      rows: [
        ['Qué resuelve', 'Administración remota de archivos y scripts batch', 'Documentos comerciales EDI con respaldo legal B2B'],
        ['Seguridad', 'SSH (clave pública RSA/Ed25519 o contraseña)', 'S/MIME en Capa 7 (firma + cifrado) + TLS 1.3 en canal'],
        ['Puertos', 'TCP 22', 'TCP 80 (HTTP) / TCP 443 (HTTPS)'],
        ['Prueba de entrega', 'Confirmación de estado por operación SFTP', 'Recibo MDN firmado digitalmente (no repudio)'],
      ],
    },
    examTip:
      'Si el profesor pregunta "¿por qué una empresa que intercambia facturas legales usaría AS2 y no SFTP?", la palabra clave es NO REPUDIO: SFTP cifra el canal y confirma operaciones técnicas, pero AS2 firma el documento (S/MIME) y exige un recibo criptográfico firmado de recepción (MDN) con validez legal.',
    resources: [
      { kind: 'TP', title: 'Sección 3.3 y 3.4 — SFTP y AS2 (págs. 8-10)' },
      { kind: 'RFC', title: '[2] RFC 4251 (SSH) · [12] RFC 4130 (AS2)' },
    ],
    quiz: [
      {
        question: '¿Qué requisito empresarial resuelve AS2 que SFTP por sí solo no proporciona nativamente?',
        options: [
          'Cifrado en tránsito.',
          'No repudio legal en envío y recepción mediante sobres S/MIME y recibos MDN firmados digitalmente.',
          'Uso de un único puerto TCP.',
          'Transferencia de archivos binarios.',
        ],
        correctIndex: 1,
        explanation:
          'AS2 aporta validez legal y no repudio tanto en origen (firma S/MIME) como en destino (recibo firmado MDN).',
      },
    ],
  },
  left: [
    {
      type: 'group',
      id: 'r6-sftp-group',
      title: '6.1 SFTP (Subsistema de SSH)',
      layout: 'stack',
      children: [
        {
          id: 'r6-sftp-pila',
          title: 'Pila OSI y Naturaleza de Subsistema SSH',
          shortLabel: 'SFTP: Subsistema y Pila OSI',
          ramaId: 'rama-6',
          ramaTitle: 'SFTP (Subsistema de SSH) y AS2 (EDI B2B)',
          unidadLabel: 'Sección 3.3',
          bloqueId: 'bloque-2',
          summary:
            'SFTP (SSH File Transfer Protocol) NO es "FTP sobre SSH" ni FTPS: es un protocolo de gestión remota de archivos diseñado nativamente como un subsistema dentro de la arquitectura SSH.',
          keyPoints: [
            {
              term: 'Capa 7 (Aplicación)',
              detail:
                'Subsistema SFTP con comandos de gestión remota de archivos y directorios: open, read, write, close, remove y list.',
            },
            {
              term: 'Capas 6-5 (Presentación/Sesión)',
              detail:
                'Las tres capas de SSH (Transport, UserAuth y Connection): túnel cifrado, autenticación por clave pública o contraseña y multiplexación de canales.',
            },
            {
              term: 'Capas 4 y 3',
              detail:
                'TCP para entrega ordenada y confiable del flujo de datos; IP (IPv4/IPv6) para enrutamiento de paquetes en red.',
            },
          ],
          comparison: {
            title: 'Tabla de pila de red de SFTP (Sección 3.3.b)',
            headers: ['Capa OSI', 'Protocolo', 'Función'],
            rows: [
              ['Capa 7', 'SFTP Subsystem', 'Comandos remotos: open, read, write, close, remove, list'],
              ['Capas 6-5', 'SSH Connection / UserAuth / Transport', 'Túnel cifrado, clave pública/contraseña y multiplexación'],
              ['Capa 4', 'TCP', 'Entrega ordenada y confiable del flujo de datos'],
              ['Capa 3', 'IP (IPv4/IPv6)', 'Enrutamiento de paquetes en red'],
            ],
          },
          examTip:
            'Trampa típica de oral: "¡Ojo! SFTP NO es FTP tunelizado en SSH ni es FTPS (FTP + TLS)". Decirlo con seguridad demuestra que entendiste la arquitectura.',
          resources: [
            { kind: 'RFC', title: '[2] RFC 4251 — SSH Architecture' },
            { kind: 'TP', title: 'Sección 3.3 — SFTP (pág. 8)' },
          ],
          quiz: [
            {
              question: '¿Cómo opera técnicamente SFTP dentro de la pila de red?',
              options: [
                'Es FTP tradicional en el puerto 21 al que se le agrega TLS.',
                'Es un subsistema ("sftp") que corre dentro de la capa SSH Connection Protocol sobre el puerto TCP 22.',
                'Es un método HTTP POST con cabeceras AS2.',
                'Opera sobre UDP 443 mediante QUIC.',
              ],
              correctIndex: 1,
              explanation:
                'SFTP se activa como el subsistema "sftp" dentro de SSH Connection Protocol, compartiendo la única conexión TCP 22.',
            },
          ],
        },
        {
          id: 'r6-sftp-flujo',
          title: 'Conexión Paso a Paso y Comandos Remotos',
          shortLabel: 'SFTP: Paso a paso y comandos',
          ramaId: 'rama-6',
          ramaTitle: 'SFTP (Subsistema de SSH) y AS2 (EDI B2B)',
          unidadLabel: 'Sección 3.3.c',
          bloqueId: 'bloque-2',
          summary:
            'Una sesión SFTP atraviesa ordenadamente las tres capas de SSH antes de intercambiar mensajes cifrados para operar con archivos y confirmar el estado de cada operación.',
          keyPoints: [
            {
              term: '1. TCP 22 + SSH Transport',
              detail:
                'Abre conexión TCP al puerto 22; cliente y servidor verifican la identidad del servidor y acuerdan las claves de cifrado para crear el túnel seguro.',
            },
            {
              term: '2. SSH UserAuth',
              detail:
                'El cliente demuestra su identidad usando contraseña o clave criptográfica (como RSA o Ed25519).',
            },
            {
              term: '3. SSH Connection → subsistema "sftp"',
              detail:
                'Abre una sesión lógica y solicita explícitamente la activación del subsistema "sftp".',
            },
            {
              term: '4. Operaciones cifradas con confirmación',
              detail:
                'Intercambian mensajes cifrados (open, read, write, close, remove, list) confirmando el estado de cada operación dentro de la misma conexión TCP.',
            },
          ],
          example: {
            title: 'Secuencia completa de una sesión SFTP',
            isCode: true,
            content: `1. TCP 3-way handshake -> servidor:22
2. SSH Transport -> valida host key del servidor + acuerda claves -> túnel cifrado
3. SSH UserAuth -> autentica cliente (RSA / Ed25519 o contraseña)
4. SSH Connection -> abre canal de sesión -> solicita subsistema "sftp"
5. Mensajes SFTP cifrados: open / read / write / close / remove / list + estado OK`,
          },
          examTip:
            'Fijate cómo este paso a paso reutiliza exactamente las 3 capas de SSH de la Rama 2 (Transport → UserAuth → Connection). ¡Unir ambas secciones en el oral suma muchísimo!',
          resources: [{ kind: 'TP', title: 'Sección 3.3.c — Conexión paso a paso (pág. 8)' }],
          quiz: [
            {
              question: 'En una conexión SFTP, ¿en qué orden intervienen las capas internas de SSH?',
              options: [
                'Connection → UserAuth → Transport.',
                'Transport (túnel y auth del servidor) → UserAuth (auth del cliente) → Connection (activa subsistema "sftp").',
                'UserAuth → Connection → Transport.',
                'Solo utiliza Transport sin autenticar al cliente.',
              ],
              correctIndex: 1,
              explanation:
                'Primero SSH Transport cifra y valida al servidor, luego SSH UserAuth autentica al cliente y finalmente SSH Connection activa el subsistema "sftp".',
            },
          ],
        },
        {
          id: 'r6-sftp-puertos',
          title: 'Puerto Único TCP 22, Firewalls y Casos de Uso',
          shortLabel: 'SFTP: TCP 22, NAT y Usos',
          ramaId: 'rama-6',
          ramaTitle: 'SFTP (Subsistema de SSH) y AS2 (EDI B2B)',
          unidadLabel: 'Sección 3.3.d-e',
          bloqueId: 'bloque-2',
          summary:
            'Al concentrar comandos, archivos y control de flujo en un único puerto TCP 22, SFTP elimina todos los problemas de NAT y firewalls que condenaron al FTP clásico.',
          keyPoints: [
            {
              term: 'Puerto único TCP 22',
              detail:
                'No abre puertos dinámicos secundarios: atraviesa sin problemas firewalls stateful y routers NAT sin necesidad de DPI ni pinholes temporales.',
            },
            {
              term: 'Cuándo conviene usarlo',
              detail:
                'Administración de servidores Linux/UNIX, automatización de tareas programadas (scripts batch) de transferencia interna y reemplazo directo de servidores FTP corporativos heredados.',
            },
          ],
          examTip:
            'Comparalo directamente con FTP: FTP necesita TCP 21 + puertos dinámicos + DPI + pinholes; SFTP necesita SOLO TCP 22 y nada de DPI.',
          resources: [{ kind: 'TP', title: 'Sección 3.3.d-e (págs. 8-9)' }],
          quiz: [
            {
              question: '¿Por qué SFTP funciona sin inconvenientes detrás de firewalls stateful y routers NAT?',
              options: [
                'Porque usa el puerto TCP 22 únicamente, sin abrir puertos dinámicos secundarios ni requerir DPI ni pinholes.',
                'Porque viaja en texto plano para que el firewall lo lea.',
                'Porque utiliza Anycast sobre BGP.',
                'Porque corre sobre UDP 443.',
              ],
              correctIndex: 0,
              explanation:
                'Todo el tráfico SFTP (control y datos) viaja multiplexado en una sola conexión TCP 22.',
            },
          ],
        },
      ],
    },
  ],
  right: [
    {
      type: 'group',
      id: 'r6-as2-group',
      title: '6.2 AS2 (Applicability Statement 2 · RFC 4130)',
      layout: 'stack',
      children: [
        {
          id: 'r6-as2-smime',
          title: 'Sobre Digital S/MIME: Firma Privada y Cifrado X.509',
          shortLabel: 'AS2: Sobre S/MIME y Pila OSI',
          ramaId: 'rama-6',
          ramaTitle: 'SFTP (Subsistema de SSH) y AS2 (EDI B2B)',
          unidadLabel: 'RFC 4130',
          bloqueId: 'bloque-2',
          summary:
            'AS2 protege el documento comercial EDI (factura, orden de compra) directamente en Capa 7 envolviéndolo en un sobre digital S/MIME firmado y cifrado, al que además se le recomienda sumar TLS 1.3 en el canal HTTP.',
          keyPoints: [
            {
              term: 'Firma con clave PRIVADA del emisor',
              detail:
                'Prueba de forma criptográfica quién envía el documento e impide que sea modificado sin detectarse (autenticidad + integridad + no repudio de origen).',
            },
            {
              term: 'Cifrado con certificado PÚBLICO X.509 del destinatario',
              detail:
                'Asegura que únicamente la empresa destinataria (dueña de la clave privada correspondiente) pueda leer el contenido del documento.',
            },
            {
              term: 'Doble seguridad (S/MIME + TLS 1.3)',
              detail:
                'Capa 7 protege el mensaje extremo a extremo (S/MIME); Capas 6-5 (TLS 1.3 sobre HTTP) añaden cifrado adicional al canal de transporte punto a punto.',
            },
          ],
          comparison: {
            title: 'Tabla de pila de red de AS2 (Sección 3.4.b)',
            headers: ['Capa OSI', 'Protocolo', 'Función'],
            rows: [
              ['Capa 7', 'AS2 / S/MIME / HTTP(S)', 'Empaquetado EDI, firmas digitales, cifrado S/MIME y MDN'],
              ['Capas 6-5', 'TLS 1.3 (opcional, recomendado)', 'Cifrado adicional del canal punto a punto'],
              ['Capa 4', 'TCP', 'Transporte confiable del flujo de datos'],
              ['Capa 3', 'IP (IPv4/IPv6)', 'Enrutamiento de tráfico entre organizaciones'],
            ],
          },
          examTip:
            '¡NO TE CONFUNDAS LAS CLAVES EN EL ORAL! Se FIRMA con la clave PRIVADA del emisor y se CIFRA con el certificado PÚBLICO X.509 del destinatario. Si te equivocás de clave, el profesor te frena en seco.',
          resources: [
            { kind: 'RFC', title: '[12] RFC 4130 — Applicability Statement 2 (AS2) (2005)' },
            { kind: 'TP', title: 'Sección 3.4 — AS2 (pág. 9)' },
          ],
          quiz: [
            {
              question: 'Al armar el sobre digital S/MIME en AS2, ¿qué clave usa la empresa emisora para firmar y cuál para cifrar?',
              options: [
                'Firma con su clave pública y cifra con su clave privada.',
                'Firma con su clave privada (prueba quién envía) y cifra con el certificado público X.509 de la empresa destinataria.',
                'Firma con TLS 1.3 y cifra con zlib.',
                'No cifra el mensaje, solo usa HTTP en claro.',
              ],
              correctIndex: 1,
              explanation:
                'El emisor firma con su clave privada (autenticidad/no repudio) y cifra con el certificado público X.509 del destinatario (confidencialidad).',
            },
          ],
        },
        {
          id: 'r6-as2-post',
          title: 'HTTP/HTTPS POST, Cabeceras AS2 y Validación',
          shortLabel: 'AS2: POST y Headers AS2',
          ramaId: 'rama-6',
          ramaTitle: 'SFTP (Subsistema de SSH) y AS2 (EDI B2B)',
          unidadLabel: 'Sección 3.4.c-d',
          bloqueId: 'bloque-2',
          summary:
            'El sobre S/MIME se transporta sobre una petición HTTP o HTTPS POST estándar (TCP 80 o 443) enriquecida con cabeceras propias de AS2 que identifican a las empresas y solicitan el acuse de recibo.',
          keyPoints: [
            {
              term: 'Cabeceras propias de AS2',
              detail:
                'AS2-From (identifica a la empresa emisora), AS2-To (empresa destinataria) y Disposition-Notification-To (solicita el recibo MDN firmado).',
            },
            {
              term: 'Validación en el destinatario',
              detail:
                'El servidor receptor valida el cifrado TLS, descifra el contenido S/MIME con su clave privada y comprueba la firma digital del emisor.',
            },
            {
              term: 'Puertos y Firewalls',
              detail:
                'TCP 80 (HTTP) o TCP 443 (HTTPS): se integra sin fricción con firewalls corporativos y NAT porque aprovecha los puertos web ya habilitados.',
            },
          ],
          example: {
            title: 'Cabeceras características de un envío AS2',
            isCode: true,
            content: `POST /as2/receive HTTP/1.1
Host: edi.proveedor.com
AS2-From: EMPRESA_COMPRADORA_AR
AS2-To: PROVEEDOR_SA
Disposition-Notification-To: as2@compradora.com
Content-Type: application/pkcs7-mime  (Sobre S/MIME firmado y cifrado)`,
          },
          examTip:
            'Memorizá las 3 cabeceras citadas en el TP: `AS2-From`, `AS2-To` y `Disposition-Notification-To`.',
          resources: [{ kind: 'TP', title: 'Sección 3.4.c-d (págs. 9-10)' }],
          quiz: [
            {
              question: '¿Qué método HTTP y qué cabeceras propias utiliza AS2 para transmitir el sobre S/MIME?',
              options: [
                'HTTP GET con SETTINGS y GOAWAY.',
                'HTTP/HTTPS POST con AS2-From, AS2-To y Disposition-Notification-To.',
                'FTP PORT con EPRT y EPSV.',
                'UDP QUIC con Connection ID.',
              ],
              correctIndex: 1,
              explanation:
                'AS2 envía el sobre S/MIME mediante HTTP o HTTPS POST incluyendo AS2-From, AS2-To y Disposition-Notification-To.',
            },
          ],
        },
        {
          id: 'r6-as2-mdn',
          title: 'Recibo MDN: Sincrónico vs. Asincrónico y No Repudio',
          shortLabel: 'AS2: MDN Sincrónico vs. Asincrónico',
          ramaId: 'rama-6',
          ramaTitle: 'SFTP (Subsistema de SSH) y AS2 (EDI B2B)',
          unidadLabel: 'Sección 3.4.c-e',
          bloqueId: 'bloque-2',
          summary:
            'El MDN (Message Disposition Notification) es el acuse de recibo firmado digitalmente que devuelve el receptor tras descifrar y validar el documento, sirviendo como prueba irrefutable de recepción.',
          keyPoints: [
            {
              term: 'MDN Sincrónico',
              detail:
                'El servidor destinatario devuelve el recibo MDN firmado de inmediato dentro de la MISMA respuesta HTTP del POST original.',
            },
            {
              term: 'MDN Asincrónico',
              detail:
                'El destinatario cierra la recepción inicial y abre una NUEVA conexión saliente HTTP/HTTPS POST hacia el emisor para entregar el MDN firmado (útil si el archivo tarda en procesarse).',
            },
            {
              term: 'Cuándo conviene usar AS2',
              detail:
                'Transacciones de cadena de suministro B2B, intercambio de facturas u órdenes de compra (EDI) y comunicaciones entre empresas sujetas a auditorías estrictas o requisitos legales de no repudio.',
            },
          ],
          comparison: {
            title: 'MDN Sincrónico vs. MDN Asincrónico',
            headers: ['Modo', 'Cómo vuelve el recibo MDN', 'Ventaja práctica'],
            rows: [
              ['Sincrónico', 'En la misma respuesta HTTP del POST', 'Inmediato y no requiere abrir puerto entrante en el emisor'],
              ['Asincrónico', 'Nueva conexión saliente HTTP/HTTPS POST', 'No mantiene bloqueada la conexión en documentos pesados o validaciones largas'],
            ],
          },
          examTip:
            'Explicá ambos lados del no repudio: la firma S/MIME da no repudio de ENVÍO (el emisor no puede negar haberlo mandado) y el MDN firmado da no repudio de RECEPCIÓN (el receptor no puede negar haberlo recibido).',
          resources: [
            { kind: 'RFC', title: '[12] RFC 4130 — AS2' },
            { kind: 'TP', title: 'Sección 3.4.c y 3.4.e (págs. 9-10)' },
          ],
          quiz: [
            {
              question: '¿Cuál es la diferencia entre un MDN sincrónico y un MDN asincrónico en AS2?',
              options: [
                'El sincrónico va sin firma y el asincrónico va firmado.',
                'El sincrónico se devuelve de inmediato en la misma respuesta HTTP; el asincrónico abre una nueva conexión saliente HTTP/HTTPS POST.',
                'El sincrónico usa TCP 22 y el asincrónico usa UDP 443.',
                'El asincrónico reemplaza a S/MIME.',
              ],
              correctIndex: 1,
              explanation:
                'En modo sincrónico el MDN firmado vuelve en la misma respuesta HTTP; en modo asincrónico el receptor abre una nueva conexión POST saliente.',
            },
          ],
        },
      ],
    },
  ],
};
