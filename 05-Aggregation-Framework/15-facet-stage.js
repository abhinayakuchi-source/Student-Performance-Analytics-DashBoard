
db = db.getSiblingDB("college");

db.aggregation_students.aggregate([
    {
        $facet: {
            totalStudents: [
                {
                    $count: "count"
                }
            ],

            averageMarks: [
                {
                    $group: {
                        _id: null,
                        average: { $avg: "$marks" }
                    }
                }
            ],

            highPerformers: [
                {
                    $match: {
                        marks: { $gt: 80 }
                    }
                },
                {
                    $project: {
                        _id: 0,
                        name: 1,
                        marks: 1
                    }
                }
            ]
        }
    }
]).forEach(doc => printjson(doc));
