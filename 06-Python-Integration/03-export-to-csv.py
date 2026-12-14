
from pymongo import MongoClient
import pandas as pd
from pathlib import Path

MONGO_URI = "mongodb://localhost:27017/"

# Project output folder
OUTPUT_FOLDER = Path(__file__).resolve().parent.parent / "outputs"
OUTPUT_FOLDER.mkdir(parents=True, exist_ok=True)

OUTPUT_FILE = OUTPUT_FOLDER / "student_performance.csv"

client = None

try:
    # Connect to MongoDB
    client = MongoClient(
        MONGO_URI,
        serverSelectionTimeoutMS=5000
    )

    client.admin.command("ping")
    print("MongoDB connected successfully!")

    # Access database and collection
    db = client["college"]
    collection = db["aggregation_students"]

    # Retrieve student records
    documents = list(collection.find({}, {"_id": 0}))

    if not documents:
        print("No records found. CSV export cancelled.")

    else:
        # Convert records into DataFrame
        df = pd.DataFrame(documents)

        # Export DataFrame to CSV
        df.to_csv(OUTPUT_FILE, index=False)

        print("\nCSV exported successfully!")
        print("Total records:", len(df))
        print("Saved location:", OUTPUT_FILE)

except Exception as error:
    print("ERROR:", error)

finally:
    if client is not None:
        client.close()
        print("\nMongoDB connection closed.")
