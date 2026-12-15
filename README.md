# Student Performance Analytics – MongoDB, Python & Power BI

An end-to-end database management and data analytics project demonstrating practical MongoDB operations, JavaScript-based database exercises, Python-driven data processing, and interactive business intelligence reporting using Microsoft Power BI.

The project combines hands-on database concepts with an academic performance analytics workflow to demonstrate how structured data can be stored, queried, validated, transformed, analyzed, and presented through interactive dashboards.


[![Python](https://img.shields.io/badge/Python-3.11-blue?logo=python&logoColor=white)](https://www.python.org/)
[![MongoDB](https://img.shields.io/badge/Database-MongoDB-green?logo=mongodb&logoColor=white)](https://www.mongodb.com/)
[![Power BI](https://img.shields.io/badge/Visualization-Power%20BI-yellow?logo=powerbi&logoColor=black)](https://powerbi.microsoft.com/)
[![Pandas](https://img.shields.io/badge/Data%20Processing-Pandas-150458?logo=pandas&logoColor=white)](https://pandas.pydata.org/)

---

## Project Overview

This project is organized into two major components:

**1. MongoDB Database Management and Practical Exercises**

A structured collection of MongoDB exercises covering database operations, query operators, data quality management, aggregation pipelines, indexing, and query analysis using JavaScript.

**2. Student Performance Analytics**

An end-to-end analytics workflow that retrieves student records from MongoDB using Python and PyMongo, processes the data using Pandas, and presents academic performance insights through an interactive Power BI dashboard.

The project demonstrates the relationship between database management, data preparation, analytical calculations, and data visualization.

---

## Project Objectives

- Understand practical MongoDB database management and querying.
- Implement CRUD operations and advanced query techniques.
- Explore data validation, duplicate detection, and data quality checks.
- Apply MongoDB aggregation pipelines for structured data analysis.
- Understand indexing and query execution concepts.
- Establish Python connectivity with MongoDB using PyMongo.
- Extract and transform student records using Pandas.
- Develop an interactive Power BI dashboard.
- Create analytical measures and performance indicators using DAX.
- Convert student data into meaningful academic performance insights.

---

## Technology Stack

| Category | Technologies |
|---|---|
| Database | MongoDB |
| Programming Languages | JavaScript, Python |
| Database Connectivity | PyMongo |
| Data Processing | Pandas |
| Data Visualization | Microsoft Power BI |
| Analytical Expressions | DAX |
| Development Environment | Visual Studio Code |
| Version Control | Git and GitHub |

---

# Component 1: MongoDB Database Management

This component focuses on practical database operations and query development using MongoDB and JavaScript.

### 1. CRUD Operations

Implementation and understanding of the fundamental database operations:

- Create – Insert documents into collections.
- Read – Retrieve documents using queries.
- Update – Modify existing documents.
- Delete – Remove selected documents.

These operations establish the foundation for interacting with document-oriented databases.

### 2. Query Operators

Exploration of MongoDB query capabilities, including:

- Comparison operators.
- Logical query conditions.
- Field-based filtering.
- Query expressions.
- Conditional document retrieval.

These techniques help retrieve specific records based on defined criteria.

### 3. Data Cleaning and Quality Management

Practical exercises covering:

- Data quality setup and validation.
- Identification of inconsistent records.
- Duplicate record detection.
- Duplicate removal.
- Unique index creation.
- Schema validation.
- Valid and invalid document insertion.

This component demonstrates how database constraints and validation rules can improve data consistency and reliability.

### 4. Aggregation Framework

Exploration of MongoDB's aggregation pipeline for processing and analyzing documents.

Concepts covered:

| Stage / Concept | Purpose |
|---|---|
| `$match` | Filter documents |
| `$group` | Group records and calculate aggregates |
| `$project` | Reshape and select fields |
| `$sort` | Sort query results |
| `$limit` | Restrict the number of results |
| `$count` | Count matching documents |
| `$unwind` | Deconstruct array fields |
| `$lookup` | Combine related collection data |
| `$addFields` | Add computed fields |
| `$set` | Add or modify document fields |
| `$skip` | Skip a specified number of documents |
| `$facet` | Run multiple aggregation pipelines |

Additional concepts include conditional expressions, indexing, compound indexes, pagination, and query execution analysis.

### 5. Indexing and Query Analysis

Practical exploration of:

- Index creation and removal.
- Unique indexes.
- Compound indexes.
- Index inspection.
- Query execution plans.
- Query performance analysis using `explain()`.

The objective is to understand how indexes support efficient document retrieval and how query execution can be examined.

---

# Component 2: Student Performance Analytics

This component demonstrates an end-to-end data analytics workflow using MongoDB, Python, Pandas, and Microsoft Power BI.

## 1. Data Source

Student academic records are stored in a MongoDB database.

**Database:** `college`

**Collection:** `aggregation_students`

The dataset contains six illustrative student records with fields such as:

- Student name
- Course
- City
- Marks

The records are used to demonstrate student-level analysis and dashboard development.

## 2. MongoDB and Python Integration

Python is connected to MongoDB through the PyMongo library.

The integration process involves:

1. Establishing a MongoDB client connection.
2. Verifying database connectivity.
3. Accessing the required database and collection.
4. Retrieving student documents.
5. Converting retrieved records into a Pandas DataFrame.
6. Preparing the extracted data for further processing.

This provides a programmatic approach to accessing document-based data from Python.

## 3. Data Processing with Pandas

Pandas is used to structure and prepare the retrieved student records.

The processing workflow includes:

- Loading MongoDB records into a DataFrame.
- Organizing student attributes into tabular form.
- Preparing data for analytical reporting.
- Exporting the processed records into CSV format.

The CSV output serves as the data source for the Power BI dashboard.

## 4. Power BI Dashboard Development

An interactive Student Performance Analytics dashboard was developed using Microsoft Power BI.

### Key Performance Indicators (KPIs)

The dashboard includes performance indicators such as:

| KPI | Description |
|---|---|
| Total Students | Number of student records |
| Average Marks | Average academic marks |
| Highest Marks | Maximum marks recorded |
| Lowest Marks | Minimum marks recorded |
| Pass Percentage | Percentage of students meeting the selected pass threshold |
| Pass Students | Number of students meeting the pass threshold |
| Failed Students | Number of students below the pass threshold |
| Top Performer | Student with the highest recorded marks |

### Academic Performance Analysis

**Grade Distribution**

A donut chart visualizes the distribution of students across performance grades.

The dashboard uses the following illustrative grade classification:

| Marks Range | Grade |
|---|---|
| 90 and above | A |
| 80–89 | B |
| 70–79 | C |
| 60–69 | D |
| Below 60 | E |

**Course-wise Performance**

A clustered column chart compares average marks across different courses, helping explore differences in academic performance.

### Interactive Filtering

The dashboard incorporates interactive slicers to support dynamic analysis:

- Course filter
- City filter
- Marks range filter

These filters allow users to explore the available student records from different analytical perspectives.

### Student Details Page

A separate Student Details page provides a tabular view of individual student records, including:

- Student name
- Student ID
- Course
- City
- Marks
- Grade

This page supports detailed examination of the available student information.

---

## End-to-End Data Workflow

The analytics component follows this sequence:

```text
          MongoDB
             |
             v
       Student Records
             |
             v
       Python + PyMongo
             |
             v
        Data Extraction
             |
             v
       Pandas Processing
             |
             v
        CSV Export
             |
             v
        Microsoft Power BI
             |
             v
       DAX Calculations
             |
             v
     Interactive Dashboard
             |
             v
      Academic Insights
```

The JavaScript-based MongoDB exercises form a separate practical learning component and complement the database concepts used in the analytics workflow.

---

## Repository Structure

The repository is organized into topic-based directories.

```text
SheBuilds-MongoDB-Data-Analytics/
│
├── 02-CRUD-Operations/
│
├── 03-Query-Operators/
│
├── 04-Data-Cleaning/
│
├── 05-Aggregation-Framework/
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
└── requirements.txt
```

*This is a selected project structure showing the main documented components.*

---

## Installation and Setup

### Prerequisites

Install the following tools:

- Python 3.11 or compatible version
- MongoDB Community Server
- MongoDB Shell
- Visual Studio Code
- Microsoft Power BI Desktop
- Git

### Step 1: Clone the Repository

```bash
git clone https://github.com/abhinayakuchi-source/SheBuilds-Student-Performance-Analytic.git
```

### Step 2: Navigate to the Project

```bash
cd SheBuilds-MongoDB-Data-Analytics
```

### Step 3: Install Python Dependencies

```bash
python -m pip install -r requirements.txt
```

### Step 4: Start MongoDB

Ensure your MongoDB server is running and the required database and collection are available.

### Step 5: Execute the MongoDB Exercises

Explore the JavaScript scripts in the respective topic folders using the appropriate MongoDB execution environment.

### Step 6: Run the Python Analytics Workflow

Execute the Python connectivity and data-processing scripts in the project to retrieve student records, process them, and generate the CSV data source.

### Step 7: Open the Power BI Dashboard

Open the PBIX file inside:

`07-Power-BI-Analytics/`

Refresh or load the prepared data source as required by your local setup.

---

## Analytical Methodology

The analytics workflow follows a structured sequence:

1. **Data Acquisition:** Retrieve student records from MongoDB.
2. **Data Integration:** Establish database connectivity using Python and PyMongo.
3. **Data Preparation:** Organize the retrieved records using Pandas.
4. **Data Export:** Export the prepared dataset into CSV format.
5. **Data Modeling:** Use the student data in Power BI.
6. **Metric Development:** Define calculated measures using DAX.
7. **Visualization:** Present KPIs, grade distribution, and course-wise performance.
8. **Interactive Analysis:** Use slicers to explore records by course, city, and marks range.

---

## Business and Analytical Value

Although this is an academic dataset, the workflow demonstrates practical data analytics capabilities:

- Transforming document-oriented records into structured analytical data.
- Understanding database-level data quality and validation.
- Preparing data for business intelligence reporting.
- Converting raw academic records into measurable KPIs.
- Comparing performance across courses.
- Supporting interactive data exploration.
- Presenting detailed student-level information through dashboards.

---

## Project Limitations

- The analytics dashboard currently uses six illustrative student records.
- The dataset is intended for demonstrating the analytics workflow and is not a large-scale institutional dataset.
- The Power BI workflow uses an exported CSV rather than a continuously connected live MongoDB data source.
- Grade boundaries and the pass threshold of 35 are project-defined assumptions, not verified institutional grading policies.
- Dashboard findings should not be interpreted as statistically representative conclusions about a real student population.

---

## Future Enhancements

Potential improvements include:

- Integrating larger and more representative student datasets.
- Automating the MongoDB-to-Power BI data refresh workflow.
- Developing more advanced student performance indicators.
- Adding trend analysis across semesters.
- Introducing predictive analytics after collecting sufficient historical data.
- Improving dashboard navigation and student-level drill-through analysis.
- Implementing automated data quality reporting.

---

## Documentation

Detailed supporting documentation:

- [Project Overview](documentation/Project-Overview.md)
- [Data Dictionary](documentation/Data-Dictionary.md)
- [Methodology](documentation/Methodology.md)

## Dashboard Preview

![Student Performance Analytics Dashboard](screenshots/student-performance-dashboard.png)

## Skills Demonstrated

- MongoDB Database Management
- JavaScript Programming
- Python Programming
- Database Connectivity with PyMongo
- Data Processing with Pandas
- Data Cleaning Concepts
- Aggregation Pipelines
- Data Analysis
- DAX
- Microsoft Power BI
- Data Visualization
- Business Intelligence

---

## Author

**Abhinaya Kuchi**

B.Tech – Artificial Intelligence and Data Science

GitHub: [abhinayakuchi-source](https://github.com/abhinayakuchi-source)

LinkedIn: [Abhinaya Kuchi](https://www.linkedin.com/in/abhinaya-kuchi-b5823b337/)

---

If you find this project useful, consider giving the repository a star!

This project was developed as a practical learning experience in database management, data analytics, and business intelligence.
