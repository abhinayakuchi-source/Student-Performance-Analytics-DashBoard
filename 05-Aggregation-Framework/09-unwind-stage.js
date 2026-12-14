
db = db.getSiblingDB("college");

const skills = db.student_skills_practice;

print("\nIndividual student skills:");

skills.aggregate([
    {
        $unwind: "$skills"
    }
]).forEach(doc => printjson(doc));

print("\nSkill-wise student count:");

skills.aggregate([
    {
        $unwind: "$skills"
    },
    {
        $group: {
            _id: "$skills",
            totalStudents: { $sum: 1 }
        }
    },
    {
        $sort: {
            totalStudents: -1,
            _id: 1
        }
    }
]).forEach(doc => printjson(doc));
