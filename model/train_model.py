import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
import joblib

# dataset load
data = pd.read_csv("dataset/traffic.csv")

# features and target
X = data[['vehicle_count','speed','weather','time']]
y = data['traffic_level']

# split dataset
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42
)

# create model
model = RandomForestClassifier(n_estimators=100)

# train model
model.fit(X_train, y_train)

# save model
joblib.dump(model, "model/traffic_model.pkl")

print("Model trained and saved successfully")