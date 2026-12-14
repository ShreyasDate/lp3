export type Dataset = {
  file: string;
  rows: number;
  cols: number;
  about: string;
  kaggle: string;
  note?: string;
};

export const datasets: Dataset[] = [
  {
    file: "uber.csv",
    rows: 200000,
    cols: 9,
    about: "Uber rides in New York: fare_amount, pickup_datetime, pickup and drop-off longitude/latitude, passenger_count",
    kaggle: "https://www.kaggle.com/datasets/yasserh/uber-fares-dataset",
  },
  {
    file: "emails.csv",
    rows: 2586,
    cols: 3002,
    about: "Emails as word counts: Email No., 3000 word columns, Prediction (1 = spam, 0 = not spam)",
    kaggle: "https://www.kaggle.com/datasets/balaka18/email-spam-classification-dataset-csv",
    note: "This copy has 2586 rows. The full Kaggle file has 5172 rows, so results there will differ slightly.",
  },
  {
    file: "Churn_Modelling.csv",
    rows: 10000,
    cols: 14,
    about: "Bank customers: CreditScore, Geography, Gender, Age, Tenure, Balance, NumOfProducts, HasCrCard, IsActiveMember, EstimatedSalary, Exited",
    kaggle: "https://www.kaggle.com/barelydedicated/bank-customer-churn-modeling",
  },
  {
    file: "diabetes.csv",
    rows: 768,
    cols: 9,
    about: "Pima Indian women: Pregnancies, Glucose, BloodPressure, SkinThickness, Insulin, BMI, DiabetesPedigreeFunction, Age, Outcome",
    kaggle: "https://www.kaggle.com/datasets/abdallamahgoub/diabetes",
  },
  {
    file: "sales_data_sample.csv",
    rows: 2823,
    cols: 25,
    about: "Product sales orders: ORDERNUMBER, QUANTITYORDERED, PRICEEACH, SALES, ORDERDATE, STATUS, PRODUCTLINE, MSRP, CUSTOMERNAME, COUNTRY, DEALSIZE…",
    kaggle: "https://www.kaggle.com/datasets/kyanyoga/sample-sales-data",
  },
];

export const datasetFor: Record<string, string> = {
  uber: "uber.csv",
  spam: "emails.csv",
  churn: "Churn_Modelling.csv",
  knn: "diabetes.csv",
  kmeans: "sales_data_sample.csv",
};

export const outputs: Record<string, string[]> = {
  fib: [
    "Terminal only, no window opens",
    "Input 6 prints: Non-recursive: 0 1 1 2 3 5, Steps: 6",
    "Then: Recursive: 0 1 1 2 3 5, Function calls: 34",
    "Input 20 gives Steps: 20 but Function calls: 35400, which shows O(n) vs O(2^n)",
  ],
  huffman: [
    "Terminal only, no input asked",
    "a -> 0000, b -> 0001, c -> 001, d -> 010, e -> 011, f -> 10, g -> 11",
    "Most frequent (g = 54, f = 43) get 2-bit codes, least frequent (a = 4, b = 7) get 4-bit codes",
  ],
  fknapsack: [
    "Terminal only. Asks for number of items, values, weights and capacity",
    "Sample gives: Maximum value of items that can be carried: 240.0",
    "Fractions in which the items should be taken: [1, 1, 0.6666666666666666]",
  ],
  quicksort: [
    "Terminal only. Input 10 also prints the sorted array",
    "Input 1000, random input: both variants about 10,000 to 12,000 comparisons",
    "Sorted input: deterministic exactly 499500 comparisons (n(n-1)/2, the worst case), randomized still about 10,000",
    "Times differ on every PC and every run; the comparison counts are what prove the analysis",
  ],
  nqueens: [
    "Terminal only. Input 0 0 prints this 8×8 matrix:",
    "1 0 0 0 0 0 0 0 / 0 0 0 0 0 0 1 0 / 0 0 0 0 1 0 0 0 / 0 0 0 0 0 0 0 1",
    "0 1 0 0 0 0 0 0 / 0 0 0 1 0 0 0 0 / 0 0 0 0 0 1 0 0 / 0 0 1 0 0 0 0 0",
    "Every one of the 64 starting squares has a solution, so 'Solution does not exist' never appears for valid input",
  ],
  knapsack01: [
    "Terminal only",
    "Sample gives: Maximum value: 8, Items selected: [2, 4]",
  ],
  uber: [
    "First prints the first 5 rows and df.info() (200000 rows)",
    "Window 1: box plots of every column before removing outliers. Close it to continue",
    "Window 2: box plots after removing outliers. Close it",
    "Prints the correlation table, then Window 3: correlation heatmap. Close it",
    "Training takes 10 seconds to 2 minutes, then prints:",
    "Linear Regression R2 ≈ 0.667, RMSE ≈ 2.14",
    "Random Forest Regression R2 ≈ 0.742, RMSE ≈ 1.88, so random forest is better",
    "In Jupyter the plots show inside the notebook instead of windows",
  ],
  spam: [
    "Terminal only, no window",
    "Prints the shape (2586, 3002) and 0 missing values",
    "KNN: accuracy ≈ 0.78, confusion matrix [[262 101] [12 143]] and a classification report",
    "SVM: accuracy ≈ 0.94, confusion matrix [[346 17] [12 143]], so SVM is better",
    "With the full 5172-row Kaggle file the numbers are slightly different",
  ],
  churn: [
    "Terminal only, no window. TensorFlow may print some info/warning lines first, ignore them",
    "Prints the first 5 rows, then trains for 1 to 3 minutes with no progress shown",
    "Base model: accuracy ≈ 0.8585, confusion matrix [[1550 57] [226 167]]",
    "Improved model: accuracy ≈ 0.86, confusion matrix [[1546 61] [219 174]]",
    "Numbers can change a little with another TensorFlow version",
  ],
  gradient: [
    "Prints about 571 lines: Iteration 1 x = 1.9, Iteration 2 x = 1.802 …",
    "Ends with: Local minimum occurs at x = -2.99995…, Total iterations: 571",
    "Then a window opens: the parabola with red dots moving down to x = -3. Close it to end",
  ],
  knn: [
    "Terminal only, no window",
    "Prints the first 5 rows, then the confusion matrix [[74 25] [14 41]]",
    "Accuracy ≈ 0.747, Error rate ≈ 0.253, Precision ≈ 0.621, Recall ≈ 0.745",
  ],
  kmeans: [
    "Prints the first 5 rows",
    "Window 1: elbow plot of WCSS for k = 1 to 10. The bend is near k = 3. Close it",
    "Prints cluster sizes: 2 → 996, 0 → 975, 1 → 852",
    "Window 2: scatter plot of Quantity Ordered vs Sales coloured by cluster. Close it to end",
  ],
  metamask: [
    "Fox icon in the toolbar, Account 1 with a 0x… address",
    "After the transfer: Activity shows 'Send' as Confirmed",
    "Etherscan shows Gas Used 21,000, the gas price in Gwei and the transaction fee in ETH",
  ],
  wallet: [
    "Two accounts in one wallet",
    "Account 2 balance goes up by 0.01 SepoliaETH",
    "Account 1 goes down by 0.01 plus the gas fee",
  ],
  bank: [
    "Green tick in the Remix terminal after Deploy and after every transaction",
    "After depositing 1 Ether, getBalance shows 1000000000000000000 (wei)",
    "After withdrawing 500000000000000000, getBalance shows 500000000000000000",
    "Withdrawing more than the balance fails with: revert Insufficient balance",
  ],
  student: [
    "Green tick after Deploy and after addStudent",
    "getStudent(0) returns 0: uint256: 1, 1: string: Amit, 2: uint256: 90",
    "getCount returns 1",
    "The low-level transaction shows a Received event in the logs (fallback ran)",
    "Expand any transaction to see gas, transaction cost and execution cost",
  ],
  survey: ["A written report: the notes are the content, no program output"],
};
