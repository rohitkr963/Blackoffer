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
      { $match: { ...query, region: { $ne: 'Unknown' } } },
      {
        $group: {
          _id: '$region',
          avgIntensity: { $avg: '$intensity' },
          count: { $sum: 1 },
        },
      },
      { $sort: { count: -1 } },
      { $limit: 12 },
    ];

    const result = await Data.aggregate(pipeline);
    return NextResponse.json({
      labels: result.map((item) => item._id),
      intensityValues: result.map((item) => Number(item.avgIntensity.toFixed(2))),
      counts: result.map((item) => item.count),
    });
  } catch (error) {
    console.error('Failed to fetch region analytics:', error);
    return NextResponse.json({ error: 'Failed to fetch region analytics' }, { status: 500 });
  }
}
