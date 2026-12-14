
db = db.getSiblingDB("college");

const students = db.aggregation_students;

// 1. Sort by marks in descending order
print("\nStudents sorted by marks:");

students.aggregate([
    {
        $sort: {
            marks: -1
        }
    }
]).forEach(doc => printjson(doc));

// 2. Display top three students
print("\nTop three students:");

students.aggregate([
    {
        $sort: {
            marks: -1
        }
    },
    {
        $limit: 3
    },
    {
        $project: {
            _id: 0,
            name: 1,
            course: 1,
            marks: 1
        }
    }
]).forEach(doc => printjson(doc));

// 3. Display bottom two students
print("\nBottom two students:");

students.aggregate([
    {
        $sort: {
            marks: 1
        }
    },
    {
        $limit: 2
    }
]).forEach(doc => printjson(doc));
