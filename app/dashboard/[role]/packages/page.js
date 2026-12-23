'use client';
import { use } from 'react';
import PackageManager from '@/components/PackageManager';
import PackageGrid from '@/components/PackageGrid';
export default function Page({ params }) { const { role } = use(params);
  return role === 'customer' ? <PackageGrid filters /> : <PackageManager admin={role === 'admin'} />; }
