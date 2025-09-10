# INGRES GIS Clone - React Application

A comprehensive React.js clone of the INGRES GIS (India Groundwater Resource Estimation System) website, featuring interactive mapping, data visualization, and groundwater resource analysis.

## Features

### 🗺️ Interactive GIS Mapping
- **Leaflet-based mapping system** with OpenStreetMap and satellite layers
- **Color-coded state visualization** based on groundwater assessment categories
- **Interactive state markers** with detailed popup information
- **Category filtering** and map navigation controls
- **Responsive design** for desktop and mobile devices

### 📊 Management Information System (MIS)
- **Comprehensive data tables** with sorting and filtering capabilities
- **State-wise groundwater statistics** including rainfall, recharge, and extraction data
- **Assessment category distribution** with percentage calculations
- **Export functionality** for reports and data analysis
- **Component-wise analysis** (Command, Non-Command, Poor Quality areas)

### 📈 Advanced Analytics
- **Multiple analysis views**: Overview, Trends, State Comparison, Category Analysis
- **Interactive charts and graphs** using Recharts library
- **Trend analysis** comparing data across assessment years
- **Performance matrix** with sustainability scores and risk levels
- **Key insights and recommendations** based on data patterns

### 🏛️ Government-Grade Interface
- **Official government styling** with proper branding and colors
- **CGWB and IIT-H collaboration acknowledgment**
- **GEC-2015 methodology compliance**
- **Professional data presentation** following government standards

## Technology Stack

- **Frontend**: React 18.2.0
- **Mapping**: Leaflet 1.9.4 + React-Leaflet 4.2.1
- **Charts**: Recharts 2.8.0
- **Styling**: CSS3 with responsive design
- **Routing**: React Router DOM 6.3.0
- **Icons**: React Icons 4.10.1

## Assessment Categories

The system implements the official INGRES GIS classification:

1. **Safe** (SoE < 70%) - 4,322 units - Sustainable extraction
2. **Semi-Critical** (SoE 70-90%) - 734 units - Requires monitoring
3. **Critical** (SoE 90-100%) - 198 units - High extraction stress
4. **Over-Exploited** (SoE > 100%) - 714 units - Unsustainable extraction
5. **Saline** - 89 units - Poor water quality areas
6. **Hilly Area/No Data** - Areas with insufficient assessment data

## Data Structure

### National Statistics (2024-25)
- **Total Assessment Units**: 6,057
- **Annual Extractable Resources**: 381.65 BCM
- **Total Ground Water Extraction**: 238.45 BCM
- **Average Rainfall**: 1,068.72 mm
- **Ground Water Recharge**: 421.16 BCM
- **Natural Discharges**: 37.69 BCM

### State Coverage
Currently includes detailed data for major states:
- Uttar Pradesh (820 assessment units)
- Maharashtra (355 assessment units)
- Rajasthan (295 assessment units)
- Punjab (138 assessment units)
- Haryana (119 assessment units)

## Installation & Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd ingres-gis-clone
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open in browser**
   Navigate to `http://localhost:3000`

## Project Structure

```
src/
├── components/
│   ├── Dashboard/
│   │   ├── MainDashboard.js      # Main dashboard container
│   │   ├── StatsDashboard.js     # National statistics display
│   │   └── ViewSelector.js       # View switching controls
│   ├── Header/
│   │   └── Header.js             # Government header with branding
│   ├── Map/
│   │   ├── MapControls.js        # Map filtering and navigation
│   │   └── MapLegend.js          # Assessment category legend
│   └── Views/
│       ├── GISView.js            # Interactive mapping interface
│       ├── MISView.js            # Tabular data presentation
│       └── AnalysisView.js       # Advanced analytics and charts
├── data/
│   └── sampleData.js             # Groundwater assessment data
├── App.js                        # Main application component
└── index.js                      # Application entry point
```

## Key Components

### GIS View Features
- Interactive map with state-level groundwater data
- Color-coded markers based on assessment categories
- Detailed state information popups
- Category filtering and map layer controls
- Responsive sidebar with legend and state details

### MIS View Features
- Sortable and filterable data tables
- State-wise groundwater statistics
- Category distribution analysis
- Export capabilities for data and reports
- Component-wise data breakdown

### Analysis View Features
- Overview analysis with comparative charts
- Trend analysis across assessment years
- State performance comparison matrix
- Category-wise deep dive analysis
- Sustainability scoring and risk assessment

## Data Sources & Methodology

This application implements the **GEC-2015 (Ground Water Resource Estimation Committee-2015)** methodology as specified by the Central Ground Water Board (CGWB), Government of India.

### Assessment Parameters
- **Stage of Extraction (SoE)**: Primary classification metric
- **Annual Extractable Ground Water Resources**: Measured in BCM
- **Ground Water Recharge**: Annual recharge calculations
- **Ground Water Extraction**: Total extraction for all uses
- **Natural Discharges**: Discharge from aquifers
- **Rainfall Data**: Annual precipitation measurements

## Responsive Design

The application is fully responsive and optimized for:
- **Desktop**: Full-featured interface with side-by-side layouts
- **Tablet**: Adapted layouts with stacked components
- **Mobile**: Optimized for touch interaction with collapsible sections

## Government Compliance

This application follows Indian government web standards:
- **Accessibility**: WCAG 2.1 compliant design
- **Security**: No hardcoded sensitive data
- **Performance**: Optimized loading and rendering
- **Branding**: Official government color schemes and typography

## Future Enhancements

- **Real-time data integration** with CGWB APIs
- **Multi-language support** for regional languages
- **Advanced filtering** by districts and blocks
- **PDF report generation** with official templates
- **User authentication** for restricted data access
- **Mobile app version** for field data collection

## Contributing

This project serves as a comprehensive demonstration of modern web development techniques applied to government data visualization and analysis systems.

## License

This project is created for educational and demonstration purposes, showcasing the capabilities of modern React.js development for government data systems.

---

**Developed in collaboration with the spirit of CGWB and IIT-Hyderabad partnership**
**Powered by modern web technologies for sustainable groundwater management**
