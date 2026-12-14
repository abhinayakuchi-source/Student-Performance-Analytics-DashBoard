# Student Performance Analytics | MongoDB, Python & Power BI

An end-to-end student performance analytics project developed as part of the **She Builds learning journey**. This project demonstrates how student records can be stored and queried using MongoDB, processed with Python and Pandas, and transformed into meaningful visual insights using Microsoft Power BI.

## Project Overview

The project follows a data analytics workflow that connects database management, data processing, and business intelligence.

It focuses on exploring student marks, programming-language preferences, and city-wise student distribution through data queries, transformations, and interactive dashboard visualizations.

## Project Objectives

- Store and manage student records using MongoDB.
- Perform database queries and aggregation operations.
- Connect MongoDB with Python using PyMongo.
- Process and analyze records using Pandas.
- Export processed data into CSV format.
- Build an interactive Power BI dashboard.
- Present student performance information through visualizations.

## Technology Stack

| Technology | Purpose |
|---|---|
| MongoDB | Database management |
| MongoDB Query Language | Data retrieval and aggregation |
| Python | Data extraction and processing |
| PyMongo | Python–MongoDB connectivity |
| Pandas | Data cleaning and transformation |
| Microsoft Power BI | Dashboard development |
| CSV | Data exchange between Python and Power BI |
| Git & GitHub | Version control and project documentation |

## Project Architecture

```text
MongoDB Database
       |
       v
Student Records
       |
       v
MongoDB Queries & Aggregations
       |
       v
Python + PyMongo
       |
       v
Pandas Data Processing
       |
       v
CSV Export
       |
       v
Microsoft Power BI
       |
       v
Student Performance Dashboard
```

## Dataset Description

The project uses a small illustrative student dataset containing six records.

| Field | Description |
|---|---|
| Name | Student name |
| Course | Programming language or subject |
| City | Student's city |
| Marks | Student's marks |

The sample records include students associated with Java, Python, and Data Science.

**Note:** This is a small demonstration dataset, not a representative institutional student dataset.

## Key Implementation Areas

### 1. MongoDB Database Management
- Created and managed a student database and collection.
- Inserted student records.
- Practiced database queries and filtering.
- Explored comparison and aggregation operators.
- Retrieved grouped and summarized information.

### 2. Python and MongoDB Integration
- Connected Python to MongoDB using PyMongo.
- Verified the database connection.
- Retrieved student records programmatically.
- Used Pandas for data processing.

### 3. Data Processing with Pandas
- Converted database records into a DataFrame.
- Inspected and processed student data.
- Prepared structured data for visualization.
- Exported the processed dataset into CSV format.

### 4. Power BI Dashboard
Developed a student performance dashboard to present student-related information through visual analytics.

Dashboard visuals include the available student performance summaries and category-wise comparisons.

## Dashboard Preview

![Student Performance Analytics Dashboard](screenshots/student-performance-dashboard.png)

**Dashboard file:** `07-Power-BI-Analytics/Student-Performance-Dashboard.pbix`

The exported PDF report is also available in the Power BI analytics folder.

## Repository Structure

```text
SheBuilds-MongoDB-Data-Analytics/
│
├── 07-Power-BI-Analytics/
│   ├── Student-Performance-Dashboard.pbix
│   └── Student-Performance-Report.pdf
│
├── screenshots/
│   └── student-performance-dashboard.png
│
├── documentation/
│   ├── Project-Overview.md
│   ├── Data-Dictionary.md
│   └── Methodology.md
│
├── requirements.txt
└── README.md
```

*The PDF filename in the repository may differ; adjust the tree to match its exact name.*

## Installation & Setup

### Prerequisites
- Python 3.11 or later
- MongoDB Community Server
- MongoDB Compass or MongoDB Shell
- Visual Studio Code
- Microsoft Power BI Desktop

### 1. Clone the Repository

```bash
git clone https://github.com/abhinayakuchi-source/SheBuilds-Student-Performance-Analytic.git
```

```bash
cd SheBuilds-MongoDB-Data-Analytics
```

### 2. Install Python Dependencies

```bash
python -m pip install -r requirements.txt
```

### 3. Start MongoDB

Ensure your MongoDB server is running locally before executing the Python database connection scripts.

### 4. Run the Python Scripts

Navigate to the relevant Python scripts and execute them using Python.

```bash
python 01-mongodb-connection.py
```

*Use the actual script path if your file is stored in a subfolder.*

### 5. Open the Power BI Dashboard

Open:

`07-Power-BI-Analytics/Student-Performance-Dashboard.pbix`

Use Power BI Desktop to explore the report.

## Documentation

Additional project documentation:

- **Project Overview:** `documentation/Project-Overview.md`
- **Data Dictionary:** `documentation/Data-Dictionary.md`
- **Methodology:** `documentation/Methodology.md`

## Learning Outcomes

Through this project, I gained practical experience in:

- MongoDB database operations and aggregation.
- Connecting databases with Python.
- Data extraction and transformation using PyMongo and Pandas.
- Preparing datasets for business intelligence.
- Developing dashboards in Power BI.
- Organizing and documenting an end-to-end analytics project.
- Managing project versions using Git and GitHub.

## Limitations & Future Enhancements

### Current Limitations
- The dataset contains only six illustrative records.
- The dashboard represents prepared data rather than a continuously refreshed live database connection.
- Findings should not be generalized to a larger student population.

### Future Enhancements
- Integrate a larger real-world student dataset.
- Automate database-to-dashboard data refresh.
- Add more detailed academic performance indicators.
- Explore predictive analytics when sufficient data becomes available.
- Expand dashboard interactivity and filtering.

## Author

**Abhinaya Kuchi**

B.Tech – Artificial Intelligence and Data Science

Aspiring Data Analyst | Python | SQL | Power BI | Data Science

- GitHub: https://github.com/abhinayakuchi-source
- LinkedIn: https://www.linkedin.com/

---

If you find this project useful, consider giving the repository a ⭐ on GitHub!

*Developed as part of the She Builds learning journey.*
