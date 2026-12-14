# Project Methodology

## 1. Database Setup

MongoDB was used to store student performance records in the `college` database.

The `aggregation_students` collection was used for the Python integration and analytics workflow.

## 2. MongoDB Operations

The project learning exercises covered:

- Database and collection operations
- CRUD operations
- Query and comparison operators
- Data cleaning and validation
- Aggregation pipelines
- Sorting, grouping, filtering, and pagination
- Indexing fundamentals

## 3. Python Integration

Python was connected to MongoDB using PyMongo.

The workflow included:

1. Establishing a MongoDB connection.
2. Checking the database connection.
3. Retrieving student records.
4. Converting retrieved records into a Pandas DataFrame.
5. Calculating summary statistics.
6. Exporting the data into CSV format.

## 4. Data Analysis

Pandas was used to examine the student records and calculate:

- Student count
- Average marks
- Course-wise student counts
- Course-wise average marks
- Highest and lowest marks

## 5. Power BI Visualization

The exported CSV file was used as the data source for Power BI.

The dashboard includes:

- Total Students
- Average Marks
- Highest Marks
- Lowest Marks
- High Performers
- Course-wise average marks
- Student details
- Interactive slicers

## 6. Performance Categories

The dashboard uses project-defined categories:

| Marks | Category |
|---:|---|
| 90 and above | Excellent |
| 80–89 | Good |
| 70–79 | Average |
| Below 70 | Needs Improvement |

These thresholds are illustrative and are not official academic grading criteria.

## 7. Project Limitations

- The current demonstration uses six sample records.
- The Power BI workflow uses CSV export rather than an automated live database connection.
- The dashboard describes the available sample data and should not be treated as a real institutional performance assessment.
- No predictive machine learning model is included in the current version.

## 8. Future Enhancements

- Integrate a larger and more representative dataset.
- Automate data refresh.
- Add additional analytical measures.
- Explore predictive analytics when suitable data is available.
