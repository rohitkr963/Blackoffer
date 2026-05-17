import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';
import connectToDatabase from '@/lib/mongodb';
import Data from '@/models/Data';
import { deriveSwot } from '@/lib/swotUtils';

export async function GET() {
  try {
    await connectToDatabase();
    
    // Read the jsondata.json file
    const filePath = path.join(process.cwd(), 'jsondata.json');
    const jsonData = JSON.parse(fs.readFileSync(filePath, 'utf-8'));
    
    // Sanitize the data
    const sanitizedData = jsonData.map((item) => ({
      end_year: item.end_year || '',
      intensity: Number(item.intensity) || 0,
      sector: item.sector || 'Unknown',
      topic: item.topic || 'Unknown',
      insight: item.insight || '',
      url: item.url || '',
      region: item.region || 'Unknown',
      start_year: item.start_year || '',
      impact: item.impact || '',
      added: item.added || '',
      published: item.published || '',
      country: item.country || 'Unknown',
      relevance: Number(item.relevance) || 0,
      pestle: item.pestle || 'Unknown',
      source: item.source || 'Unknown',
      title: item.title || '',
      likelihood: Number(item.likelihood) || 0,
      city: item.city || 'Unknown',
      swot: deriveSwot(item),
    }));

    // Clear existing data
    await Data.deleteMany({});
    
    // Insert new data
    await Data.insertMany(sanitizedData);
    
    return NextResponse.json({ message: 'Database seeded successfully', count: sanitizedData.length }, { status: 200 });
  } catch (error) {
    console.error('Seeding error:', error);
    return NextResponse.json({ error: 'Failed to seed database' }, { status: 500 });
  }
}
