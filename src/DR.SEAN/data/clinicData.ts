export interface ClinicInteriorImage {
  id: string;
  title: string;
  floorZone: string;
  description: string;
  imageUrl: string;
  alt: string;
}

export interface ProcedureItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  category: 'LBL' | 'Body' | 'Facial' | 'Breast';
  summary: string;
  recovery: string;
  anesthesia: string;
  highlights: string[];
  featured?: boolean;
}

export interface BeforeAfterCase {
  id: string;
  caseCode: string;
  procedureTitle: string;
  category: 'LBL' | 'Body' | 'Facial' | 'Breast';
  timeframe: string;
  technique: string;
  patientAgeRange: string;
  clinicalNotes: string;
  beforeMetrics: { label: string; value: string }[];
  afterMetrics: { label: string; value: string }[];
  diagramType: 'lbl' | 'contour' | 'facial' | 'breast';
  comparisonImageUrl: string;
  comparisonAlt: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  procedure: string;
  location: string;
  quote: string;
  outcome: string;
}

export const CLINIC_INFO = {
  doctorName: 'Dr. Sean Rice',
  credentials: 'MD, MSc, FRCSC',
  title: 'Renowned & Board Certified Plastic Surgeon',
  specialtyTag: 'Creator of the LBL (@liquidbuttlift)',
  phoneDisplay: '647-255-2700',
  phoneHref: 'tel:+16472552700',
  smsHref: 'sms:+16472552700',
  addressLine1: '129 Yorkville Ave, Floor 3',
  addressLine2: 'Toronto, Ontario',
  instagramHandle: '@liquidbuttlift',
  hours: 'Mon – Fri · 9:00 AM – 5:30 PM',
  portraitUrl: '/assets/aistudio/image_4427380a.png',
  lblArtworkUrl: '/src/assets/images/ba_hip_lbl_1797300065754.jpg',
};

export const INTERIOR_GALLERY: ClinicInteriorImage[] = [
  {
    id: 'reception',
    title: 'Yorkville Reception & Lounge',
    floorZone: 'Floor 3 Arrival',
    description:
      'Welcoming architectural reception desk, patient seating lounge, and curated clinic media gallery on Floor 3.',
    imageUrl:
      '/assets/aistudio/Low---IgloArchitects-MuayenehaneTasarimi--3-.1533564853.3562_0f277592.jpg',
    alt: 'Dr. Sean Rice clinic reception desk and patient waiting lounge',
  },
  {
    id: 'treatment-suite',
    title: 'Private Aesthetic Treatment Suite',
    floorZone: 'Clinical Suite',
    description:
      'Serene sage-green treatment room featuring ergonomic clinical seating and private consultation comforts for LBL artistry.',
    imageUrl: '/assets/aistudio/images_ee8c26be.jpg',
    alt: 'Private sage-green aesthetic treatment suite with clinical chair and chandelier',
  },
  {
    id: 'surgical-suite',
    title: 'Accredited Surgical Operating Suite',
    floorZone: 'Surgical Wing',
    description:
      'Hospital-grade sterile surgical suite finished with botanical wall art, overhead surgical lighting, and advanced monitoring.',
    imageUrl:
      '/assets/aistudio/interior-design-for-plastic-surgery-offices_fef1a9e7.jpg',
    alt: 'Accredited plastic surgery operating suite with botanical wall mural',
  },
  {
    id: 'corridor',
    title: 'Consultation & Recovery Wing',
    floorZone: 'Suite Hallway',
    description:
      'Private reception counter and quiet suite corridor connecting consultation rooms with discreet patient exit access.',
    imageUrl: '/assets/aistudio/images_ff56216b.jpg',
    alt: 'Clinic reception counter and private consultation suite hallway',
  },
];

export const PROCEDURES: ProcedureItem[] = [
  {
    id: 'lbl-signature',
    number: '01',
    title: 'The LBL (Liquid Butt Lift)',
    subtitle: 'Signature Technique · @liquidbuttlift',
    category: 'LBL',
    summary:
      'Pioneered by Dr. Sean Rice, the LBL uses precision multi-plane biostimulatory and hyaluronic layering to sculpt natural upper-pole lift, hip-dip balance, and smooth projection without general anesthesia.',
    recovery: '24 – 48 Hours Social Downtime',
    anesthesia: 'Topical & Local Comfort Protocol',
    highlights: [
      'Custom anatomical symmetry mapping',
      'Zero surgical incisions or hospital stay',
      'Progressive collagen & structural lift',
    ],
    featured: true,
  },
  {
    id: 'body-contouring',
    number: '02',
    title: 'Thigh & Body Contouring',
    subtitle: 'High-Definition Liposculpture & Thigh Refinement',
    category: 'Body',
    summary:
      'Tailored waist, flank, and outer-thigh liposculpture engineered for smooth lateral silhouette lines, athletic definition, and natural skin retraction.',
    recovery: '7 – 14 Days Guided Recovery',
    anesthesia: 'Board-Certified Anesthesia Team',
    highlights: [
      'Micro-cannula contour transition',
      'Hidden low-profile incision placement',
      'Paired lymphatic recovery care',
    ],
  },
  {
    id: 'facial-rejuvenation',
    number: '03',
    title: 'Facial Rejuvenation & Jawline Lift',
    subtitle: 'Deep-Plane Lift, Eyelid & Structural Facial Artistry',
    category: 'Facial',
    summary:
      'Refined structural restoration of the midface, under-eye transition, and jawline contour that preserves authentic expression while restoring youthful tension.',
    recovery: '10 – 14 Days Return to Dining',
    anesthesia: 'Accredited Yorkville Facility',
    highlights: [
      'Natural non-pulled facial vectors',
      'Midface and jawline contour harmony',
      'Subtle scar camouflage along creases',
    ],
  },
  {
    id: 'breast-aesthetics',
    number: '04',
    title: 'Breast Augmentation & Lift',
    subtitle: 'Proportional Shaping & Upper-Pole Artistry',
    category: 'Breast',
    summary:
      'Custom-measured breast augmentation, mastopexy lift, and composite fat-grafting designed around your ribcage width and natural posture.',
    recovery: '5 – 7 Days Desk Readiness',
    anesthesia: 'General or Twilight Sedation',
    highlights: [
      '3D proportional sizing preview',
      'Minimal-scar periareolar or crease access',
      'Long-term structural pocket support',
    ],
  },
];

export const BEFORE_AFTER_CASES: BeforeAfterCase[] = [
  {
    id: 'case-lbl-01',
    caseCode: 'Case YK-401',
    procedureTitle: 'The LBL · Hip-Dip Fill & Upper-Pole Lift',
    category: 'LBL',
    timeframe: '8 Weeks Post-Treatment',
    technique: 'Dual-Layer Biostimulator + Structural LBL',
    patientAgeRange: 'Age 29 · Female',
    clinicalNotes:
      'Restored lateral hip continuity and elevated gluteal apex using Dr. Rice’s signature micro-cannula layering protocol in a single 45-minute office session.',
    beforeMetrics: [
      { label: 'Lateral Contour Index', value: '0.74' },
      { label: 'Upper-Pole Projection', value: 'Baseline' },
      { label: 'Symmetry Variance', value: '6.2 mm' },
    ],
    afterMetrics: [
      { label: 'Lateral Contour Index', value: '0.94' },
      { label: 'Upper-Pole Projection', value: '+22% Lift' },
      { label: 'Symmetry Variance', value: '1.1 mm' },
    ],
    diagramType: 'lbl',
    comparisonImageUrl: '/src/assets/images/ba_hip_lbl_1797300065754.jpg',
    comparisonAlt: 'Before and after clinical comparison of hip-dip fill and LBL lift',
  },
  {
    id: 'case-facial-04',
    caseCode: 'Case YK-114',
    procedureTitle: 'Face · Deep-Plane Midface & Jawline Lift',
    category: 'Facial',
    timeframe: '12 Weeks Post-Op',
    technique: 'Deep-Plane Lift + Micro-Fat Midface Restoration',
    patientAgeRange: 'Age 39 · Female',
    clinicalNotes:
      'Restored crisp jawline definition and smooth under-eye cheek transition while preserving completely natural facial expression and skin texture.',
    beforeMetrics: [
      { label: 'Cervicomental Angle', value: '118°' },
      { label: 'Midface Volume', value: 'Mild Loss' },
      { label: 'Downtime Required', value: '—' },
    ],
    afterMetrics: [
      { label: 'Cervicomental Angle', value: '104°' },
      { label: 'Midface Volume', value: 'Restored' },
      { label: 'Downtime Required', value: '12 Days' },
    ],
    diagramType: 'facial',
    comparisonImageUrl: '/src/assets/images/ba_face_rejuvenation_1797300065859.jpg',
    comparisonAlt: 'Before and after clinical comparison of facial rejuvenation and jawline definition',
  },
  {
    id: 'case-breast-05',
    caseCode: 'Case YK-305',
    procedureTitle: 'Breast · Dual-Plane Augmentation & Lift',
    category: 'Breast',
    timeframe: '5 Months Post-Op',
    technique: '285cc Ergonomic Gel + Internal Support',
    patientAgeRange: 'Age 32 · Female',
    clinicalNotes:
      'Restored upper-pole fullness and symmetric elevation proportioned precisely to the patient’s natural chest width and shoulder frame.',
    beforeMetrics: [
      { label: 'Sternal Notch to NAC', value: '24.5 cm' },
      { label: 'Upper-Pole Slope', value: 'Flattened' },
      { label: 'Asymmetry Delta', value: '1.8 cm' },
    ],
    afterMetrics: [
      { label: 'Sternal Notch to NAC', value: '20.5 cm' },
      { label: 'Upper-Pole Slope', value: 'Balanced' },
      { label: 'Asymmetry Delta', value: '< 0.2 cm' },
    ],
    diagramType: 'breast',
    comparisonImageUrl: '/src/assets/images/ba_breast_contour_1797300066321.jpg',
    comparisonAlt: 'Before and after clinical comparison of breast contour and upper-pole symmetry',
  },
  {
    id: 'case-body-03',
    caseCode: 'Case YK-209',
    procedureTitle: 'Thigh & Waist · Precision 360° Liposculpture',
    category: 'Body',
    timeframe: '4 Months Post-Op',
    technique: 'Power-Assisted Thigh & Flank Micro-Sculpting',
    patientAgeRange: 'Age 34 · Female',
    clinicalNotes:
      'Refined outer-thigh fullness and lower-flank contour to create a continuous, toned silhouette with hidden micro-access entry points.',
    beforeMetrics: [
      { label: 'Waist Circumference', value: '76.5 cm' },
      { label: 'Outer Thigh Contour', value: 'Irregular' },
      { label: 'Incision Count', value: '—' },
    ],
    afterMetrics: [
      { label: 'Waist Circumference', value: '67.0 cm' },
      { label: 'Outer Thigh Contour', value: 'Smooth' },
      { label: 'Incision Count', value: '4 Hidden' },
    ],
    diagramType: 'contour',
    comparisonImageUrl: '/src/assets/images/ba_thigh_contour_1797300067088.jpg',
    comparisonAlt: 'Before and after clinical comparison of thigh and waist liposculpture',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't1',
    name: 'Camille Laurent',
    procedure: 'The LBL (@liquidbuttlift)',
    location: 'Yorkville, Toronto',
    quote:
      'I wanted subtle hip-dip correction without surgery or weeks off work. Dr. Rice mapped every millimeter in his Floor 3 suite—the lift looks completely effortless in fitted dresses.',
    outcome: 'Returned to work in 24 hours with balanced natural projection',
  },
  {
    id: 't2',
    name: 'Natalie K.',
    procedure: 'Deep-Plane Facial & Neck Contour',
    location: 'Rosedale, Toronto',
    quote:
      'Friends keep asking what skincare I switched to. Dr. Rice never over-tightens; my jawline looks like it did twelve years ago and the Yorkville clinic feels like a private sanctuary.',
    outcome: 'Restored jawline contour with concealed hairline incisions',
  },
  {
    id: 't3',
    name: 'Sienna Patel',
    procedure: '360° Liposculpture & LBL Pairing',
    location: 'Oakville, Ontario',
    quote:
      'From texting the concierge at 647-255-2700 to my post-op checks, the precision and calm of Dr. Rice’s entire team made every step reassuring.',
    outcome: '9.5 cm waist refinement paired with natural gluteal harmony',
  },
];

export const CONSULTATION_TYPES = [
  { id: 'lbl', label: 'The LBL (@liquidbuttlift)', duration: '45 min', feeNote: 'Applied toward treatment' },
  { id: 'body', label: 'Body Contouring & Liposculpture', duration: '45 min', feeNote: 'Includes 3D contour assessment' },
  { id: 'facial', label: 'Facial Surgery & Rhinoplasty', duration: '45 min', feeNote: 'Includes profile imaging' },
  { id: 'breast', label: 'Breast Augmentation / Lift', duration: '45 min', feeNote: 'Includes proportional sizing' },
];

export const TIME_SLOTS = [
  '09:30 AM',
  '11:00 AM',
  '01:30 PM',
  '03:15 PM',
  '04:45 PM',
];
