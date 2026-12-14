
db = db.getSiblingDB("college");

const records = db.data_quality_practice;

// 1. Remove extra spaces from student names
records.updateMany(
    {},
    [
        {
            $set: {
                name: { $trim: { input: "$name" } }
            }
        }
    ]
);

print("Names cleaned successfully.");

// 2. Convert city names to lowercase
records.updateMany(
    {},
    [
        {
            $set: {
                city: { $toLower: { $trim: { input: "$city" } } }
            }
        }
    ]
);

print("City names standardized.");

// 3. Convert marks into numeric values
records.updateMany(
    {},
    [
        {
            $set: {
                marks: {
                    $convert: {
                        input: "$marks",
                        to: "int",
                        onError: null,
                        onNull: null
                    }
                }
            }
        }
    ]
);

print("Marks data types standardized.");

// 4. Display cleaned records
print("\nCleaned student records:");
records.find().forEach(function (doc) {
    printjson(doc);
});
