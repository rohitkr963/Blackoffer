import { NextResponse } from 'next/server';
import connectToDatabase from '@/lib/mongodb';
import Data from '@/models/Data';
import { buildQuery } from '@/lib/queryUtils';

export async function GET(request) {
  try {
    await connectToDatabase();
    const { searchParams } = new URL(request.url);
    const query = buildQuery(searchParams);

    const records = await Data.find(query)
      .select(
        'end_year start_year intensity likelihood relevance sector topic region country city pestle swot source title'
      )
      .limit(5000)
      .lean();

    const headers = [
      'end_year',
      'start_year',
      'intensity',
      'likelihood',
      'relevance',
      'sector',
      'topic',
      'region',
      'country',
      'city',
      'pestle',
      'swot',
      'source',
      'title',
    ];

    const escape = (val) => {
      const str = String(val ?? '').replace(/"/g, '""');
      return `"${str}"`;
    };

    const rows = records.map((row) => headers.map((h) => escape(row[h])).join(','));
    const csv = [headers.join(','), ...rows].join('\n');

    return new NextResponse(csv, {
      status: 200,
      headers: {
        'Content-Type': 'text/csv; charset=utf-8',
        'Content-Disposition': 'attachment; filename="blackcoffer-export.csv"',
      },
    });
  } catch (error) {
    console.error('Export failed:', error);
    return NextResponse.json({ error: 'Export failed' }, { status: 500 });
  }
}
