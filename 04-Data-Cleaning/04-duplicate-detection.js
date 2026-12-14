
db = db.getSiblingDB("college");

const records = db.data_quality_practice;

print("Duplicate student IDs:");

records.aggregate([
    {
        $group: {
            _id: "$studentId",
            count: { $sum: 1 },
            duplicateRecords: { $push: "$$ROOT" }
        }
    },
    {
        $match: {
            count: { $gt: 1 }
        }
    }
]).forEach(function (doc) {
    printjson(doc);
});

print("\nTotal unique student IDs:");
print(records.distinct("studentId").length);

print("\nTotal student records:");
print(records.countDocuments());
