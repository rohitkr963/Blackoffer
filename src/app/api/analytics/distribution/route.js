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
      { $match: query },
      {
        $facet: {
          sectors: [
            { $match: { sector: { $ne: "Unknown" } } },
            { $group: { _id: "$sector", count: { $sum: 1 } } },
            { $sort: { count: -1 } },
            { $limit: 10 }
          ],
          bubbleData: [
            { $match: { likelihood: { $gt: 0 }, relevance: { $gt: 0 }, intensity: { $gt: 0 } } },
            { $project: { _id: 1, x: "$likelihood", y: "$relevance", r: "$intensity", sector: "$sector" } },
            { $limit: 100 } // Limit to 100 for bubble chart performance
          ],
          countries: [
            { $match: { country: { $ne: "Unknown" } } },
            { $group: { _id: "$country", avgIntensity: { $avg: "$intensity" }, count: { $sum: 1 } } },
            { $sort: { count: -1 } },
            { $limit: 20 }
          ]
        }
      }
    ];

    const result = await Data.aggregate(pipeline);
    
    return NextResponse.json({
      sectors: result[0].sectors,
      bubbleData: result[0].bubbleData,
      countries: result[0].countries
    });
  } catch (error) {
    console.error('Failed to fetch distribution analytics:', error);
    return NextResponse.json({ error: 'Failed to fetch distribution analytics' }, { status: 500 });
  }
}
