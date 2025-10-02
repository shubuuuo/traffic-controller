from pymongo import MongoClient

uri = "mongodb+srv://Railway:shubham123@cluster0.qv7y6uq.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0"

client = MongoClient(uri)

db = client["railway_db"]   # create or access database
collection = db["rtis_data"]   # create or access collection

print("✅ Connected to MongoDB Atlas!")