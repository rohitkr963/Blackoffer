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
      { $match: { ...query, swot: { $ne: 'Unknown' } } },
      { $group: { _id: '$swot', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
    ];

    const result = await Data.aggregate(pipeline);
    return NextResponse.json({
      labels: result.map((item) => item._id),
      values: result.map((item) => item.count),
    });
  } catch (error) {
    console.error('Failed to fetch SWOT analytics:', error);
    return NextResponse.json({ error: 'Failed to fetch SWOT analytics' }, { status: 500 });
  }
}
