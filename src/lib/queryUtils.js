export function buildQuery(searchParams) {
  const query = {};

  const filters = [
    'end_year',
    'start_year',
    'topic',
    'sector',
    'region',
    'pestle',
    'swot',
    'source',
    'country',
    'city',
  ];

  filters.forEach((filter) => {
    const value = searchParams.get(filter);
    if (value && value !== 'All' && value !== '') {
      query[filter] = value;
    }
  });

  const search = searchParams.get('q')?.trim();
  if (search) {
    const escaped = search.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const regex = new RegExp(escaped, 'i');
    query.$or = [
      { title: regex },
      { insight: regex },
      { topic: regex },
      { country: regex },
      { sector: regex },
    ];
  }

  return query;
}
