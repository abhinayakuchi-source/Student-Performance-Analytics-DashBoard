
from pymongo import MongoClient
import pandas as pd

MONGO_URI = "mongodb://localhost:27017/"

client = None

try:
    # Connect to MongoDB
    client = MongoClient(
        MONGO_URI,
        serverSelectionTimeoutMS=5000
    )

    client.admin.command("ping")
    print("MongoDB connected successfully!")

    # Select database and collection
    db = client["college"]
    collection = db["aggregation_students"]

    # Retrieve documents from MongoDB
    documents = list(collection.find({}, {"_id": 0}))

    # Check whether records exist
    if not documents:
        print("No student records found.")
    else:
        # Convert MongoDB documents into a DataFrame
        df = pd.DataFrame(documents)

        print("\nSTUDENT RECORDS")
        print(df.to_string(index=False))

        print("\nTOTAL STUDENTS:")
        print(len(df))

        print("\nCOURSE-WISE STUDENT COUNT:")
        print(df["course"].value_counts())

        print("\nCOURSE-WISE MARKS SUMMARY:")
        summary = df.groupby("course")["marks"].agg(
            ["count", "mean", "max", "min"]
        )

        print(summary.round(2))

        print("\nOVERALL AVERAGE MARKS:")
        print(round(df["marks"].mean(), 2))

except Exception as error:
    print("Error:", error)

finally:
    if client is not None:
        client.close()
        print("\nMongoDB connection closed.")
