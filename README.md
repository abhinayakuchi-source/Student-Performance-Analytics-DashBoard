# Student Performance Analytics Dashboard

An interactive data analytics project that transforms student performance records stored in MongoDB into meaningful insights using Python, Pandas and Microsoft Power BI.

The project demonstrates an end-to-end analytics workflow, covering database connectivity, data extraction, data handling, and interactive dashboard development.

[![Python](https://img.shields.io/badge/Python-3.11-blue?logo=python&logoColor=white)](https://www.python.org/)
[![MongoDB](https://img.shields.io/badge/Database-MongoDB-green?logo=mongodb&logoColor=white)](https://www.mongodb.com/)
[![Power BI](https://img.shields.io/badge/Visualization-Power%20BI-yellow?logo=powerbi&logoColor=black)](https://powerbi.microsoft.com/)
[![Pandas](https://img.shields.io/badge/Data%20Processing-Pandas-150458?logo=pandas&logoColor=white)](https://pandas.pydata.org/)

---

## Project Overview

The Student Performance Analytics Dashboard is designed to organize and analyze academic performance data through a structured data processing and visualization workflow.

MongoDB stores the student records, Python connects to the database using PyMongo, Pandas handles the extracted data, and Power BI presents the results through interactive visualizations.

The dashboard helps explore student marks, compare course performance, understand grade distribution, and examine individual student records.

## Project Objectives

- Connect Python applications to MongoDB.
- Retrieve student records using PyMongo.
- Process and organize data using Pandas.
- Export structured data for Power BI.
- Develop interactive dashboards and performance indicators.
- Analyze academic performance across courses and students.
- Present insights through clear visualizations and filters.

## Technology Stack

| Technology | Purpose |
|---|---|
| Python 3.11 | Database connectivity and data processing |
| MongoDB | Student record storage |
| PyMongo | MongoDB connection and data retrieval |
| Pandas | Data manipulation and preparation |
| CSV | Data exchange between Python and Power BI |
| Microsoft Power BI | Interactive dashboard development |
| DAX | Measures and calculated columns |
| Git & GitHub | Version control and project documentation |

## End-to-End Workflow

```text
        MongoDB Database
               |
               v
        Python Application
               |
               v
        PyMongo Connection
               |
               v
        Retrieve Student Data
               |
               v
          Pandas
      Data Processing
               |
               v
          CSV Export
               |
               v
        Microsoft Power BI
               |
               v
     Interactive Dashboard
               |
               v
       Student Performance
            Insights
```

## Dashboard Features

### 1. Key Performance Indicators

The dashboard includes KPI cards to summarize student performance:

- Total Students
- Average Marks
- Highest Marks
- Lowest Marks
- Pass Students
- Failed Students
- Top Performer
- Top Performer Marks

### 2. Data Visualizations

**Grade Distribution**

A donut chart that displays the distribution of students across calculated grade categories.

**Average Marks by Course**

A clustered column chart that compares average student marks across courses.

### 3. Interactive Slicers

The dashboard includes interactive filters:

- Course Filter – Filter students by course.
- City Filter – Explore student records by city.
- Marks Range Filter – Filter records within a selected marks range.

These slicers help users explore different subsets of the student dataset.

### 4. Student Details and Drill-through

A separate Student Details report page provides individual student information.

The detail page includes:

- Student Name
- Student ID
- Course
- City
- Marks
- Grade

Drill-through navigation allows users to move from the main report to an individual student's details. A Back button provides navigation to the previous report page.

## Data Model and Sample Dataset

The project currently uses six illustrative student records.

| Student | Course | City | Marks |
|---|---|---|---:|
| Ravi | Java | Chennai | 85 |
| Priya | Python | Bangalore | 90 |
| Rahul | Java | Hyderabad | 75 |
| Sneha | Python | Chennai | 95 |
| Ananya | Data Science | Nellore | 88 |
| Arun | Java | Chennai | 80 |

**Note:** These records are sample learning data used to demonstrate database connectivity, data processing and dashboard development. They should not be interpreted as a large-scale institutional dataset.

## Data Transformation and Calculations

The Power BI report uses DAX measures and a calculated column for analytical reporting.

Examples include:

- Average Marks
- Highest Marks
- Lowest Marks
- Pass Students
- Failed Students
- Pass Percentage
- Top Performer
- Top Performer Marks
- Grade Distribution

The current pass threshold is 35 marks.

The calculated grade categories use the following illustrative thresholds:

| Marks | Grade |
|---|---|
| 90 and above | A |
| 80–89 | B |
| 70–79 | C |
| 60–69 | D |
| Below 60 | E |

These grading thresholds are project-defined examples, not official institutional grading rules.

## Repository Structure

```text
SheBuilds-Student-Performance-Analytic/
│
├── 07-Power-BI-Analytics/
│   ├── Student-Performance-Dashboard-GitBackup.pbix
│   └── Student-Performance-Dashboard-GitBackup.pdf
│
├── documentation/
│   ├── Project-Overview.md
│   ├── Data-Dictionary.md
│   └── Methodology.md
│
├── screenshots/
│   └── student-performance-dashboard.png
│
├── requirements.txt
└── README.md
```

*The structure above highlights the main project deliverables and documentation.*

## Installation and Setup

### Prerequisites

- Python 3.11
- MongoDB
- Microsoft Power BI Desktop
- Visual Studio Code (recommended)
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/abhinayakuchi-source/SheBuilds-Student-Performance-Analytic.git
```

### 2. Navigate to the Project

```bash
cd SheBuilds-Student-Performance-Analytic
```

### 3. Install Python Dependencies

```bash
python -m pip install -r requirements.txt
```

### 4. Configure MongoDB

Ensure MongoDB is running and the student collection is available.

Update the MongoDB connection configuration in the Python connection script if necessary.

### 5. Run the Data Processing Workflow

Run the Python scripts included in the project to connect to MongoDB, retrieve student records and prepare the data for analysis.

### 6. Open the Power BI Dashboard

Open:

`07-Power-BI-Analytics/Student-Performance-Dashboard-GitBackup.pbix`

Explore the report pages, KPI cards, charts and interactive slicers.

## Dashboard Preview

![Student Performance Analytics Dashboard](screenshots/student-performance-dashboard.png)

## Project Documentation

Detailed project documentation is available in the `documentation` folder:

- [Project Overview](documentation/Project-Overview.md)
- [Data Dictionary](documentation/Data-Dictionary.md)
- [Methodology](documentation/Methodology.md)

## Learning Outcomes

Through this project, I gained practical experience in:

- Connecting Python applications with MongoDB.
- Retrieving database records using PyMongo.
- Processing structured data using Pandas.
- Understanding data exchange through CSV files.
- Developing Power BI dashboards.
- Creating DAX measures and calculated columns.
- Designing interactive slicers and drill-through navigation.
- Organizing analytics projects with Git and GitHub.

## Current Scope and Limitations

- The current demonstration uses six illustrative student records.
- The dashboard analyzes the available records and does not implement predictive machine learning.
- The Power BI report uses an exported dataset; automatic live database synchronization is not currently implemented.
- Grade boundaries and pass criteria are illustrative project assumptions.

## Future Enhancements

- Expand the dataset with more student records.
- Automate the MongoDB-to-Power BI data refresh workflow.
- Add additional course-wise and city-wise performance analysis.
- Introduce more advanced DAX calculations.
- Improve report navigation and dynamic titles.
- Explore predictive analytics when sufficient validated data becomes available.

## Author

**Abhinaya Kuchi**

B.Tech – Artificial Intelligence and Data Science  
Prathyusha Engineering College

- GitHub: [abhinayakuchi-source](https://github.com/abhinayakuchi-source)
- LinkedIn: [Abhinaya Kuchi](https://www.linkedin.com/in/abhinaya-kuchi-b5823b337/)

---

If you find this project useful, consider giving the repository a ⭐.

**Thank you for visiting!**
