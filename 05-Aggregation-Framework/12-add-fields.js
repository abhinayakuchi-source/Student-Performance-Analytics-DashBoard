
db = db.getSiblingDB("college");

const students = db.aggregation_students;

print("Student performance categories:");

students.aggregate([
    {
        $addFields: {
            performance: {
                $switch: {
                    branches: [
                        {
                            case: { $gte: ["$marks", 90] },
                            then: "Excellent"
                        },
                        {
                            case: { $gte: ["$marks", 80] },
                            then: "Good"
                        },
                        {
                            case: { $gte: ["$marks", 70] },
                            then: "Average"
                        }
                    ],
                    default: "Needs Improvement"
                }
            }
        }
    },
    {
        $project: {
            _id: 0,
            name: 1,
            marks: 1,
            performance: 1
        }
    }
]).forEach(doc => printjson(doc));
