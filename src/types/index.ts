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

export interface GalleryPhoto {
  id: string;
  src: string;
  previewSrc: string;
  alt: string;
  portrait?: boolean;
  /** CSS object-position for the current crop. */
  position?: string;
}

export interface BannerImage {
  main: GalleryPhoto;
  wideSrc?: string;
  sides?: [GalleryPhoto, GalleryPhoto];
}

export interface TimelineItem {
  id: string;
  time: string;
  title: string;
  description: string;
  venueLink?: { name: string; url: string };
  icon: 'assembly' | 'ceremony' | 'reception';
}

export interface EntourageGroup {
  id: string;
  title: string;
  subtitle?: string;
  members: (string | [string, string])[];
}

export interface ColorSwatch {
  name: string;
  hex: string;
  description?: string;
}

export type EnvelopeState = 'closed' | 'opening' | 'open';
