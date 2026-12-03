
from flask import Flask, request, jsonify, render_template
import pickle
import numpy as np

app = Flask(__name__)

# Load trained model
with open("student_model.pkl", "rb") as file:
    model = pickle.load(file)

@app.route("/")
def home():
    return render_template("index.html")


@app.route("/predict", methods=["POST"])
def predict():

    data = request.get_json()

    features = [
        data["attendance_rate"],
        data["study_hours_per_week"],
        data["previous_gpa"],
        data["assignment_score"],
        data["sleep_hours_per_night"]
    ]

    values = np.array(features, dtype=float).reshape(1, -1)

    prediction = model.predict(values)[0]

    return jsonify({
        "prediction": round(float(prediction), 2)
    })


if __name__ == "__main__":
    app.run(debug=True)
