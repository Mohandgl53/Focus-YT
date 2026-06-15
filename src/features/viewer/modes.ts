export type ViewerMode =
  | 'study'
  | 'research'
  | 'ultra';

export const modeFeatures = {
  study: ['description', 'playlist'],
  research: ['description', 'comments', 'playlist'],
  ultra: []
};
