async function predictPrice() {
    const income          = document.getElementById("income").value.trim();
    const age             = document.getElementById("age").value.trim();
    const total_rooms     = document.getElementById("total_rooms").value.trim();
    const total_bedrooms  = document.getElementById("total_bedrooms").value.trim();
    const population      = document.getElementById("population").value.trim();
    const occupancy       = document.getElementById("occupancy").value.trim();
    const latitude        = document.getElementById("latitude").value.trim();
    const longitude       = document.getElementById("longitude").value.trim();

    hideBoxes();

    if (!income || !age || !total_rooms || !total_bedrooms || !population || !occupancy || !latitude || !longitude) {
        showError("Please fill in all fields before predicting.");
        return;
    }

    setLoading(true);

    try {
        const response = await fetch("/predict", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ income, age, total_rooms, total_bedrooms, population, occupancy, latitude, longitude })
        });

        const data = await response.json();

        if (data.success) {
            showResult(data.predicted_price);
        } else {
            showError("Prediction failed: " + data.error);
        }
    } catch (err) {
        showError("Could not connect to server. Make sure Flask is running.");
    } finally {
        setLoading(false);
    }
}

function showResult(price) {
    const actualPrice = price * 100000;
    const formatted = new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
        maximumFractionDigits: 0
    }).format(actualPrice);

    document.getElementById("result-price").textContent = formatted;
    document.getElementById("result-box").classList.remove("hidden");
}

function showError(msg) {
    document.getElementById("error-msg").textContent = msg;
    document.getElementById("error-box").classList.remove("hidden");
}

function hideBoxes() {
    document.getElementById("result-box").classList.add("hidden");
    document.getElementById("error-box").classList.add("hidden");
}

function setLoading(isLoading) {
    const btn    = document.getElementById("predict-btn");
    const text   = document.getElementById("btn-text");
    const loader = document.getElementById("btn-loader");

    btn.disabled = isLoading;
    text.textContent = isLoading ? "Predicting..." : "Predict Price";
    loader.classList.toggle("hidden", !isLoading);
}
