# Premium Analytics Dashboard

A highly scalable, production-grade data visualization dashboard built for enterprise environments. This project showcases advanced data aggregation, premium glassmorphic UI, and interactive data visualization.

![Dashboard Preview](dashboard_preview.png) *(Preview placeholder)*

## Architecture

This project is built using a modern full-stack architecture:

- **Framework**: Next.js 15 (App Router)
- **Database**: MongoDB Atlas
- **ORM/ODM**: Mongoose
- **Styling**: Vanilla CSS with premium glassmorphic variables and dark UI
- **Visualizations**: 
  - Chart.js (react-chartjs-2) for standard robust charts (Line, Bar, Doughnut)
  - D3.js for custom force-directed hierarchical packing (Global Heatmap)
- **Animations**: Framer Motion for page transitions and micro-interactions
- **Icons**: Lucide React

## Key Features

1. **Interactive Data Filtering**: Debounced, multi-select side-bar filtering capabilities interacting with the backend for real-time updates.
2. **Server-Side Aggregations**: Uses MongoDB aggregation pipelines to process complex KPI calculations and data transformations efficiently on the database side.
3. **Automated Insights**: Generates dynamic, AI-like textual insights based on top-performing metrics from the filtered datasets.
4. **Responsive Layout**: Adapts gracefully to all screen sizes, with a dedicated mobile-optimized drawer for filters.

## Local Development

### 1. Requirements
- Node.js 18.x or later
- MongoDB Atlas cluster (or local MongoDB)

### 2. Setup
Clone the repository, then install dependencies:
```bash
npm install
```

### 3. Environment Configuration
Create a `.env.local` file in the root directory and add your MongoDB connection string:
```bash
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/<dbname>?retryWrites=true&w=majority
```

### 4. Database Seeding
To populate the database with the provided JSON dataset (includes derived **SWOT** field):
1. Ensure `jsondata.json` is at the root of the project.
2. Start the development server (`npm run dev`).
3. Navigate to `http://localhost:3000/api/seed` in your browser. Wait for the success response.
4. **Re-run seed** after pulling updates so SWOT and filters stay in sync.

### 5. Running the Application
Start the Next.js development server:
```bash
npm run dev
```
Navigate to `http://localhost:3000` to view the dashboard.

## API Documentation

- `/api/filters` - Retrieves unique possible values for all filter categories.
- `/api/dashboard/kpis` - Calculates aggregated KPI metrics (Intensity, Relevance, Likelihood) and top-performing elements based on current filters.
- `/api/dashboard/insights` - Generates dynamic textual insights.
- `/api/analytics/intensity` - Aggregates average intensity over the end years.
- `/api/analytics/topics` - Aggregates relevance scores per topic.
- `/api/analytics/distribution` - Sector distribution, bubble plot data, and country map inputs.
- `/api/analytics/likelihood` - Average likelihood by end year.
- `/api/analytics/regions` - Regional intensity breakdown.
- `/api/analytics/cities` - City relevance breakdown.
- `/api/analytics/start-year` - Metrics grouped by start year.
- `/api/analytics/swot` - SWOT quadrant distribution.
- `/api/export` - CSV export for the active filter set.

## Deployment

This application is ready to be deployed on Vercel:
1. Push your code to GitHub.
2. Import the project in Vercel.
3. Add `MONGODB_URI` to your Vercel Environment Variables.
4. Deploy!
