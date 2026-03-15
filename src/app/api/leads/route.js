// API route for lead management
// POST: Create a new lead
// GET: Retrieve all leads

import { NextResponse } from 'next/server';
import { createLead, getAllLeads } from '@/lib/db';

// POST /api/leads - Submit a new inquiry
export async function POST(request) {
  try {
    const body = await request.json();
    const { name, phone, email, service, message } = body;

    // Basic validation
    if (!name || !name.trim()) {
      return NextResponse.json(
        { error: 'Name is required' },
        { status: 400 }
      );
    }

    const leadId = createLead({ name, phone, email, service, message });

    // Console log notification (simulating email notification)
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log('📧 NEW LEAD NOTIFICATION');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log(`Name: ${name}`);
    console.log(`Phone: ${phone || 'Not provided'}`);
    console.log(`Email: ${email || 'Not provided'}`);
    console.log(`Service: ${service || 'Not specified'}`);
    console.log(`Message: ${message || 'No message'}`);
    console.log(`Lead ID: ${leadId}`);
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');

    return NextResponse.json(
      { success: true, id: Number(leadId), message: 'Inquiry submitted successfully' },
      { status: 201 }
    );
  } catch (error) {
    console.error('Error creating lead:', error);
    return NextResponse.json(
      { error: 'Failed to submit inquiry' },
      { status: 500 }
    );
  }
}

// GET /api/leads - Get all leads (for admin dashboard)
export async function GET() {
  try {
    const leads = getAllLeads();
    return NextResponse.json({ leads });
  } catch (error) {
    console.error('Error fetching leads:', error);
    return NextResponse.json(
      { error: 'Failed to fetch leads' },
      { status: 500 }
    );
  }
}
