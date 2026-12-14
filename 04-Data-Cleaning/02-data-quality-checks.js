
db = db.getSiblingDB("college");

const records = db.data_quality_practice;

function showResults(label, cursor) {
    print("\n" + label);

    let found = false;

    cursor.forEach(function (doc) {
        found = true;
        printjson(doc);
    });

    if (!found) {
        print("No matching records found.");
    }
}

print("Total records: " + records.countDocuments());

showResults(
    "Missing email fields:",
    records.find({ email: { $exists: false } })
);

showResults(
    "Null email values:",
    records.find({ email: null })
);

showResults(
    "Non-numeric marks:",
    records.find({ marks: { $not: { $type: "number" } } })
);

showResults(
    "Negative marks:",
    records.find({ marks: { $lt: 0 } })
);

showResults(
    "Names with extra spaces:",
    records.find({
        $expr: {
            $ne: ["$name", { $trim: { input: "$name" } }]
        }
    })
);

print("\nDistinct city values:");
printjson(records.distinct("city"));
