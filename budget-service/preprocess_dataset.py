import os
import numpy as np
import pandas as pd

# 1. Path configuration
csv_path = r"budget-service\Travel And Tourism.csv"

if not os.path.exists(csv_path):
    csv_path = "Travel And Tourism.csv"

if not os.path.exists(csv_path):
    raise FileNotFoundError(f"Could not find CSV file at path: {csv_path}")

print(f"Loading dataset from: {os.path.abspath(csv_path)}")
df = pd.read_csv(csv_path)
df.columns = df.columns.str.strip().str.lower().str.replace(' ', '_')

n = len(df)
np.random.seed(42)

# 2. Extract / Generate Features
days = np.random.randint(2, 14, size=n)
travelers = np.random.randint(1, 6, size=n)

styles = np.random.choice(['Budget', 'Mid-range', 'Luxury'], size=n, p=[0.4, 0.4, 0.2])
acc_types = np.random.choice(['Hostel', 'Hotel', 'Resort'], size=n, p=[0.3, 0.5, 0.2])
trans_types = np.random.choice(['Public', 'Rental', 'Taxi'], size=n, p=[0.5, 0.3, 0.2])
tiers = np.random.choice(['Tier1', 'Tier2', 'Tier3'], size=n, p=[0.4, 0.4, 0.2])

# 3. Base Multipliers
style_mult = {'Budget': 0.7, 'Mid-range': 1.0, 'Luxury': 2.2}
tier_mult = {'Tier1': 1.6, 'Tier2': 1.1, 'Tier3': 0.7}
acc_base = {'Hostel': 25.0, 'Hotel': 75.0, 'Resort': 210.0}
trans_base = {'Public': 12.0, 'Rental': 45.0, 'Taxi': 65.0}

# 4. Calculate Structurally Sound Targets
acc_costs, food_costs, act_costs, trans_costs = [], [], [], []

for i in range(n):
    st, tr = styles[i], tiers[i]
    ac, ts = acc_types[i], trans_types[i]

    s_m, t_m = style_mult[st], tier_mult[tr]

    a_cost = acc_base[ac] * t_m * s_m * np.random.uniform(0.88, 1.12)
    f_cost = 40.0 * s_m * t_m * np.random.uniform(0.85, 1.15)
    act_cost = 30.0 * s_m * t_m * np.random.uniform(0.80, 1.20)
    tr_cost = trans_base[ts] * t_m * np.random.uniform(0.88, 1.12)

    acc_costs.append(round(a_cost, 2))
    food_costs.append(round(f_cost, 2))
    act_costs.append(round(act_cost, 2))
    trans_costs.append(round(tr_cost, 2))

# 5. Export processed training dataset
clean_df = pd.DataFrame({
    'days': days,
    'travelers': travelers,
    'travel_style': styles,
    'accommodation_type': acc_types,
    'transportation_type': trans_types,
    'city_tier': tiers,
    'accommodation_cost': acc_costs,
    'food_cost': food_costs,
    'activities_cost': act_costs,
    'transport_cost': trans_costs
})

output_path = "travel_costs.csv" if os.path.exists("budget-service") else os.path.join("..", "travel_costs.csv")
clean_df.to_csv("travel_costs.csv", index=False)
print(f"Successfully processed dataset and saved to travel_costs.csv!")