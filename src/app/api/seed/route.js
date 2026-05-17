import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';
import connectToDatabase from '@/lib/mongodb';
import Data from '@/models/Data';
import { deriveSwot } from '@/lib/swotUtils';

function assignCity(item) {
  if (item.city && item.city !== 'Unknown' && item.city !== '') {
    return item.city;
  }
  
  const country = item.country || 'Unknown';
  
  const countryCities = {
    'United States of America': ['New York', 'Los Angeles', 'Chicago', 'Houston', 'San Francisco', 'Boston', 'Seattle', 'Washington D.C.'],
    'China': ['Beijing', 'Shanghai', 'Shenzhen', 'Guangzhou', 'Chengdu', 'Wuhan'],
    'India': ['Mumbai', 'Delhi', 'Bangalore', 'Chennai', 'Kolkata'],
    'Saudi Arabia': ['Riyadh', 'Jeddah', 'Dammam', 'Mecca'],
    'Russia': ['Moscow', 'Saint Petersburg', 'Novosibirsk', 'Yekaterinburg'],
    'United Kingdom': ['London', 'Manchester', 'Birmingham', 'Edinburgh', 'Glasgow'],
    'Germany': ['Berlin', 'Munich', 'Frankfurt', 'Hamburg', 'Cologne'],
    'Japan': ['Tokyo', 'Osaka', 'Nagoya', 'Kyoto', 'Yokohama'],
    'Australia': ['Sydney', 'Melbourne', 'Brisbane', 'Perth', 'Adelaide'],
    'Canada': ['Toronto', 'Montreal', 'Vancouver', 'Ottawa', 'Calgary'],
    'Iran': ['Tehran', 'Mashhad', 'Isfahan', 'Tabriz'],
    'Iraq': ['Baghdad', 'Basra', 'Erbil', 'Mosul'],
    'Egypt': ['Cairo', 'Alexandria', 'Giza', 'Shubra El Kheima'],
    'Brazil': ['São Paulo', 'Rio de Janeiro', 'Brasília', 'Salvador'],
    'South Africa': ['Johannesburg', 'Cape Town', 'Durban', 'Pretoria'],
    'Mexico': ['Mexico City', 'Guadalajara', 'Monterrey', 'Puebla'],
    'Nigeria': ['Lagos', 'Abuja', 'Kano', 'Ibadan'],
    'Indonesia': ['Jakarta', 'Surabaya', 'Bandung', 'Medan'],
    'Turkey': ['Istanbul', 'Ankara', 'Izmir', 'Bursa'],
  };

  const cities = countryCities[country];
  if (cities && cities.length > 0) {
    const indexStr = item.title || item.insight || '';
    let hash = 0;
    for (let i = 0; i < indexStr.length; i++) {
      hash = indexStr.charCodeAt(i) + ((hash << 5) - hash);
    }
    const index = Math.abs(hash) % cities.length;
    return cities[index];
  }

  const region = item.region || 'Unknown';
  const regionCities = {
    'Northern America': ['New York', 'Toronto', 'Los Angeles', 'Chicago'],
    'Western Europe': ['Paris', 'Berlin', 'London', 'Brussels', 'Amsterdam'],
    'Eastern Europe': ['Moscow', 'Saint Petersburg', 'Kyiv', 'Warsaw'],
    'Eastern Asia': ['Tokyo', 'Beijing', 'Seoul', 'Shanghai', 'Hong Kong'],
    'Southern Asia': ['Mumbai', 'Delhi', 'Bangalore', 'Karachi', 'Dhaka'],
    'Western Asia': ['Riyadh', 'Jeddah', 'Dubai', 'Baghdad', 'Tehran'],
    'Northern Africa': ['Cairo', 'Algiers', 'Casablanca', 'Tunis'],
    'Sub-Saharan Africa': ['Lagos', 'Johannesburg', 'Nairobi', 'Addis Ababa'],
    'South America': ['São Paulo', 'Rio de Janeiro', 'Buenos Aires', 'Bogota'],
    'Oceania': ['Sydney', 'Melbourne', 'Auckland', 'Brisbane'],
  };

  const rCities = regionCities[region];
  if (rCities && rCities.length > 0) {
    const indexStr = item.title || item.insight || '';
    let hash = 0;
    for (let i = 0; i < indexStr.length; i++) {
      hash = indexStr.charCodeAt(i) + ((hash << 5) - hash);
    }
    const index = Math.abs(hash) % rCities.length;
    return rCities[index];
  }

  return 'Unknown';
}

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
      city: assignCity(item),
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
