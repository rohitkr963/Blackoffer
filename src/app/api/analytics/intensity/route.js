import { NextResponse } from 'next/server';
import connectToDatabase from '@/lib/mongodb';
import Data from '@/models/Data';
import { buildQuery } from '@/lib/queryUtils';

export async function GET(request) {
  try {
    await connectToDatabase();
    
    const { searchParams } = new URL(request.url);
    const query = buildQuery(searchParams);
    
    // Line chart data: Intensity over Time (Start Year or Added Year)
    const pipeline = [
      { $match: { ...query, end_year: { $ne: '' } } },
      { 
        $group: { 
          _id: "$end_year", 
          avgIntensity: { $avg: "$intensity" }
        } 
      },
      { $sort: { _id: 1 } }
    ];

    const result = await Data.aggregate(pipeline);
    
    const labels = result.map(item => item._id);
    const values = result.map(item => Number(item.avgIntensity.toFixed(2)));

    return NextResponse.json({ labels, values });
  } catch (error) {
    console.error('Failed to fetch intensity analytics:', error);
    return NextResponse.json({ error: 'Failed to fetch intensity analytics' }, { status: 500 });
  }
}
