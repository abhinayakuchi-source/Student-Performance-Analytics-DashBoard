
db = db.getSiblingDB("college");

print("Combined student and result information:");

db.lookup_students.aggregate([
    {
        $lookup: {
            from: "student_results",
            localField: "studentId",
            foreignField: "studentId",
            as: "resultDetails"
        }
    }
]).forEach(doc => printjson(doc));
