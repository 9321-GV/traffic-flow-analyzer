import pandas as pd
import random

data = []

for i in range(2000):
    
    vehicle_count = random.randint(10, 200)
    speed = random.randint(20, 80)
    weather = random.choice([0,1])  
    time = random.randint(0,23)
    
    
    if vehicle_count > 120 and speed < 40:
        traffic = "High"
    elif vehicle_count > 60:
        traffic = "Medium"
    else:
        traffic = "Low"

    data.append([vehicle_count,speed,weather,time,traffic])

df = pd.DataFrame(data, columns=[
    "vehicle_count",
    "speed",
    "weather",
    "time",
    "traffic_level"
])

df.to_csv("traffic.csv",index=False)

print("Dataset generated successfully")