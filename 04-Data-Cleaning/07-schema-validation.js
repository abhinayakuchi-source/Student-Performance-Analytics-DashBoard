
db = db.getSiblingDB("college");

// Remove only this practice collection if it already exists.
// Do not run this setup again if you have added records you want to keep.
db.validated_students.drop();

// Create a collection with validation rules
db.createCollection("validated_students", {
    validator: {
        $jsonSchema: {
            bsonType: "object",
            required: ["studentId", "name", "age", "marks"],
            properties: {
                studentId: {
                    bsonType: "int",
                    description: "Student ID must be an integer"
                },
                name: {
                    bsonType: "string",
                    description: "Name must be a string"
                },
                age: {
                    bsonType: "int",
                    minimum: 1,
                    maximum: 100
                },
                marks: {
                    bsonType: ["int", "double"],
                    minimum: 0,
                    maximum: 100
                },
                email: {
                    bsonType: "string"
                },
                skills: {
                    bsonType: "array",
                    items: {
                        bsonType: "string"
                    }
                }
            }
        }
    },
    validationLevel: "strict",
    validationAction: "error"
});

print("Validated collection created successfully.");
