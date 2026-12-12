/* Cystence mark split into its four strokes so the parts can move on their own
   (chip leaves in Meet, the centre tile in Every). viewBox 250 250 700 700, centre 600 600. */
export const MARK_PARTS = [
  { d: "M758.8 367.8 A262 262 0 1 0 543.4 840.6", c: [440, 590] }, // big arc
  { d: "M709.6 836.2 A262 262 0 0 0 867.7 675.3", c: [790, 770] }, // small arc
  { d: "M505 470 L632 640 L632 908", c: [568, 690] }, // Y stem
  { d: "M632 640 L872 352", c: [752, 496] }, // Y arm
] as const;

export const MARK_STROKE = 112;
