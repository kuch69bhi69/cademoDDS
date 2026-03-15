// API route to seed demo data
import { NextResponse } from 'next/server';
import { seedDemoData } from '@/lib/db';

export async function POST() {
  try {
    const count = seedDemoData();
    return NextResponse.json({
      success: true,
      message: count > 0 ? `Seeded ${count} demo leads` : 'Demo data already exists',
    });
  } catch (error) {
    console.error('Error seeding data:', error);
    return NextResponse.json(
      { error: 'Failed to seed demo data' },
      { status: 500 }
    );
  }
}
