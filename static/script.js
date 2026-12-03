
document.getElementById("predictionForm")
.addEventListener("submit", async function(event) {

    event.preventDefault();

    const data = {
        attendance_rate: Number(document.getElementById("attendance").value),

        study_hours_per_week: Number(document.getElementById("study").value),

        previous_gpa: Number(document.getElementById("gpa").value),

        assignment_score: Number(document.getElementById("assignment").value),

        sleep_hours_per_night: Number(document.getElementById("sleep").value)
    };

    const result = document.getElementById("result");

    result.innerText = "Predicting...";

    try {
        const response = await fetch("/predict", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data)
        });

        if (!response.ok) {
            throw new Error("Prediction failed");
        }

        const output = await response.json();

        result.innerText =
            "Predicted Exam Score: " + output.prediction;

    } catch (error) {
        result.innerText = "Something went wrong!";
    }

});
