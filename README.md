# Tecnologías de las Comunicaciones 2 — Roadmap Interactivo

Roadmap interactivo de estudio para el examen y defensa del trabajo final **"Qué redes hacen funcionar el intercambio de archivos moderno: Git, HTTPS, SFTP, AS2 y MFT"** (**Tecnologías de las Comunicaciones 2**, UAI — Sede Lomas, Comisión 3A, Turno Noche, 2026), construido con **Astro.js** 100% estático (sin backend) y persistencia local en `localStorage`.

## Características

- **8 Ramas y 3 Bloques de Estudio** cubriendo toda la pila OSI (Capas 7 a 3): Obsolescencia de FTP, TLS 1.3 y SSH, TCP/BBR y QUIC sobre UDP, BGP/Anycast/VPN IPsec/Direct Connect, HTTPS (HTTP/2 y HTTP/3), Git Smart Protocol, SFTP, AS2 (S/MIME y MDN), MFT (AWS Transfer Family) y Síntesis Final.
- **Material directo por tema**: al hacer clic en cualquier nodo se abre un panel lateral con resumen, conceptos clave, reglas/parámetros técnicos, pilas OSI y cuadros comparativos, ejemplos paso a paso, claves de final/defensa oral y referencias del informe y RFCs.
- **Autoevaluación interactiva**: preguntas tipo examen con corrección inmediata y explicación detallada por cada tema.
- **Seguimiento de progreso**: marcá cada tema como *Estudiando*, *Listo* u *Omitir*, filtrá por bloque de estudio o buscá cualquier protocolo, puerto o RFC al instante.

## Comandos locales

```bash
npm install
npm run dev
npm run build
```

## Despliegue en Netlify

El repositorio incluye [netlify.toml](./netlify.toml) y [.nvmrc](./.nvmrc) configurados para un despliegue 100% estático:

- **Build command**: `npm run build`
- **Publish directory**: `dist`
- **Node.js**: `22`

## Autor

**Maximo Kirichuk** *(Trabajo realizado junto a Roman Leszcz y Alejo Rico — UAI)*

- **Portfolio:** https://maximo-kirichuk-portfolio.netlify.app/
- **GitHub:** https://github.com/MaximoAlejandroKirichuk
- **LinkedIn:** https://www.linkedin.com/in/maximo-kirichuk/
