db = db.getSiblingDB("college");

db.aggregation_students.aggregate([
    {
        $group: {
            _id: null,
            totalStudents: { $sum: 1 },
            averageMarks: { $avg: "$marks" },
            highestMarks: { $max: "$marks" },
            lowestMarks: { $min: "$marks" }
        }
    }
]).forEach(function(doc) {
    printjson(doc);
});