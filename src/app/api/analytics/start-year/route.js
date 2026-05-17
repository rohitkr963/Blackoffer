import { NextResponse } from 'next/server';
import connectToDatabase from '@/lib/mongodb';
import Data from '@/models/Data';
import { buildQuery } from '@/lib/queryUtils';

export async function GET(request) {
  try {
    await connectToDatabase();
    const { searchParams } = new URL(request.url);
    const query = buildQuery(searchParams);

    const pipeline = [
      { $match: { ...query, start_year: { $ne: '' } } },
      {
        $group: {
          _id: '$start_year',
          avgIntensity: { $avg: '$intensity' },
          avgRelevance: { $avg: '$relevance' },
          count: { $sum: 1 },
        },
      },
      { $sort: { _id: 1 } },
    ];

    const result = await Data.aggregate(pipeline);
    return NextResponse.json({
      labels: result.map((item) => item._id),
      intensityValues: result.map((item) => Number(item.avgIntensity.toFixed(2))),
      relevanceValues: result.map((item) => Number(item.avgRelevance.toFixed(2))),
      counts: result.map((item) => item.count),
    });
  } catch (error) {
    console.error('Failed to fetch start year analytics:', error);
    return NextResponse.json({ error: 'Failed to fetch start year analytics' }, { status: 500 });
  }
}
