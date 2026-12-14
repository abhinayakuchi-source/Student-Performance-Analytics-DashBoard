
from pymongo import MongoClient
import pandas as pd

print("STEP 45 PROGRAM STARTED")

client = None

try:
    client = MongoClient(
        "mongodb://localhost:27017/",
        serverSelectionTimeoutMS=5000
    )

    client.admin.command("ping")
    print("MongoDB connected successfully!")

    db = client["college"]
    collection = db["aggregation_students"]

    documents = list(collection.find({}, {"_id": 0}))

    if not documents:
        print("No student records found.")
    else:
        df = pd.DataFrame(documents)

        print("\nSTUDENT RECORDS")
        print(df.to_string(index=False))

        print("\nTOTAL STUDENTS:", len(df))

        print("\nCOURSE-WISE STUDENT COUNT")
        print(df["course"].value_counts())

        print("\nCOURSE-WISE MARKS SUMMARY")
        summary = df.groupby("course")["marks"].agg(
            ["count", "mean", "max", "min"]
        )

        print(summary.round(2))

        print("\nOVERALL AVERAGE MARKS:")
        print(round(df["marks"].mean(), 2))

except Exception as error:
    print("ERROR:", error)

finally:
    if client is not None:
        client.close()
        print("\nMongoDB connection closed.")
