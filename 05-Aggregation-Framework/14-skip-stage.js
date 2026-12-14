
db = db.getSiblingDB("college");

print("Students after skipping first two:");

db.aggregation_students.aggregate([
    {
        $sort: {
            studentId: 1
        }
    },
    {
        $skip: 2
    },
    {
        $project: {
            _id: 0,
            studentId: 1,
            name: 1,
            marks: 1
        }
    }
]).forEach(doc => printjson(doc));
