import { NextResponse } from 'next/server';
import connectToDatabase from '@/lib/mongodb';
import Data from '@/models/Data';
import { buildQuery } from '@/lib/queryUtils';

export async function GET(request) {
  try {
    await connectToDatabase();
    
    const { searchParams } = new URL(request.url);
    const query = buildQuery(searchParams);
    
    // Bar chart data: Relevance by Topic
    const pipeline = [
      { $match: { ...query, topic: { $ne: 'Unknown' } } },
      { 
        $group: { 
          _id: "$topic", 
          avgRelevance: { $avg: "$relevance" },
          count: { $sum: 1 }
        } 
      },
      { $sort: { count: -1 } },
      { $limit: 15 } // Top 15 topics
    ];

    const result = await Data.aggregate(pipeline);
    
    const labels = result.map(item => item._id);
    const relevanceValues = result.map(item => Number(item.avgRelevance.toFixed(2)));
    const counts = result.map(item => item.count);

    return NextResponse.json({ labels, relevanceValues, counts });
  } catch (error) {
    console.error('Failed to fetch topics analytics:', error);
    return NextResponse.json({ error: 'Failed to fetch topics analytics' }, { status: 500 });
  }
}
