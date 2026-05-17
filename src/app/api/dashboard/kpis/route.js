import { NextResponse } from 'next/server';
import connectToDatabase from '@/lib/mongodb';
import Data from '@/models/Data';
import { buildQuery } from '@/lib/queryUtils';

export async function GET(request) {
  try {
    await connectToDatabase();
    
    const { searchParams } = new URL(request.url);
    const query = buildQuery(searchParams);
    
    // Total Records
    const totalRecords = await Data.countDocuments(query);
    
    // Aggregation pipeline for KPI metrics
    const pipeline = [
      { $match: query },
      {
        $facet: {
          avgMetrics: [
            {
              $group: {
                _id: null,
                avgIntensity: { $avg: "$intensity" },
                avgLikelihood: { $avg: "$likelihood" },
                avgRelevance: { $avg: "$relevance" }
              }
            }
          ],
          topRegion: [
            { $match: { region: { $ne: "Unknown" } } },
            { $group: { _id: "$region", count: { $sum: 1 } } },
            { $sort: { count: -1 } },
            { $limit: 1 }
          ],
          topTopic: [
            { $match: { topic: { $ne: "Unknown" } } },
            { $group: { _id: "$topic", count: { $sum: 1 } } },
            { $sort: { count: -1 } },
            { $limit: 1 }
          ]
        }
      }
    ];

    const result = await Data.aggregate(pipeline);
    
    const metrics = result[0];
    const averages = metrics.avgMetrics[0] || { avgIntensity: 0, avgLikelihood: 0, avgRelevance: 0 };
    const topRegion = metrics.topRegion[0]?._id || "N/A";
    const topTopic = metrics.topTopic[0]?._id || "N/A";

    return NextResponse.json({
      totalRecords,
      avgIntensity: Number(averages.avgIntensity.toFixed(2)),
      avgLikelihood: Number(averages.avgLikelihood.toFixed(2)),
      avgRelevance: Number(averages.avgRelevance.toFixed(2)),
      topRegion,
      topTopic
    });
  } catch (error) {
    console.error('Failed to fetch KPIs:', error);
    return NextResponse.json({ error: 'Failed to fetch KPIs' }, { status: 500 });
  }
}
