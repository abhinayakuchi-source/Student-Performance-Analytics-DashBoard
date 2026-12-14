db = db.getSiblingDB("college");

const records = db.data_quality_practice;

// Prevent duplicate student IDs
records.createIndex(
    { studentId: 1 },
    { unique: true }
);

print("Unique index created successfully.");

print("\nCollection indexes:");
printjson(records.getIndexes());