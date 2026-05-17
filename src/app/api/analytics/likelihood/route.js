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
      { $match: { ...query, end_year: { $ne: '' } } },
      {
        $group: {
          _id: '$end_year',
          avgLikelihood: { $avg: '$likelihood' },
        },
      },
      { $sort: { _id: 1 } },
    ];

    const result = await Data.aggregate(pipeline);
    return NextResponse.json({
      labels: result.map((item) => item._id),
      values: result.map((item) => Number(item.avgLikelihood.toFixed(2))),
    });
  } catch (error) {
    console.error('Failed to fetch likelihood analytics:', error);
    return NextResponse.json({ error: 'Failed to fetch likelihood analytics' }, { status: 500 });
  }
}
