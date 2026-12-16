import { NextResponse } from 'next/server';

const GOOGLE_FORM_ACTION_URL =
  'https://docs.google.com/forms/d/e/1FAIpQLScmIrGJxyBO2pZnn6SlbWSJ6S0Hd-SGUWCxS8aeN2qN37Z00Q/formResponse';

const ENTRY_IDS = {
  name: 'entry.1904780135',
  phone: 'entry.967002311',
  email: 'entry.223022410',
  interest: 'entry.1470575216',
};

const PHONE_RE = /^[+]?[\d\s-]{8,15}$/;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_LEN = { name: 120, phone: 20, email: 254, interest: 1000 };

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ success: false, error: 'Invalid request.' }, { status: 400 });
  }

  try {
    const { name, phone, email, interest } = body ?? {};

    // Strict validation
    if (!name || typeof name !== 'string' || !name.trim()) {
      return NextResponse.json(
        { success: false, error: 'Full Name is required.' },
        { status: 400 }
      );
    }
    if (!phone || typeof phone !== 'string' || !phone.trim()) {
      return NextResponse.json(
        { success: false, error: 'Phone Number is required.' },
        { status: 400 }
      );
    }
    if (!email || typeof email !== 'string' || !email.trim()) {
      return NextResponse.json(
        { success: false, error: 'Email Address is required.' },
        { status: 400 }
      );
    }

    if (!PHONE_RE.test(phone.trim())) {
      return NextResponse.json(
        { success: false, error: 'Enter a valid phone number.' },
        { status: 400 }
      );
    }
    if (!EMAIL_RE.test(email.trim())) {
      return NextResponse.json(
        { success: false, error: 'Enter a valid email address.' },
        { status: 400 }
      );
    }
    if (
      name.length > MAX_LEN.name ||
      phone.length > MAX_LEN.phone ||
      email.length > MAX_LEN.email ||
      (typeof interest === 'string' && interest.length > MAX_LEN.interest)
    ) {
      return NextResponse.json(
        { success: false, error: 'One or more fields are too long.' },
        { status: 400 }
      );
    }

    const params = new URLSearchParams();
    params.append(ENTRY_IDS.name, name.trim());
    params.append(ENTRY_IDS.phone, phone.trim());
    params.append(ENTRY_IDS.email, email.trim());
    if (interest && typeof interest === 'string' && interest.trim()) {
      params.append(ENTRY_IDS.interest, interest.trim());
    }

    const response = await fetch(GOOGLE_FORM_ACTION_URL, {
      method: 'POST',
      body: params,
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
        'User-Agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
      },
    });

    if (
      response.ok ||
      response.status === 200 ||
      response.status === 302 ||
      response.status === 303
    ) {
      return NextResponse.json({ success: true });
    }

    return NextResponse.json(
      {
        success: false,
        error:
          'Unable to submit enquiry at this time. Please try again or contact our private sales desk directly.',
      },
      { status: 502 }
    );
  } catch (error) {
    console.error('Enquiry API Error:', error);
    return NextResponse.json(
      {
        success: false,
        error: 'Network error. Please check your connection and try again.',
      },
      { status: 500 }
    );
  }
}
