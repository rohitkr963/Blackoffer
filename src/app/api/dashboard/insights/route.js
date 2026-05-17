import { NextResponse } from 'next/server';
import connectToDatabase from '@/lib/mongodb';
import Data from '@/models/Data';
import { buildQuery } from '@/lib/queryUtils';

export async function GET(request) {
  try {
    await connectToDatabase();
    
    const { searchParams } = new URL(request.url);
    const query = buildQuery(searchParams);
    
    // Aggregation pipeline to generate insights automatically
    const pipeline = [
      { $match: query },
      {
        $facet: {
          topSectorByIntensity: [
            { $match: { sector: { $ne: "Unknown" } } },
            { $group: { _id: "$sector", avgIntensity: { $avg: "$intensity" } } },
            { $sort: { avgIntensity: -1 } },
            { $limit: 1 }
          ],
          topCountryByRecords: [
            { $match: { country: { $ne: "Unknown" } } },
            { $group: { _id: "$country", count: { $sum: 1 } } },
            { $sort: { count: -1 } },
            { $limit: 1 }
          ]
        }
      }
    ];

    const result = await Data.aggregate(pipeline);
    const insightsData = result[0];

    const insights = [];

    if (insightsData.topSectorByIntensity[0]) {
      insights.push(`The ${insightsData.topSectorByIntensity[0]._id} sector has the highest average intensity at ${insightsData.topSectorByIntensity[0].avgIntensity.toFixed(1)}.`);
    }

    if (insightsData.topCountryByRecords[0]) {
      insights.push(`${insightsData.topCountryByRecords[0]._id} contributes the most records with ${insightsData.topCountryByRecords[0].count} entries.`);
    }

    if (insights.length === 0) {
      insights.push("No significant insights found for the current selection.");
    }

    return NextResponse.json({ insights });
  } catch (error) {
    console.error('Failed to fetch insights:', error);
    return NextResponse.json({ error: 'Failed to fetch insights' }, { status: 500 });
  }
}
