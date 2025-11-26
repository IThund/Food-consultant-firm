import React from 'react';

export interface ServiceItem {
  title: string;
  description: string;
  icon: React.ComponentType<any>;
}

export interface CaseStudyData {
  client: string;
  sector: string;
  result: string;
  description: string;
  metrics: { name: string; value: number }[];
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  isError?: boolean;
}

export enum SectionId {
  HOME = 'home',
  ABOUT = 'about',
  SERVICES = 'services',
  CASE_STUDIES = 'case-studies',
  CONTACT = 'contact',
}