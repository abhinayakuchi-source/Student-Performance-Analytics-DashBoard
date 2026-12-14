# Student Performance Analytics | MongoDB, Python, Pandas & Power BI

An end-to-end student performance analytics project developed as part of my hands-on learning journey through **She Builds training**. This project demonstrates how MongoDB, Python, Pandas, and Power BI can work together to transform student data into meaningful analytical insights.

---

## About the Project

Student Performance Analytics is a database-driven analytics project focused on exploring, managing, processing, and visualizing student academic records.

Rather than building only a Power BI dashboard, this project covers the complete data analytics workflow — from storing and querying student records in MongoDB to extracting data using Python, analyzing it with Pandas, and presenting insights through an interactive Power BI dashboard.

The project provided practical experience with database operations, data quality, aggregation pipelines, Python database connectivity, data analysis, and business intelligence reporting.

## Project Objectives

- Understand MongoDB database fundamentals and document-based data storage.
- Perform CRUD operations to manage student records.
- Practice MongoDB query operators and aggregation pipelines.
- Identify and handle data quality issues.
- Integrate MongoDB with Python using PyMongo.
- Extract and analyze student records using Pandas.
- Export analytical data into CSV format.
- Develop an interactive Power BI dashboard using DAX.
- Generate meaningful insights into student academic performance.

## Technology Stack

| Technology | Purpose |
|---|---|
| MongoDB | Database management and student data storage |
| MongoDB Compass | Database visualization and management |
| MongoDB Shell | Executing database queries and commands |
| Python | Data extraction and automation |
| PyMongo | Connecting Python with MongoDB |
| Pandas | Data manipulation and analysis |
| Power BI | Interactive dashboards and visualizations |
| DAX | Analytical measures and calculations |
| Git & GitHub | Version control and project documentation |
| VS Code | Development environment |

## Project Architecture

The project follows an end-to-end data analytics workflow:

```text
          STUDENT DATA
                |
                v
          MONGODB DATABASE
                |
       +--------+--------+
       |        |        |
      CRUD   Queries  Aggregation
       |        |        |
       +--------+--------+
                |
                v
          PYTHON + PYMONGO
                |
                v
             PANDAS
                |
       Data Extraction
       Data Processing
       Statistical Analysis
                |
                v
             CSV FILE
                |
                v
             POWER BI
                |
       Data Modeling & DAX
                |
       Interactive Dashboard
                |
                v
       STUDENT PERFORMANCE
             INSIGHTS
```

## Project Modules

### 1. MongoDB Fundamentals

- Established a local MongoDB connection.
- Explored databases and collections.
- Understood documents and fields.
- Practiced basic MongoDB operations.

### 2. CRUD Operations

Practiced the four fundamental database operations:

- Create – Insert student records.
- Read – Retrieve student information.
- Update – Modify existing student records.
- Delete – Remove selected records.

### 3. MongoDB Query Operators

Explored different MongoDB query operators:

- Comparison operators: `$eq`, `$ne`, `$gt`, `$gte`, `$lt`, `$lte`, `$in`, `$nin`.
- Logical operators: `$and`, `$or`, `$not`, `$nor`.
- Element operators: `$exists`, `$type`.
- Evaluation operators: `$regex`, `$expr`, `$mod`.
- Array operators: `$size`.

### 4. Data Cleaning and Validation

Practiced data quality checks and cleaning techniques:

- Identified duplicate student records.
- Detected missing and null values.
- Checked invalid and inconsistent data.
- Removed unnecessary whitespace.
- Standardized text values.
- Converted data types where appropriate.
- Applied MongoDB schema validation.
- Created indexes to support data integrity.

### 5. Aggregation Framework

Used MongoDB aggregation pipelines to analyze student records.

Concepts practiced:

- `$match` – Filter documents.
- `$group` – Group and summarize records.
- `$project` – Select and reshape fields.
- `$sort` – Sort results.
- `$limit` and `$skip` – Control result sets.
- `$count` – Count matching documents.
- `$unwind` – Deconstruct array fields.
- `$lookup` – Join related collections.
- `$addFields` and `$set` – Create calculated fields.
- `$facet` – Run multiple analytical pipelines.
- Conditional expressions – Categorize records.

### 6. Python and MongoDB Integration

Connected Python to MongoDB using PyMongo.

Key activities:

- Established a MongoDB connection using `MongoClient`.
- Verified database connectivity using a ping command.
- Retrieved student documents from MongoDB.
- Loaded records into Pandas DataFrames.
- Calculated student counts and course-wise statistics.
- Exported records into CSV format.

### 7. Power BI Analytics Dashboard

Developed an interactive Student Performance Analytics Dashboard using Power BI.

Dashboard analysis includes:

- Total Students
- Average Marks
- Highest Marks
- Lowest Marks
- High Performers
- Course-wise Average Marks
- Student Performance Ranking
- Top Performing Student
- Performance Category Analysis

Additional dashboard features:

- Interactive course slicer.
- City slicer.
- Performance category slicer.
- Student details table.
- Course-wise performance comparison.
- DAX-based analytical calculations.

## Dashboard Preview

The Power BI dashboard provides an interactive view of student academic performance, enabling users to explore student records and compare course-wise results.

## Dashboard Preview

![Student Performance Analytics Dashboard](screenshots/student-performance-dashboard.png)
Power BI report file:

`07-Power-BI-Analytics/Student-Performance-Dashboard.pbix`

## Key Analytical Measures

The following DAX measures were developed for the dashboard:

**Total Students**
```dax
Total Students =
COUNT('student_performance'[studentId])
```

**Average Marks**
```dax
Average Marks =
AVERAGE('student_performance'[marks])
```

**Highest Marks**
```dax
Highest Marks =
MAX('student_performance'[marks])
```

**Lowest Marks**
```dax
Lowest Marks =
MIN('student_performance'[marks])
```

**High Performers**
```dax
High Performers =
CALCULATE(
    COUNT('student_performance'[studentId]),
    'student_performance'[marks] > 80
)
```

**Student Rank**
```dax
Student Rank =
RANKX(
    ALLSELECTED('student_performance'[name]),
    [Average Marks],
    ,
    DESC,
    DENSE
)
```

*Note: The table name in these examples should match the actual table name in the Power BI model.*

## What Makes This Project Different?

Most beginner analytics projects focus only on creating charts and dashboards. This project goes beyond visualization by demonstrating multiple stages of a data analytics workflow.

**1. End-to-End Data Workflow**

Worked with the complete process, from MongoDB data storage and querying to Python-based extraction and Power BI reporting.

**2. Database Management and Data Quality**

Practiced CRUD operations, query operators, aggregation, duplicate detection, data cleaning, schema validation, and indexing.

**3. Practical Python Integration**

Used PyMongo and Pandas to connect database operations with data analysis.

**4. Business Intelligence and DAX**

Built an interactive dashboard with analytical measures, ranking logic, slicers, and course-wise comparisons.

**5. Learning Through Practical Implementation**

Applied concepts through hands-on exercises as part of the She Builds training learning journey instead of limiting the work to theoretical study.

## Skills Demonstrated

- Database Management
- MongoDB Queries
- Data Cleaning
- Data Validation
- Aggregation Pipelines
- Python Programming
- Database Connectivity
- Pandas Data Analysis
- CSV Data Export
- Power BI Dashboard Development
- DAX Measures
- Data Visualization
- Analytical Thinking
- Technical Documentation

## Repository Structure

```text
SheBuilds-MongoDB-Data-Analytics/
│
├── 01-MongoDB-Fundamentals/
│
├── 02-CRUD-Operations/
│
├── 03-Query-Operators/
│
├── 04-Data-Cleaning/
│
├── 05-Aggregation-Framework/
│
├── 06-Python-Integration/
│   ├── 01-mongodb-connection.py
│   ├── 02-fetch-students.py
│   └── 03-export-to-csv.py
│
├── 07-Power-BI-Analytics/
│   └── Student-Performance-Dashboard.pbix
│
├── data/
├── outputs/
├── screenshots/
│   └── student-performance-dashboard.png
│
├── documentation/
│   └── Project-Overview.md
│
└── README.md
```

*The structure above represents the intended organization. Keep only files and folders that actually exist in your repository.*

## How to Run the Project

### Prerequisites

Install the following:

- MongoDB Community Server
- MongoDB Compass
- Python 3.11 or later
- Visual Studio Code
- Power BI Desktop

### Step 1: Install Python Libraries

```bash
python -m pip install pymongo pandas
```

### Step 2: Start MongoDB

Ensure that the MongoDB service is running locally.

Default connection URI:

```text
mongodb://localhost:27017/
```

### Step 3: Run Python Integration Scripts

Navigate to the project directory and execute:

```bash
python 06-Python-Integration/01-mongodb-connection.py
```

Fetch student records:

```bash
python 06-Python-Integration/02-fetch-students.py
```

Export records to CSV:

```bash
python 06-Python-Integration/03-export-to-csv.py
```

### Step 4: Open the Power BI Dashboard

1. Launch Power BI Desktop.
2. Open `Student-Performance-Dashboard.pbix`.
3. Refresh the data if necessary.
4. Explore the dashboard using the available slicers and visualizations.

## Learning Outcomes

Through this project, I gained practical experience in:

- Working with NoSQL databases.
- Managing and querying structured student records.
- Improving data quality and consistency.
- Building MongoDB aggregation pipelines.
- Connecting Python applications to databases.
- Using Pandas for data analysis.
- Creating interactive dashboards with Power BI.
- Writing DAX measures for analytical reporting.
- Understanding the relationship between data storage, processing, and visualization.

## Training Context

This project is part of my practical learning journey through **She Builds training**.

It represents my hands-on application of database management, Python programming, data processing, and analytics concepts learned and practiced during the training.

The project helped me connect individual technical concepts into a complete data analytics workflow.

## Future Enhancements

- Integrate larger and more diverse student datasets.
- Add academic trends across multiple semesters.
- Introduce attendance and subject-wise performance analysis.
- Automate data refresh and reporting.
- Explore predictive analytics for student performance.

## Author

**Abhinaya Kuchi**

B.Tech – Artificial Intelligence and Data Science

Aspiring Data Analyst | Python | SQL | MongoDB | Power BI | Data Science

- GitHub: https://github.com/abhinayakuchi-source
- LinkedIn: [Abhinaya Kuchi](https://www.linkedin.com/)

---

⭐ If you find this project useful, consider giving this repository a star!

*Built as a hands-on learning project through the She Builds training journey.*
