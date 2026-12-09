export const NATURE_PRESETS = {
  home: {
    type: 'leaves',
    sunlight: true,
    particles: [
      { id: 'h1', left: '8%', top: '12%', size: 22, duration: '14s', delay: '0s', rotate: -18 },
      { id: 'h2', left: '24%', top: '68%', size: 18, duration: '16s', delay: '2s', rotate: 24 },
      { id: 'h3', left: '48%', top: '18%', size: 20, duration: '15s', delay: '4s', rotate: -12 },
      { id: 'h4', left: '74%', top: '26%', size: 24, duration: '17s', delay: '1s', rotate: 28 },
      { id: 'h5', left: '88%', top: '72%', size: 19, duration: '13s', delay: '3s', rotate: -26 },
      { id: 'h6', left: '62%', top: '82%', size: 16, duration: '18s', delay: '5s', rotate: 15 },
    ],
  },
  dashboard: {
    type: 'dust',
    sunlight: false,
    particles: [
      { id: 'd1', left: '15%', top: '20%', size: 6, duration: '16s', delay: '0s' },
      { id: 'd2', left: '42%', top: '55%', size: 5, duration: '19s', delay: '2s' },
      { id: 'd3', left: '68%', top: '30%', size: 7, duration: '15s', delay: '1s' },
      { id: 'd4', left: '84%', top: '70%', size: 5, duration: '18s', delay: '3s' },
    ],
  },
  habits: {
    type: 'petals',
    sunlight: false,
    particles: [
      { id: 'hb1', left: '12%', top: '15%', size: 14, duration: '14s', delay: '0s', rotate: 20 },
      { id: 'hb2', left: '38%', top: '45%', size: 12, duration: '16s', delay: '2s', rotate: -15 },
      { id: 'hb3', left: '72%', top: '22%', size: 15, duration: '15s', delay: '1s', rotate: 30 },
      { id: 'hb4', left: '86%', top: '65%', size: 13, duration: '17s', delay: '3s', rotate: -22 },
    ],
  },
  rewards: {
    type: 'gold',
    sunlight: false,
    particles: [
      { id: 'r1', left: '18%', top: '25%', size: 6, duration: '15s', delay: '0s' },
      { id: 'r2', left: '52%', top: '60%', size: 5, duration: '17s', delay: '2s' },
      { id: 'r3', left: '78%', top: '20%', size: 7, duration: '14s', delay: '1s' },
    ],
  },
  profile: {
    type: 'fireflies',
    sunlight: false,
    particles: [
      { id: 'p1', left: '14%', top: '30%', size: 7, duration: '12s', delay: '0s' },
      { id: 'p2', left: '45%', top: '70%', size: 6, duration: '14s', delay: '2s' },
      { id: 'p3', left: '80%', top: '35%', size: 8, duration: '13s', delay: '1s' },
    ],
  },
  login: {
    type: 'snow',
    sunlight: false,
    particles: [
      { id: 'l1', left: '15%', top: '10%', size: 6, duration: '14s', delay: '0s' },
      { id: 'l2', left: '45%', top: '5%', size: 5, duration: '16s', delay: '2s' },
      { id: 'l3', left: '78%', top: '12%', size: 7, duration: '15s', delay: '1s' },
    ],
  },
  register: {
    type: 'wind',
    sunlight: false,
    particles: [
      { id: 'rg1', left: '10%', top: '28%', size: 18, duration: '11s', delay: '0s' },
      { id: 'rg2', left: '55%', top: '62%', size: 22, duration: '13s', delay: '2s' },
      { id: 'rg3', left: '82%', top: '38%', size: 16, duration: '12s', delay: '1s' },
    ],
  },
  explore: {
    type: 'mist',
    sunlight: true,
    particles: [
      { id: 'ex1', left: '12%', top: '22%', size: 140, duration: '18s', delay: '0s' },
      { id: 'ex2', left: '62%', top: '48%', size: 180, duration: '22s', delay: '3s' },
      { id: 'ex3', left: '35%', top: '75%', size: 130, duration: '20s', delay: '1s' },
    ],
  },
  mountains: {
    type: 'mist',
    sunlight: false,
    particles: [
      { id: 'm1', left: '10%', top: '18%', size: 160, duration: '20s', delay: '0s' },
      { id: 'm2', left: '58%', top: '40%', size: 190, duration: '24s', delay: '2s' },
      { id: 'm3', left: '28%', top: '70%', size: 140, duration: '19s', delay: '4s' },
    ],
  },
  rivers: {
    type: 'water',
    sunlight: false,
    particles: [
      { id: 'rv1', left: '18%', top: '24%', size: 10, duration: '14s', delay: '0s' },
      { id: 'rv2', left: '50%', top: '52%', size: 14, duration: '16s', delay: '2s' },
      { id: 'rv3', left: '80%', top: '34%', size: 12, duration: '15s', delay: '1s' },
    ],
  },
  forests: {
    type: 'leaves',
    sunlight: true,
    particles: [
      { id: 'f1', left: '14%', top: '18%', size: 20, duration: '15s', delay: '0s', rotate: -15 },
      { id: 'f2', left: '48%', top: '58%', size: 18, duration: '17s', delay: '2s', rotate: 22 },
      { id: 'f3', left: '82%', top: '28%', size: 22, duration: '14s', delay: '1s', rotate: -24 },
    ],
  },
  valleys: {
    type: 'mist',
    sunlight: true,
    particles: [
      { id: 'v1', left: '16%', top: '30%', size: 150, duration: '21s', delay: '0s' },
      { id: 'v2', left: '64%', top: '60%', size: 170, duration: '23s', delay: '2s' },
    ],
  },
  'oceans-and-lakes': {
    type: 'water',
    sunlight: false,
    particles: [
      { id: 'o1', left: '20%', top: '22%', size: 12, duration: '15s', delay: '0s' },
      { id: 'o2', left: '54%', top: '64%', size: 16, duration: '18s', delay: '2s' },
      { id: 'o3', left: '78%', top: '38%', size: 10, duration: '14s', delay: '1s' },
    ],
  },
  biodiversity: {
    type: 'butterflies',
    sunlight: false,
    particles: [
      { id: 'b1', left: '18%', top: '26%', size: 12, duration: '13s', delay: '0s' },
      { id: 'b2', left: '56%', top: '48%', size: 10, duration: '15s', delay: '2s' },
      { id: 'b3', left: '82%', top: '68%', size: 11, duration: '14s', delay: '1s' },
    ],
  },
  wildlife: {
    type: 'dust',
    sunlight: true,
    particles: [
      { id: 'w1', left: '16%', top: '24%', size: 6, duration: '16s', delay: '0s' },
      { id: 'w2', left: '52%', top: '58%', size: 5, duration: '18s', delay: '2s' },
      { id: 'w3', left: '80%', top: '32%', size: 7, duration: '15s', delay: '1s' },
    ],
  },
  'flora-and-plants': {
    type: 'petals',
    sunlight: true,
    particles: [
      { id: 'fp1', left: '14%', top: '20%', size: 14, duration: '15s', delay: '0s', rotate: 18 },
      { id: 'fp2', left: '50%', top: '55%', size: 12, duration: '17s', delay: '2s', rotate: -20 },
      { id: 'fp3', left: '84%', top: '30%', size: 15, duration: '14s', delay: '1s', rotate: 26 },
    ],
  },
  community: {
    type: 'leaves',
    sunlight: false,
    particles: [
      { id: 'c1', left: '10%', top: '20%', size: 18, duration: '15s', delay: '0s', rotate: -14 },
      { id: 'c2', left: '52%', top: '62%', size: 16, duration: '17s', delay: '2s', rotate: 20 },
      { id: 'c3', left: '85%', top: '28%', size: 20, duration: '14s', delay: '1s', rotate: -22 },
    ],
  },
};
