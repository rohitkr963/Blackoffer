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
      { $match: { ...query, city: { $ne: 'Unknown' } } },
      {
        $group: {
          _id: '$city',
          avgRelevance: { $avg: '$relevance' },
          count: { $sum: 1 },
        },
      },
      { $sort: { count: -1 } },
      { $limit: 12 },
    ];

    const result = await Data.aggregate(pipeline);
    return NextResponse.json({
      labels: result.map((item) => item._id),
      relevanceValues: result.map((item) => Number(item.avgRelevance.toFixed(2))),
      counts: result.map((item) => item.count),
    });
  } catch (error) {
    console.error('Failed to fetch city analytics:', error);
    return NextResponse.json({ error: 'Failed to fetch city analytics' }, { status: 500 });
  }
}
