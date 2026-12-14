
db = db.getSiblingDB("college");

const students = db.aggregation_students;

// 1. Students scoring above 80
print("\nStudents scoring above 80:");

students.aggregate([
    {
        $match: {
            marks: { $gt: 80 }
        }
    }
]).forEach(doc => printjson(doc));

// 2. Students enrolled in Java
print("\nJava students:");

students.aggregate([
    {
        $match: {
            course: "Java"
        }
    }
]).forEach(doc => printjson(doc));

// 3. Students from Chennai scoring above 80
print("\nChennai students scoring above 80:");

students.aggregate([
    {
        $match: {
            city: "Chennai",
            marks: { $gt: 80 }
        }
    }
]).forEach(doc => printjson(doc));
