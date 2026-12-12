import type { RoadmapPhase, RoadmapTopic } from './roadmap-data';
import { roadmapPlacements } from './roadmap-placement';

const topic = (id: string, links: string[][]): RoadmapTopic => ({
  id,
  title: `Topic ${id}`,
  depth: 'must',
  why: '',
  learn: [],
  howDeep: '',
  example: '',
  dependsOn: [],
  study: links.map((link) => ({ label: link.join('/'), link })),
});

const phase = (number: number, topics: RoadmapTopic[]) =>
  ({ id: `p${number}`, number, shortTitle: `Phase ${number}`, topics }) as unknown as RoadmapPhase;

describe('roadmapPlacements', () => {
  const phases = [
    phase(2, [topic('dns', [['/core-concepts', 'how-dns-works']])]),
    phase(6, [
      topic('caching', [
        ['/core-concepts', 'how-caching-works'],
        ['/system-design', 'distributed-cache'],
      ]),
    ]),
    phase(9, [topic('cs-cache', [['/system-design', 'distributed-cache']])]),
  ];

  it('lists every topic that links to the lesson, in roadmap order', () => {
    expect(roadmapPlacements(phases, 'design', 'distributed-cache')).toEqual([
      { phaseNumber: 6, phaseTitle: 'Phase 6', topicId: 'caching', topicTitle: 'Topic caching' },
      { phaseNumber: 9, phaseTitle: 'Phase 9', topicId: 'cs-cache', topicTitle: 'Topic cs-cache' },
    ]);
  });

  it('matches the lesson kind, not just the id', () => {
    expect(roadmapPlacements(phases, 'concept', 'distributed-cache')).toEqual([]);
    expect(roadmapPlacements(phases, 'concept', 'how-dns-works').map((p) => p.topicId)).toEqual([
      'dns',
    ]);
  });

  it('returns nothing for a lesson the roadmap does not link to', () => {
    expect(roadmapPlacements(phases, 'design', 'unknown')).toEqual([]);
  });
});
