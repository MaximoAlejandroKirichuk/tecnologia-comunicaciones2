import type { BranchItem, RamaSection, StudyBlock, TopicNode } from './types';
import { rama1 } from './ramas/r1';
import { rama2 } from './ramas/r2';
import { rama3 } from './ramas/r3';
import { rama4 } from './ramas/r4';
import { rama5 } from './ramas/r5';
import { rama6 } from './ramas/r6';
import { rama7 } from './ramas/r7';
import { rama8 } from './ramas/r8';

export const STUDY_BLOCKS: StudyBlock[] = [
  {
    id: 'bloque-1',
    title: 'Bloque 1 · Base OSI (Capas 6 a 3)',
    subtitle: 'Crisis FTP, TLS 1.3, SSH, TCP/BBR, QUIC, BGP, Anycast e IPsec',
    ramasLabel: 'Ramas 1, 2, 3 y 4',
    accentColor: '#881230',
  },
  {
    id: 'bloque-2',
    title: 'Bloque 2 · Tecnologías (Capa 7)',
    subtitle: 'HTTPS (H2/H3), Git, SFTP, AS2 (EDI/MDN) y MFT (AWS)',
    ramasLabel: 'Ramas 5, 6 y 7',
    accentColor: '#D50851',
  },
  {
    id: 'bloque-3',
    title: 'Bloque 3 · Síntesis y Defensa',
    subtitle: 'Matriz comparativa, puertos, tesis final y mapa de RFCs',
    ramasLabel: 'Rama 8 + Claves de defensa',
    accentColor: '#661125',
  },
];

export const RAMAS: RamaSection[] = [
  rama1,
  rama2,
  rama3,
  rama4,
  rama5,
  rama6,
  rama7,
  rama8,
];

function extractTopicsFromBranch(items: BranchItem[]): TopicNode[] {
  const result: TopicNode[] = [];
  for (const item of items) {
    if (item.type === 'node') {
      result.push(item.node);
    } else {
      result.push(...item.children);
    }
  }
  return result;
}

export const ALL_TOPICS: TopicNode[] = RAMAS.flatMap((rama) => [
  rama.centerNode,
  ...extractTopicsFromBranch(rama.left),
  ...extractTopicsFromBranch(rama.right),
]);

export const TOPIC_MAP: Record<string, TopicNode> = Object.fromEntries(
  ALL_TOPICS.map((topic) => [topic.id, topic])
);
