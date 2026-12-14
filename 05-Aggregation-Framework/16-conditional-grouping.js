
db = db.getSiblingDB("college");

db.aggregation_students.aggregate([
    {
        $group: {
            _id: null,

            passedStudents: {
                $sum: {
                    $cond: [
                        { $gte: ["$marks", 80] },
                        1,
                        0
                    ]
                }
            },

            below80Students: {
                $sum: {
                    $cond: [
                        { $lt: ["$marks", 80] },
                        1,
                        0
                    ]
                }
            }
        }
    }
]).forEach(doc => printjson(doc));
