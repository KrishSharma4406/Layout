import { NextResponse } from 'next/server';
import { getCandidates, addCandidate, deleteCandidate } from '@/lib/storage';
import { CreateCandidateDto } from '@/types/candidate';

// GET all candidates
export async function GET() {
  try {
    const candidates = getCandidates();
    return NextResponse.json(candidates);
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch candidates' },
      { status: 500 }
    );
  }
}

// POST - Add a new candidate
export async function POST(request: Request) {
  try {
    const body: CreateCandidateDto = await request.json();
    
    // Validation
    if (!body.name || !body.email || !body.role) {
      return NextResponse.json(
        { error: 'Name, email, and role are required' },
        { status: 400 }
      );
    }

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(body.email)) {
      return NextResponse.json(
        { error: 'Invalid email format' },
        { status: 400 }
      );
    }

    const newCandidate = addCandidate(body);
    return NextResponse.json(newCandidate, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to create candidate' },
      { status: 500 }
    );
  }
}

// DELETE - Remove a candidate
export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json(
        { error: 'Candidate ID is required' },
        { status: 400 }
      );
    }

    const deleted = deleteCandidate(id);
    
    if (!deleted) {
      return NextResponse.json(
        { error: 'Candidate not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({ message: 'Candidate deleted successfully' });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to delete candidate' },
      { status: 500 }
    );
  }
}
