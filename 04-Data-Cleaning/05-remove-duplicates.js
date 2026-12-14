
db = db.getSiblingDB("college");

const records = db.data_quality_practice;

// Step 1: Verify the duplicate before deletion
print("Duplicate record before deletion:");

records.find({
    studentId: 301
}).forEach(function (doc) {
    printjson(doc);
});

// Step 2: Delete only the second duplicate
const result = records.deleteOne({
    _id: ObjectId("6b1fb41d93c473654658b2d1")
});

print("\nDeleted records: " + result.deletedCount);

// Step 3: Verify the remaining records
print("\nRecords after duplicate removal:");
print("Total records: " + records.countDocuments());

print("\nRemaining student ID 301 records:");
records.find({
    studentId: 301
}).forEach(function (doc) {
    printjson(doc);
});
