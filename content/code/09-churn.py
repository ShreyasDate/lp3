import pandas as pd
import tensorflow as tf
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler
from sklearn.metrics import accuracy_score, confusion_matrix
from tensorflow.keras.models import Sequential
from tensorflow.keras.layers import Input, Dense, Dropout
from tensorflow.keras.callbacks import EarlyStopping

tf.keras.utils.set_random_seed(42)

df = pd.read_csv("Churn_Modelling.csv")
print(df.head())

X = df.drop(["RowNumber", "CustomerId", "Surname", "Exited"], axis=1)
y = df["Exited"]
X = pd.get_dummies(X, columns=["Geography", "Gender"], drop_first=True).astype(float)

X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

scaler = StandardScaler()
X_train = scaler.fit_transform(X_train)
X_test = scaler.transform(X_test)


def build_model(layers, dropout):
    model = Sequential()
    model.add(Input(shape=(X_train.shape[1],)))
    for units in layers:
        model.add(Dense(units, activation="relu"))
        if dropout:
            model.add(Dropout(dropout))
    model.add(Dense(1, activation="sigmoid"))
    model.compile(optimizer="adam", loss="binary_crossentropy", metrics=["accuracy"])
    return model


def evaluate(model, name):
    y_pred = (model.predict(X_test, verbose=0) > 0.5).astype(int)
    print(name)
    print("Accuracy:", accuracy_score(y_test, y_pred))
    print(confusion_matrix(y_test, y_pred))


base = build_model([6], 0)
base.fit(X_train, y_train, epochs=20, batch_size=32, verbose=0)
evaluate(base, "Base model")

improved = build_model([64, 32], 0.3)
early_stop = EarlyStopping(monitor="val_loss", patience=10, restore_best_weights=True)
improved.fit(X_train, y_train, epochs=100, batch_size=32, validation_split=0.1, callbacks=[early_stop], verbose=0)
evaluate(improved, "Improved model")
