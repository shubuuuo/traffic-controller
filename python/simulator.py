from pymongo import MongoClient

client = MongoClient("mongodb+srv://railway_user:shubham123@cluster0.abcd.mongodb.net/?retryWrites=true&w=majority")
db = client["railway_db"]
collection = db["rtis_data"]