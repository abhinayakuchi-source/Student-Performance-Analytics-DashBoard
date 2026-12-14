
db = db.getSiblingDB("college");

db.aggregation_students.aggregate([
    {
        $set: {
            percentage: {
                $multiply: [
                    { $divide: ["$marks", 100] },
                    100
                ]
            }
        }
    },
    {
        $project: {
            _id: 0,
            name: 1,
            marks: 1,
            percentage: 1
        }
    }
]).forEach(doc => printjson(doc));
