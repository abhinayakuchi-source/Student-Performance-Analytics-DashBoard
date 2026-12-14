
db = db.getSiblingDB("college");

print("Course-wise student analytics:");

db.aggregation_students.aggregate([
    {
        $group: {
            _id: "$course",
            totalStudents: { $sum: 1 },
            averageMarks: { $avg: "$marks" },
            highestMarks: { $max: "$marks" },
            lowestMarks: { $min: "$marks" }
        }
    },
    {
        $sort: {
            averageMarks: -1
        }
    }
]).forEach(doc => printjson(doc));
