import type { RamaSection } from '../types';

export const rama7: RamaSection = {
  id: 'rama-7',
  number: 7,
  title: 'Plataformas MFT (Caso AWS Transfer Family)',
  unidadLabel: 'Sección 3.5 · Cloud MFT',
  bloqueId: 'bloque-2',
  centerNode: {
    id: 'r7-mft-aws',
    title: '7. Plataformas MFT: Caso AWS Transfer Family',
    shortLabel: '7. MFT (AWS Transfer Family)',
    ramaId: 'rama-7',
    ramaTitle: 'Plataformas MFT (Caso AWS Transfer Family)',
    unidadLabel: 'Sección 3.5 · Cloud MFT',
    bloqueId: 'bloque-2',
    summary:
      'Las plataformas Managed File Transfer (MFT), ejemplificadas en el informe con AWS Transfer Family, no inventan un nuevo protocolo de red: centralizan y traducen de forma transparente SFTP, AS2 y FTPS hacia almacenamiento escalable en la nube (Amazon S3 / EFS), sumando gobernanza, workflows automáticos, cifrado en reposo (KMS) y auditoría total (CloudWatch).',
    keyPoints: [
      {
        term: 'Qué problema empresarial resuelve',
        detail:
          'Centralización, gobernanza, cumplimiento de auditorías, automatización de flujos de trabajo y eliminación de servidores y discos locales.',
      },
      {
        term: 'Traducción transparente de protocolos',
        detail:
          'Recibe SFTP, AS2 o FTPS desde clientes externos sin obligarlos a cambiar sus programas y deposita los archivos directo en Amazon S3 o Amazon EFS.',
      },
      {
        term: 'Seguridad integral (en tránsito + en reposo)',
        detail:
          'TLS 1.3 / SSH en tránsito, roles AWS IAM (o Lambda + API Gateway) para identidad, AWS KMS en reposo, VPC Endpoints / Direct Connect en Capa 3 y AWS CloudWatch para auditoría.',
      },
    ],
    comparison: {
      title: 'Tabla de pila de red de MFT — AWS Transfer Family (Sección 3.5.b)',
      headers: ['Capa OSI', 'Protocolo / Servicio', 'Función'],
      rows: [
        ['Capa 7', 'Endpoints MFT (SFTP, AS2, FTPS) + AWS API / IAM', 'Recepción de protocolos, control de permisos y guardado en S3 o EFS'],
        ['Capas 6-5', 'TLS 1.3 / SSH Transport / AWS KMS', 'Cifrado en tránsito y en reposo (KMS), autenticación con roles IAM'],
        ['Capa 4', 'TCP', 'Transporte confiable orientado a conexión hacia el endpoint'],
        ['Capa 3', 'IP, VPC Endpoints, AWS Direct Connect', 'Aislamiento en red virtual privada y enlaces dedicados a la nube'],
      ],
    },
    examTip:
      'Si el profesor pregunta "¿MFT reemplaza a SFTP o AS2?", contestá que NO: los envuelve y gobierna. Es una plataforma administrada que expone endpoints SFTP/AS2/FTPS por delante y los conecta a la nube (S3/EFS + KMS + Workflows + CloudWatch) por detrás.',
    resources: [
      { kind: 'Docs', title: '[13] AWS Transfer Family User Guide (2023)' },
      { kind: 'TP', title: 'Sección 3.5 — Plataformas MFT (págs. 10-11)' },
    ],
    quiz: [
      {
        question: '¿Qué resuelve principalmente una plataforma MFT como AWS Transfer Family?',
        options: [
          'Reemplazar TCP por UDP en servidores Linux.',
          'Centralización, gobernanza, workflows automáticos, auditoría y traducción transparente de SFTP/AS2/FTPS hacia almacenamiento en la nube (S3/EFS).',
          'Comprimir commits de Git en packfiles.',
          'Sustituir a BGP en Internet.',
        ],
        correctIndex: 1,
        explanation:
          'MFT integra protocolos tradicionales de archivo bajo una capa empresarial de gobernanza, automatización, seguridad en reposo y almacenamiento cloud.',
      },
    ],
  },
  left: [
    {
      type: 'node',
      node: {
        id: 'r7-mft-arquitectura',
        title: '7.1 Qué Resuelve MFT y Su Pila OSI',
        shortLabel: 'MFT: Gobernanza y S3/EFS',
        ramaId: 'rama-7',
        ramaTitle: 'Plataformas MFT (Caso AWS Transfer Family)',
        unidadLabel: 'Sección 3.5.a-b',
        bloqueId: 'bloque-2',
        summary:
          'MFT elimina la carga de administrar servidores de archivos y discos locales, desacoplando el protocolo de entrada del almacenamiento de objetos sin estado en la nube.',
        keyPoints: [
          {
            term: 'Almacenamiento en la nube sin discos locales',
            detail:
              'Guarda directamente en contenedores (buckets) de Amazon S3 (almacenamiento de objetos sin estado) o en sistemas de archivos Amazon EFS.',
          },
          {
            term: 'Seguridad en tránsito vs. en reposo',
            detail:
              'TLS 1.3 o SSH cifran el viaje por la red (en tránsito), mientras AWS KMS cifra los archivos guardados en S3/EFS (en reposo).',
          },
          {
            term: 'Control de acceso granular',
            detail:
              'Permisos gestionados mediante roles y políticas de AWS IAM.',
          },
        ],
        examTip:
          'Destacá el concepto exacto del informe: "traducción transparente de protocolos legados (SFTP/AS2/FTPS) hacia almacenamiento de objetos sin estado en la nube (Amazon S3)".',
        resources: [
          { kind: 'Docs', title: '[13] AWS Transfer Family User Guide' },
          { kind: 'TP', title: 'Sección 3.5.a-b (pág. 10)' },
        ],
        quiz: [
          {
            question: 'En AWS Transfer Family, ¿en qué servicios se almacenan los archivos recibidos y qué servicio los cifra en reposo?',
            options: [
              'En discos FTP locales cifrados con HPACK.',
              'En buckets de Amazon S3 o sistemas Amazon EFS, cifrados en reposo con AWS KMS.',
              'En tablas BGP cifradas con IKEv2.',
              'En packfiles de Git cifrados con zlib.',
            ],
            correctIndex: 1,
            explanation:
              'Los archivos se almacenan en Amazon S3 o Amazon EFS con cifrado en reposo gestionado por AWS KMS.',
          },
        ],
      },
    },
    {
      type: 'node',
      node: {
        id: 'r7-mft-flujo',
        title: '7.2 Flujo: Identidad, Workflows y Auditoría CloudWatch',
        shortLabel: 'Identidad, Workflows y CloudWatch',
        ramaId: 'rama-7',
        ramaTitle: 'Plataformas MFT (Caso AWS Transfer Family)',
        unidadLabel: 'Sección 3.5.c',
        bloqueId: 'bloque-2',
        summary:
          'Cada archivo recibido en AWS Transfer Family atraviesa un pipeline automatizado de validación de identidad, procesamiento automático (workflows), cifrado en reposo y registro completo de auditoría.',
        keyPoints: [
          {
            term: '1. Conexión al endpoint',
            detail:
              'El cliente externo se conecta al endpoint administrado usando su protocolo habitual (ej. SFTP en puerto 22 o AS2 en 443).',
            },
          {
            term: '2. Validación de credenciales',
            detail:
              'Mediante un proveedor de identidad personalizado (AWS Lambda junto con API Gateway) o directamente mediante roles y permisos de AWS IAM.',
          },
          {
            term: '3. Workflows automáticos',
            detail:
              'Al recibir el archivo dispara flujos automáticos de procesamiento: escaneo antivirus, descifrado o etiquetado de metadatos.',
          },
          {
            term: '4. Guardado y trazabilidad total',
            detail:
              'Almacena en S3/EFS cifrado con AWS KMS y registra toda la operación con trazabilidad completa de auditoría en AWS CloudWatch.',
          },
        ],
        example: {
          title: 'Pipeline paso a paso de un archivo en AWS Transfer Family',
          isCode: true,
          content: `1. Cliente externo -> Endpoint MFT (SFTP:22 / AS2:443 / FTPS:21,990)
2. Auth -> AWS IAM o Identity Provider custom (AWS Lambda + API Gateway)
3. Workflows -> Escaneo antivirus -> Descifrado -> Etiquetado de metadatos
4. Storage -> Bucket Amazon S3 o Amazon EFS (cifrado en reposo con AWS KMS)
5. Auditoría -> Logs y trazabilidad completa en AWS CloudWatch`,
        },
        examTip:
          'Recordá los 3 ejemplos de workflows automáticos del informe: escaneo antivirus, descifrado y etiquetado de metadatos. Y el trío de servicios AWS: IAM/Lambda (auth), KMS (reposo) y CloudWatch (auditoría).',
        resources: [{ kind: 'TP', title: 'Sección 3.5.c — Conexión paso a paso (págs. 10-11)' }],
        quiz: [
          {
            question: '¿Qué combinación de servicios AWS permite usar un proveedor de identidad personalizado y registrar auditoría completa en AWS Transfer Family?',
            options: [
              'AWS Lambda + API Gateway para identidad, y AWS CloudWatch para auditoría.',
              'Amazon S3 para identidad y BGP para auditoría.',
              'AWS KMS para identidad y DNS para auditoría.',
              'ESP para identidad y MDN para auditoría.',
            ],
            correctIndex: 0,
            explanation:
              'La autenticación puede delegarse en AWS IAM o en un proveedor custom con AWS Lambda + API Gateway, y la trazabilidad de auditoría se registra en AWS CloudWatch.',
          },
        ],
      },
    },
  ],
  right: [
    {
      type: 'node',
      node: {
        id: 'r7-mft-puertos-vpc',
        title: '7.3 Puertos (22, 443, 21/990), IP Fija y VPC',
        shortLabel: 'Puertos, IP Fija y VPC Endpoints',
        ramaId: 'rama-7',
        ramaTitle: 'Plataformas MFT (Caso AWS Transfer Family)',
        unidadLabel: 'Sección 3.5.d',
        bloqueId: 'bloque-2',
        summary:
          'AWS Transfer Family habilita distintos puertos según los protocolos activos y se adapta a las políticas más estrictas de firewalls corporativos mediante IPs fijas y aislamiento privado en VPC.',
        keyPoints: [
          {
            term: 'Puertos según protocolo habilitado',
            detail:
              'TCP 22 para SFTP, TCP 443 para AS2/HTTPS y TCP 21 o 990 para FTPS.',
          },
          {
            term: 'Dirección IP fija (whitelisting)',
            detail:
              'Permite asignar una dirección IP fija al endpoint para que las empresas socias la autoricen explícitamente en sus firewalls corporativos.',
          },
          {
            term: 'Aislamiento sin Internet público',
            detail:
              'Mediante VPC Endpoints y AWS Direct Connect, restringe el acceso a redes privadas sin exponer el servicio al Internet público y aplicando reglas de filtrado.',
          },
        ],
        formulas: [
          {
            label: 'Puertos soportados en endpoints MFT',
            expression: 'SFTP: TCP 22  |  AS2 / HTTPS: TCP 443  |  FTPS: TCP 21 o 990',
            note: 'El acceso puede filtrarse por IP fija o aislarse en red privada mediante VPC Endpoints + Direct Connect.',
          },
        ],
        examTip:
          'Si el profesor pregunta "¿por qué importa poder asignar una IP fija en la nube para un servicio MFT?", la respuesta es: porque los firewalls corporativos de bancos y empresas socias suelen exigir listas blancas (whitelisting) por IP fija.',
        resources: [{ kind: 'TP', title: 'Sección 3.5.d — Puertos y comportamiento frente a firewall/NAT (pág. 11)' }],
        quiz: [
          {
            question: '¿Cómo permite AWS Transfer Family restringir el acceso sin exponer el servicio al Internet público?',
            options: [
              'Deshabilitando TCP y usando TFTP.',
              'Mediante VPC Endpoints, enlaces dedicados AWS Direct Connect y reglas de filtrado de conexiones permitidas.',
              'Publicando el bucket S3 con Anycast abierto.',
              'Usando FTP en modo activo.',
            ],
            correctIndex: 1,
            explanation:
              'VPC Endpoints y AWS Direct Connect aíslan el endpoint MFT en redes privadas sin exposición al Internet público.',
          },
        ],
      },
    },
    {
      type: 'node',
      node: {
        id: 'r7-mft-casos',
        title: '7.4 Cuándo Conviene MFT frente a Servidores Propios',
        shortLabel: 'Cuándo Conviene Usar MFT',
        ramaId: 'rama-7',
        ramaTitle: 'Plataformas MFT (Caso AWS Transfer Family)',
        unidadLabel: 'Sección 3.5.e',
        bloqueId: 'bloque-2',
        summary:
          'MFT es la elección estratégica cuando una organización necesita modernizar transferencias hacia la nube sin romper integraciones existentes con clientes o proveedores externos.',
        keyPoints: [
          {
            term: 'Migración sin fricción para terceros',
            detail:
              'Permite migrar transferencias heredadas a la nube sin obligar a los clientes externos a cambiar sus programas o scripts SFTP/AS2/FTPS.',
          },
          {
            term: 'Gobernanza y auditoría',
            detail:
              'Control centralizado de datos corporativos y cumplimiento estricto de auditorías regulatorias (logs inmutables en CloudWatch).',
          },
          {
            term: 'Escalabilidad elástica',
            detail:
              'Almacenamiento escalable a gran escala sobre S3/EFS sin gestionar capacidad de discos ni parches de servidores.',
          },
        ],
        examTip:
          'El argumento comercial y técnico número 1 de MFT es "migrar a la nube SIN obligar a los socios externos a cambiar su software cliente".',
        resources: [{ kind: 'TP', title: 'Sección 3.5.e — Cuándo conviene usarla (pág. 11)' }],
        quiz: [
          {
            question: '¿Cuál es una ventaja decisiva de adoptar MFT al migrar transferencias heredadas a la nube?',
            options: [
              'Obliga a todos los socios a instalar Git.',
              'Permite migrar el almacenamiento y la gobernanza a la nube sin obligar a los clientes externos a cambiar sus programas SFTP/AS2/FTPS.',
              'Elimina la necesidad de autenticación.',
              'Permite enviar archivos sin cifrar para ganar velocidad.',
            ],
            correctIndex: 1,
            explanation:
              'MFT mantiene los protocolos de entrada que ya usan los clientes externos mientras moderniza todo el backend en la nube.',
          },
        ],
      },
    },
  ],
};
