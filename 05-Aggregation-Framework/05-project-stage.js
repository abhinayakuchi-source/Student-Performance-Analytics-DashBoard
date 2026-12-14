
db = db.getSiblingDB("college");

const students = db.aggregation_students;

// 1. Display selected fields
print("\nStudent report:");

students.aggregate([
    {
        $project: {
            _id: 0,
            name: 1,
            course: 1,
            marks: 1
        }
    }
]).forEach(doc => printjson(doc));

// 2. Rename fields in output
print("\nCustomized student report:");

students.aggregate([
    {
        $project: {
            _id: 0,
            student_name: "$name",
            enrolled_course: "$course",
            total_marks: "$marks"
        }
    }
]).forEach(doc => printjson(doc));

// 3. Create a calculated field
print("\nStudent performance report:");

students.aggregate([
    {
        $project: {
            _id: 0,
            name: 1,
            marks: 1,
            result: {
                $cond: [
                    { $gte: ["$marks", 80] },
                    "Good Performance",
                    "Needs Improvement"
                ]
            }
        }
    }
]).forEach(doc => printjson(doc));
