/**
 * Real job galleries used as social proof. Photos live in /public/images/<folder>/.
 * Keep captions to the city only: never the street, house number or homeowner's name.
 * License plates of neighbors' cars are blurred in the files themselves.
 */
export type ProjectMedia =
  | { kind: 'image'; src: string; alt: string; caption: string }
  | { kind: 'video'; src: string; poster: string; alt: string; caption: string };

export type Project = {
  id: string;
  title: string;
  city: string;
  summary: string;
  media: ProjectMedia[];
};

const P = '/images/pool-demo-job';

export const POOL_FILL_JOB: Project = {
  id: 'pool-fill-in',
  title: 'In-Ground Pool Fill-In',
  city: 'Lathrop',
  summary:
    'Backyard pool filled in with clean dirt, compacted, and graded flat. Pool deck, side yard, sidewalk and street pressure-washed before we left.',
  media: [
    { kind: 'video', src: `${P}/pool-fill-during.mp4`, poster: `${P}/pool-fill-during-poster.jpg`, alt: 'Pool being filled in with dirt during the job', caption: 'During: filling the pool' },
    { kind: 'image', src: `${P}/pool-fill-backyard.jpg`, alt: 'Former pool now filled and graded, surrounded by clean concrete deck', caption: 'After: filled and graded' },
    { kind: 'image', src: `${P}/pool-fill-deck-edge.jpg`, alt: 'Filled pool area next to a clean, undamaged pool deck', caption: 'Deck edge left clean' },
    { kind: 'image', src: `${P}/side-yard-washed.jpg`, alt: 'Side yard concrete pressure-washed after equipment went through', caption: 'Side yard washed down' },
    { kind: 'image', src: `${P}/gate-to-street.jpg`, alt: 'Equipment path from the backyard gate to the street, rinsed clean', caption: 'Equipment path rinsed' },
    { kind: 'image', src: `${P}/street-washed.jpg`, alt: 'Street and sidewalk in front of the home pressure-washed after the job', caption: 'Street and sidewalk washed' }
  ]
};
