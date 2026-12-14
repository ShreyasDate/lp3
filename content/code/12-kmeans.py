import pandas as pd
import matplotlib.pyplot as plt
from sklearn.preprocessing import StandardScaler
from sklearn.cluster import KMeans

df = pd.read_csv("sales_data_sample.csv", encoding="latin1")
print(df.head())

X = df[["QUANTITYORDERED", "PRICEEACH", "SALES", "MSRP"]]
X = StandardScaler().fit_transform(X)

wcss = []
for k in range(1, 11):
    km = KMeans(n_clusters=k, init="k-means++", n_init=10, random_state=42)
    km.fit(X)
    wcss.append(km.inertia_)

plt.plot(range(1, 11), wcss, marker="o")
plt.xlabel("Number of clusters (k)")
plt.ylabel("WCSS")
plt.title("Elbow Method")
plt.show()

km = KMeans(n_clusters=3, init="k-means++", n_init=10, random_state=42)
df["Cluster"] = km.fit_predict(X)
print(df["Cluster"].value_counts())

plt.scatter(df["QUANTITYORDERED"], df["SALES"], c=df["Cluster"], cmap="viridis")
plt.xlabel("Quantity Ordered")
plt.ylabel("Sales")
plt.title("K-Means Clusters")
plt.show()
