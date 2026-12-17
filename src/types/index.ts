export type AttendanceStatus = 'yes' | 'no';

export interface RsvpFormData {
  fullName: string;
  email: string;
  attendance: AttendanceStatus | '';
  noPlusOne: boolean;
  message: string;
}

export interface RsvpFormErrors {
  fullName?: string;
  email?: string;
  attendance?: string;
  noPlusOne?: string;
}

export interface BannerImage {
  id: string;
  /** Local path e.g. "/prenup/banner-1.jpg" */
  src: string;
  /** Unsplash fallback */
  fallbackSrc: string;
  alt: string;
}

export interface GalleryPhoto {
  id: string;
  src: string;
  previewSrc: string;
  alt: string;
  portrait?: boolean;
  /** Horizontal focal point for narrow frames. */
  position?: string;
}

export interface TimelineItem {
  id: string;
  time: string;
  title: string;
  description: string;
  icon: 'assembly' | 'ceremony' | 'reception';
}

export interface EntourageGroup {
  id: string;
  title: string;
  subtitle?: string;
  members: string[];
}

export interface ColorSwatch {
  name: string;
  hex: string;
  description?: string;
}

export type EnvelopeState = 'closed' | 'opening' | 'open';
