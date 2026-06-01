from flask import Flask, request, jsonify, render_template
import joblib
import numpy as np
import os

app = Flask(__name__)

MODEL_PATH = os.path.join(os.path.dirname(__file__), "model", "house_price_model.pkl")
model = joblib.load(MODEL_PATH)

@app.route("/")
def home():
    return render_template("index.html")

@app.route("/predict", methods=["POST"])
def predict():
    try:
        data = request.get_json()

        income       = float(data["income"])
        age          = float(data["age"])
        total_rooms  = float(data["total_rooms"])
        total_beds   = float(data["total_bedrooms"])
        population   = float(data["population"])
        occupancy    = float(data["occupancy"])
        latitude     = float(data["latitude"])
        longitude    = float(data["longitude"])

        # derived features
        rooms_per_household  = total_rooms  / occupancy
        bedrooms_ratio       = total_beds   / total_rooms
        rooms_per_person     = total_rooms  / population
        bedrooms_per_person  = total_beds   / population
        income_per_occupancy = income       / occupancy
        income_rooms         = income       * total_rooms

        features = np.array([[
            income, age, total_rooms, total_beds, population, occupancy,
            latitude, longitude,
            rooms_per_household, bedrooms_ratio, rooms_per_person,
            bedrooms_per_person, income_per_occupancy, income_rooms
        ]])

        price = model.predict(features)[0]
        return jsonify({"success": True, "predicted_price": round(float(price), 2)})

    except Exception as e:
        return jsonify({"success": False, "error": str(e)}), 400

if __name__ == "__main__":
    app.run(debug=True, port=5000)
