# Job Application Tracker 📋

A modern, beautiful web application to manage and track your job search journey. Keep track of applications, interview stages, and analyze your job search performance with comprehensive analytics.

## ✨ Features

- **Job Application Management**: Add, edit, and delete job applications
- **Search & Filter**: Quickly find applications by company, position, or location
- **Advanced Sorting**: Sort by date, company name (A-Z), location, or salary amount
- **Job Posting Links**: Paste and save URLs to original job postings for quick access
- **Interview Stage Tracking**: Track applications through various stages (Applied, Phone Screen, Technical Interview, Onsite Interview, Offer, Rejected, Withdrawn)
- **Comprehensive Analytics**: 
  - Total applications count
  - Response rate calculation
  - Offer and rejection rates
  - Status distribution charts
  - Top companies analysis
- **Local Storage**: All data persists locally in your browser
- **Modern UI**: Beautiful, responsive design with TailwindCSS
- **Rich Visualizations**: Interactive charts using Recharts

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone or navigate to the project directory:
```bash
cd job-tracker
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

## 🛠️ Tech Stack

- **React** - UI library
- **Vite** - Build tool and dev server
- **TailwindCSS** - Styling
- **Lucide React** - Icons
- **Recharts** - Data visualization
- **date-fns** - Date formatting

## 📱 Usage

### Adding a Job Application

1. Click the "Add Application" button in the header
2. Fill in the job details:
   - Company name (required)
   - Position (required)
   - Location (optional)
   - Salary range (optional)
   - Job Posting URL (optional) - Paste the link to the job posting
   - Application status
   - Applied date
   - Notes
3. Click "Add Application" to save

### Editing an Application

- Click the edit (pencil) icon on any job card
- Update the information
- Click "Update Application" to save changes

### Searching for Applications

- Use the search bar at the top of the Applications tab
- Type any keyword to filter by company name, position, or location
- The results update in real-time as you type
- Click the X button to clear the search
- The search shows how many applications match your query

### Sorting Applications

- Use the "Sort By" dropdown to organize your applications:
  - **Newest First** - Most recently applied (default)
  - **Oldest First** - Earliest applications first
  - **Company (A-Z)** - Alphabetical by company name
  - **Company (Z-A)** - Reverse alphabetical by company
  - **Location (A-Z)** - Alphabetical by location
  - **Location (Z-A)** - Reverse alphabetical by location
  - **Salary (High to Low)** - Sort by salary amount (descending)
  - **Salary (Low to High)** - Sort by salary amount (ascending)

### Viewing Analytics

- Click the "Analytics" tab to view:
  - Total applications
  - Applications in progress
  - Offers received
  - Rejections count
  - Status distribution pie chart
  - Top companies bar chart
  - Detailed breakdown with progress bars

## 🎨 Application Statuses

- **Applied**: Initial application submitted
- **Phone Screen**: Scheduled or completed phone screening
- **Technical Interview**: Technical interview stage
- **Onsite Interview**: On-site or final round interview
- **Offer**: Job offer received
- **Rejected**: Application rejected
- **Withdrawn**: Application withdrawn by you

## 💾 Data Persistence

All data is stored in your browser's local storage, meaning:
- Your data persists between sessions
- No server or account needed
- Data is private and stays on your device
- Clear browser data will remove all applications

## 🤝 Contributing

Feel free to fork this project and make your own modifications!

## 📄 License

MIT License - feel free to use this project for personal or commercial purposes.
