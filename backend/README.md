# House Price Predictor

A machine learning web app that predicts house prices using a CatBoost model trained on the California Housing Dataset.

## Tech Stack

- **Backend:** Python, Flask
- **Frontend:** HTML, CSS, Vanilla JS
- **ML Model:** CatBoost Regressor
- **Deployment:** Render

## Project Structure

```
backend/
├── app.py                  # Flask server
├── Procfile                # Render deployment config
├── requirements.txt        # Python dependencies
├── model/
│   └── house_price_model.pkl
├── templates/
│   └── index.html
└── static/
    ├── css/
    │   └── style.css
    └── js/
        └── script.js
```

## Features Used by Model

| Feature | Description |
|---|---|
| Income Level | Median income of the block (in $10k units) |
| Property Age | Age of the house in years |
| Total Rooms | Total number of rooms in the block |
| Total Bedrooms | Total number of bedrooms in the block |
| Population | Population of the neighborhood |
| Avg Occupancy | Number of households |
| Latitude | Geographic latitude |
| Longitude | Geographic longitude |

> Derived features (RoomsPerHousehold, BedroomsRatio, etc.) are calculated automatically in the backend.

## Run Locally

**1. Clone the repo**
```bash
git clone https://github.com/YOUR_USERNAME/house-price-predictor.git
cd house-price-predictor
```

**2. Install dependencies**
```bash
pip install -r requirements.txt
```

**3. Run the app**
```bash
python app.py
```

**4. Open in browser**
```
http://localhost:5000
```

## How It Works

```
User fills form
      ↓
Flask receives input (POST /predict)
      ↓
Derived features calculated
      ↓
CatBoost model predicts price
      ↓
Price returned as JSON → shown on UI
```

## Deployment

Deployed on **Render** — [Live Demo](https://house-price-predictor.onrender.com)

> Note: Free tier may take 30-40 seconds on first load due to cold start.

## Dataset

Trained on the [California Housing Dataset](https://scikit-learn.org/stable/datasets/real_world.html#california-housing-dataset).  
Target variable is median house value in $100,000 units.
