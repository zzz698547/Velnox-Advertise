import type { LucideIcon } from 'lucide-react';

export type NavItem = {
  label: string;
  path: string;
};

export type FeatureCard = {
  title: string;
  description: string;
  icon: LucideIcon;
};

export type ServiceCategory = {
  title: string;
  description: string;
  icon: LucideIcon;
};

export type ServiceGroup = {
  title: string;
  description: string;
  items: ServiceCategory[];
};

export type CaseStudy = {
  title: string;
  client: string;
  category: string;
  summary: string;
  outcome: string;
  before: string;
  after: string;
  metricLabel: string;
  metricValue: string;
  stack: string[];
  details: string[];
};

export type TimelineStep = {
  title: string;
  description: string;
  duration: string;
};

export type PricingTier = {
  title: string;
  range: string;
  description: string;
  features: string[];
  highlighted?: boolean;
};

export type FaqItem = {
  question: string;
  answer: string;
};
