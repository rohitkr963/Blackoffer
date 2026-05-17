import { NextResponse } from 'next/server';
import connectToDatabase from '@/lib/mongodb';
import Data from '@/models/Data';

export async function GET() {
  try {
    await connectToDatabase();

    const [
      end_years,
      start_years,
      topics,
      sectors,
      regions,
      pestles,
      swots,
      sources,
      countries,
      cities,
    ] = await Promise.all([
      Data.distinct('end_year', { end_year: { $ne: '' } }),
      Data.distinct('start_year', { start_year: { $ne: '' } }),
      Data.distinct('topic', { topic: { $ne: 'Unknown' } }),
      Data.distinct('sector', { sector: { $ne: 'Unknown' } }),
      Data.distinct('region', { region: { $ne: 'Unknown' } }),
      Data.distinct('pestle', { pestle: { $ne: 'Unknown' } }),
      Data.distinct('swot', { swot: { $ne: 'Unknown' } }),
      Data.distinct('source', { source: { $ne: 'Unknown' } }),
      Data.distinct('country', { country: { $ne: 'Unknown' } }),
      Data.distinct('city', { city: { $ne: 'Unknown' } }),
    ]);

    const sortAlpha = (arr) => arr.sort((a, b) => String(a).localeCompare(String(b)));
    const sortNumeric = (arr) =>
      arr.sort((a, b) => Number(a) - Number(b) || String(a).localeCompare(String(b)));

    return NextResponse.json({
      end_year: sortNumeric(end_years),
      start_year: sortNumeric(start_years),
      topic: sortAlpha(topics),
      sector: sortAlpha(sectors),
      region: sortAlpha(regions),
      pestle: sortAlpha(pestles),
      swot: sortAlpha(swots),
      source: sortAlpha(sources),
      country: sortAlpha(countries),
      city: sortAlpha(cities),
    });
  } catch (error) {
    console.error('Failed to fetch filters:', error);
    return NextResponse.json({ error: 'Failed to fetch filters' }, { status: 500 });
  }
}
