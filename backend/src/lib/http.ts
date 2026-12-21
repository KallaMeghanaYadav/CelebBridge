import { NextResponse } from 'next/server';

export const fail = (message: string, status: number) =>
  NextResponse.json({ success: false, message }, { status });

export const ok = (data: Record<string, unknown>, status = 200) =>
  NextResponse.json({ success: true, ...data }, { status });

export async function readJson(request: Request): Promise<Record<string, unknown> | null> {
  try {
    const body = await request.json();
    return body && typeof body === 'object' && !Array.isArray(body) ? body : null;
  } catch {
    return null;
  }
}
