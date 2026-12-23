'use client';
import { use } from 'react';
import BookingTable from '@/components/BookingTable';
export default function Page({ params }) { return <BookingTable role={use(params).role} events />; }
