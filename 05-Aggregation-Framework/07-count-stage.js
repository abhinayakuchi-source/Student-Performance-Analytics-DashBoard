
db = db.getSiblingDB("college");

const students = db.aggregation_students;

// 1. Count all students
print("\nTotal students:");

students.aggregate([
    {
        $count: "totalStudents"
    }
]).forEach(doc => printjson(doc));

// 2. Count students scoring above 80
print("\nStudents scoring above 80:");

students.aggregate([
    {
        $match: {
            marks: { $gt: 80 }
        }
    },
    {
        $count: "studentsAbove80"
    }
]).forEach(doc => printjson(doc));

// 3. Count Java students
print("\nTotal Java students:");

students.aggregate([
    {
        $match: {
            course: "Java"
        }
    },
    {
        $count: "totalJavaStudents"
    }
]).forEach(doc => printjson(doc));
