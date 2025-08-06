'use client'

import { useState } from 'react';

export default function LocaleLayout({
  trainer,
  fit,
}: {
  children: React.ReactNode;
  trainer: React.ReactNode;
  fit: React.ReactNode;
}) {
  const [userType] = useState<'user' | 'trainer'>('trainer'); // mock, replace with actual user type logic

  return (
    <div>
      {userType === 'trainer' ? trainer : fit}
    </div>
  );
}