import React from 'react';

export interface Service {
  title: string;
  description: string;
  icon: React.ReactNode;
}

export interface Commitment {
  text: string;
  description?: string;
}

export interface ContactInfo {
  phone: string;
  email: string;
  address: string;
  facebook: string;
}