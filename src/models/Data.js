import mongoose from 'mongoose';

const DataSchema = new mongoose.Schema({
  end_year: { type: String, default: '' },
  intensity: { type: Number, default: 0 },
  sector: { type: String, default: 'Unknown' },
  topic: { type: String, default: 'Unknown' },
  insight: { type: String, default: '' },
  url: { type: String, default: '' },
  region: { type: String, default: 'Unknown' },
  start_year: { type: String, default: '' },
  impact: { type: String, default: '' },
  added: { type: String, default: '' },
  published: { type: String, default: '' },
  country: { type: String, default: 'Unknown' },
  relevance: { type: Number, default: 0 },
  pestle: { type: String, default: 'Unknown' },
  source: { type: String, default: 'Unknown' },
  title: { type: String, default: '' },
  likelihood: { type: Number, default: 0 },
  city: { type: String, default: 'Unknown' },
  swot: { type: String, default: 'Unknown' },
}, {
  timestamps: true,
});

export default mongoose.models.Data || mongoose.model('Data', DataSchema);
