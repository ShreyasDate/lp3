import { code, codeHtml } from "./code.generated";
import { datasetFor, datasets, outputs, type Dataset } from "./extra";

export { datasets, type Dataset };

export type Group = "daa" | "ml" | "bt";
export type Kind = "code" | "steps" | "notes";

export type Practical = {
  n: number;
  slug: string;
  group: Group;
  lang: string;
  kind: Kind;
  file: string;
  ps: string;
  source: "list" | "pdf" | "syllabus";
  steps: string[];
  viva: [string, string][];
  dataset?: Dataset;
  output: string[];
};

export const groups: Record<Group, { name: string; full: string }> = {
  daa: { name: "DAA", full: "Design and Analysis of Algorithms" },
  ml: { name: "ML", full: "Machine Learning" },
  bt: { name: "Blockchain", full: "Blockchain Technology" },
};

const raw: Omit<Practical, "output" | "dataset">[] = [
  {
    n: 1,
    slug: "fib",
    group: "daa",
    lang: "Python",
    kind: "code",
    file: "01-fib.py",
    source: "list",
    ps: "Write a program non-recursive and recursive program to calculate Fibonacci numbers and analyze their time and space complexity.",
    steps: [
      "Save as fib.py",
      "Run: python3 fib.py",
      "Enter the number of terms, e.g. 6"
    ],
    viva: [
      ["What is the Fibonacci series?", "Each term is the sum of the previous two: 0, 1, 1, 2, 3, 5… F(n) = F(n-1) + F(n-2)."],
      ["Time complexity of the non-recursive version?", "O(n). One loop that runs n times."],
      ["Space complexity of the non-recursive version?", "O(1). Only two variables (a, b) are kept."],
      ["Time complexity of the recursive version?", "O(2^n). Every call makes two more calls, so calls roughly double for each n."],
      ["Space complexity of the recursive version?", "O(n). The deepest chain of calls on the stack is n."],
      ["Why is the recursive version slow?", "It recomputes the same values again and again, e.g. F(3) is computed many times for F(6)."],
      ["How can recursion be made fast?", "Memoization: store each computed F(n) and reuse it. That makes it O(n)."],
      ["What is the base case here?", "n ≤ 1 returns n. It stops the recursion."],
      ["Recurrence relation of recursive Fibonacci?", "T(n) = T(n-1) + T(n-2) + c, which solves to O(2^n)."],
      ["What does the 'Function calls' count show?", "How many times the recursive function ran. It grows exponentially, proving O(2^n)."],
      ["Iteration vs recursion?", "Iteration uses a loop and constant memory. Recursion is shorter to write but uses stack memory for every call."],
      ["What happens if n is very large in recursion?", "It becomes very slow, and very deep recursion can hit Python's recursion limit (1000)."]
    ],
  },
  {
    n: 2,
    slug: "huffman",
    group: "daa",
    lang: "Python",
    kind: "code",
    file: "02-huffman.py",
    source: "list",
    ps: "Write a program to implement Huffman Encoding using a greedy strategy.",
    steps: [
      "Save as huffman.py",
      "Run: python3 huffman.py",
      "To use other data, change the chars and freq lists"
    ],
    viva: [
      ["What is Huffman coding?", "A lossless compression method. Frequent characters get short codes, rare characters get long codes."],
      ["Why is it greedy?", "At every step it merges the two lowest-frequency nodes, the best local choice, and this gives an optimal code."],
      ["What is a prefix code?", "No code is the start of another code, so decoding a bit stream is never ambiguous."],
      ["Steps to build the Huffman tree?", "Make a leaf per character, repeatedly take the two smallest, join them under a new node with their sum, repeat until one node is left."],
      ["How are codes assigned?", "Left edge = 0, right edge = 1. A character's code is the path from root to its leaf."],
      ["Which data structure is used?", "A min-heap (priority queue). This program keeps a list sorted by frequency, which does the same job."],
      ["Time complexity?", "O(n log n) with a min-heap, where n is the number of unique characters."],
      ["Is Huffman coding lossy or lossless?", "Lossless. The original data is fully recovered."],
      ["Fixed-length vs variable-length codes?", "Fixed gives every character the same bits (ASCII = 8). Variable gives fewer bits to frequent characters, saving space."],
      ["Which character gets the longest code?", "The least frequent one, because it is merged first and ends up deepest in the tree."],
      ["Where is Huffman coding used?", "ZIP/GZIP (DEFLATE), JPEG, PNG and MP3."]
    ],
  },
  {
    n: 3,
    slug: "fknapsack",
    group: "daa",
    lang: "Python",
    kind: "code",
    file: "03-fractional-knapsack.py",
    source: "list",
    ps: "Write a program to solve a fractional Knapsack problem using a greedy method.",
    steps: [
      "Save as fknapsack.py",
      "Run: python3 fknapsack.py",
      "Sample input: 3 items, values 60 100 120, weights 10 20 30, capacity 50"
    ],
    viva: [
      ["What is the fractional knapsack problem?", "Fill a bag of fixed capacity with items to get maximum value, and items may be broken into parts."],
      ["What is the greedy choice?", "Sort items by value/weight ratio, highest first. Take whole items while they fit, then a fraction of the next one."],
      ["Time complexity?", "O(n log n), because of sorting by ratio."],
      ["Space complexity?", "O(n) for the ratio and index lists."],
      ["Fractional vs 0/1 knapsack?", "Fractional allows parts of items and greedy is optimal. 0/1 takes an item fully or not at all and needs dynamic programming."],
      ["Why does greedy fail for 0/1 knapsack?", "Without fractions, leftover space can be wasted, so the best-ratio-first choice is not always optimal."],
      ["What is the greedy method?", "Make the best local choice at each step, hoping it leads to the best overall answer."],
      ["What does the fractions list mean?", "1 = whole item taken, 0 = not taken, a decimal = that part of the item taken."],
      ["Work out the sample.", "Ratios 6, 5, 4. Take item 1 (60) and item 2 (100), 20 kg left, take 20/30 of item 3 (80). Total 240."],
      ["Real-life example?", "Loading divisible goods like grain, oil or gold dust into a truck."]
    ],
  },
  {
    n: 4,
    slug: "quicksort",
    group: "daa",
    lang: "Python",
    kind: "code",
    file: "04-quicksort.py",
    source: "list",
    ps: "Write a program for analysis of quick sort by using deterministic and randomized variant.",
    steps: [
      "Save as quicksort.py",
      "Run: python3 quicksort.py",
      "Enter 10 to see the sorted array, or 1000 to compare comparisons and time"
    ],
    viva: [
      ["What is quick sort?", "Divide and conquer: pick a pivot, put smaller elements left and larger right, then sort both sides recursively."],
      ["Deterministic variant?", "The pivot is chosen by a fixed rule. Here it is always the last element."],
      ["Randomized variant?", "The pivot is a random element, swapped to the end, then partitioned the same way."],
      ["Best and average case?", "O(n log n). The pivot splits the array roughly in half."],
      ["Worst case?", "O(n²). The pivot is always the smallest or largest, e.g. sorted input with last-element pivot."],
      ["Why use randomized quick sort?", "No fixed input can force the worst case. Expected time is O(n log n) for every input."],
      ["Why did deterministic do about n²/2 comparisons on sorted input?", "Each partition splits n into n-1 and 0, so comparisons are (n-1)+(n-2)+… ≈ n²/2."],
      ["Recurrence relations?", "Best: T(n) = 2T(n/2) + n. Worst: T(n) = T(n-1) + n."],
      ["Space complexity?", "O(log n) recursion stack on average, O(n) in the worst case."],
      ["Is quick sort stable? In-place?", "Not stable. It is in-place."],
      ["Which partition scheme is used?", "Lomuto: pivot is the last element, i marks the end of the 'smaller than pivot' part."],
      ["Quick sort vs merge sort?", "Quick sort is in-place and usually faster in practice. Merge sort is stable and always O(n log n) but needs O(n) extra space."],
      ["Why sys.setrecursionlimit(10000)?", "In the worst case the recursion depth reaches n, and Python's default limit is 1000."]
    ],
  },
  {
    n: 5,
    slug: "nqueens",
    group: "daa",
    lang: "C++",
    kind: "code",
    file: "05-nqueens.cpp",
    source: "pdf",
    ps: "Write a program for Queens matrix having first Queen placed. Use backtracking to place remaining Queens to generate the final 8-queen's matrix.",
    steps: [
      "Save as nqueens.cpp",
      "Compile: g++ nqueens.cpp -o nqueens",
      "Run: ./nqueens",
      "Enter the first queen's row and column, e.g. 0 0"
    ],
    viva: [
      ["What is the N-Queens problem?", "Place N queens on an N×N board so no two attack each other: no shared row, column or diagonal."],
      ["What is backtracking?", "Try a choice and go forward. If it leads to a dead end, undo it (backtrack) and try the next choice."],
      ["How is a position checked as safe?", "No queen in the same row, same column, or on a diagonal: |r1 − r2| == |c1 − c2|."],
      ["How is the first queen handled?", "It is placed from the user's input, and its column is skipped while the others are placed column by column."],
      ["Time complexity?", "O(N!) in the worst case."],
      ["Space complexity?", "O(N²) for the board and O(N) for the recursion stack."],
      ["How many solutions does 8-queens have?", "92 in total, 12 unique if rotations and reflections are ignored."],
      ["For which N is there no solution?", "N = 2 and N = 3."],
      ["Backtracking vs brute force?", "Brute force tries every full placement. Backtracking stops a path as soon as it becomes invalid (pruning)."],
      ["What is a state space tree?", "A tree of all partial solutions. Backtracking does a DFS on it and cuts dead branches."],
      ["Other backtracking problems?", "Sudoku, graph colouring, sum of subsets, Hamiltonian cycle."]
    ],
  },
  {
    n: 6,
    slug: "knapsack01",
    group: "daa",
    lang: "Python",
    kind: "code",
    file: "06-knapsack-01.py",
    source: "syllabus",
    ps: "Write a program to solve a 0-1 Knapsack problem using dynamic programming or branch and bound strategy.",
    steps: [
      "Save as knapsack01.py",
      "Run: python3 knapsack01.py",
      "Sample input: 4 items, values 1 2 5 6, weights 2 3 4 5, capacity 8"
    ],
    viva: [
      ["What is the 0/1 knapsack problem?", "Each item is taken fully (1) or not at all (0), to get maximum value within the capacity."],
      ["Why dynamic programming?", "It has overlapping subproblems and optimal substructure, and greedy does not give the optimal answer."],
      ["The DP formula?", "dp[i][w] = max(value[i] + dp[i-1][w - weight[i]], dp[i-1][w]) if the item fits, else dp[i-1][w]."],
      ["Time and space complexity?", "O(n × W) for both, where W is the capacity."],
      ["Why is it called pseudo-polynomial?", "The time depends on the number W itself, not only on the number of items."],
      ["How are the selected items found?", "Trace back from dp[n][W]: if a cell differs from the cell above it, that item was taken."],
      ["What is branch and bound?", "Explore the decision tree, compute an upper bound for each node (using fractional knapsack) and cut nodes that cannot beat the best so far."],
      ["Example where greedy fails?", "Capacity 50, items (10 kg, 60), (20 kg, 100), (30 kg, 120). Greedy by ratio gives 160, the optimum is 220."],
      ["What is dynamic programming?", "Solve each subproblem once, store the answer in a table, and reuse it."]
    ],
  },
  {
    n: 7,
    slug: "uber",
    group: "ml",
    lang: "Python",
    kind: "code",
    file: "07-uber.py",
    source: "list",
    ps: "Predict the price of the Uber ride from a given pickup point to the agreed drop-off location. Perform following tasks: 1. Pre-process the dataset. 2. Identify outliers. 3. Check the correlation. 4. Implement linear regression and random forest regression models. Evaluate the models and compare their respective scores like R2, RMSE, etc.",
    steps: [
      "Get uber.csv: curl -O lp3-nine.vercel.app/data/uber.csv (or download it from Kaggle) and keep it in the same folder as the code",
      "Install: pip install pandas numpy matplotlib seaborn scikit-learn",
      "Run in Jupyter Notebook (best for plots), or python3 uber.py and close each plot window to continue",
      "Random forest on ~200,000 rows takes 10 seconds to 2 minutes, depending on the PC"
    ],
    viva: [
      ["What type of problem is this?", "Regression, because fare is a continuous number."],
      ["What preprocessing was done?", "Dropped key and Unnamed: 0, dropped null rows, split pickup_datetime into hour/day/month/year/weekday, removed invalid coordinates, added distance."],
      ["What is the haversine formula?", "It gives the distance between two latitude/longitude points on the Earth (radius 6371 km)."],
      ["What is an outlier?", "A value far from the rest of the data, like a negative fare or a 500 km ride."],
      ["How were outliers found and removed?", "Box plots to see them, then the IQR rule: drop values below Q1 − 1.5·IQR or above Q3 + 1.5·IQR."],
      ["What is IQR?", "Q3 − Q1, the range of the middle 50% of the data."],
      ["What is correlation?", "How two variables move together, from −1 to +1. Distance and fare have strong positive correlation."],
      ["What is linear regression?", "Fits a straight line y = b0 + b1·x1 + … that minimizes squared error."],
      ["What is random forest regression?", "An ensemble of many decision trees trained on random samples. The prediction is the average of all trees."],
      ["What is R2?", "Share of the variation in fare the model explains. 1 is perfect, 0 is no better than predicting the mean."],
      ["What is RMSE?", "Root of the mean squared error: the typical prediction error, in dollars."],
      ["Which model is better?", "Usually random forest: higher R2 and lower RMSE, because it captures non-linear patterns."],
      ["Why split into train and test?", "To check the model on data it has never seen. Here 80% train, 20% test."],
      ["What is overfitting?", "The model memorizes the training data, scores well on it but poorly on new data."]
    ],
  },
  {
    n: 8,
    slug: "spam",
    group: "ml",
    lang: "Python",
    kind: "code",
    file: "08-spam.py",
    source: "list",
    ps: "Classify the email using the binary classification method. Email Spam detection has two states: a) Normal State – Not Spam, b) Abnormal State – Spam. Use K-Nearest Neighbors and Support Vector Machine for classification. Analyze their performance.",
    steps: [
      "Get emails.csv: curl -O lp3-nine.vercel.app/data/emails.csv (or download it from Kaggle) and keep it in the same folder as the code",
      "Install: pip install pandas scikit-learn",
      "Run: python3 spam.py (or Jupyter)",
      "SVM on 3000 word columns can take up to a minute"
    ],
    viva: [
      ["What is binary classification?", "Predicting one of two classes. Here spam (1) or not spam (0)."],
      ["What does the dataset contain?", "5172 emails. Each column is the count of a common word, and the last column, Prediction, is the label."],
      ["How does KNN work?", "It finds the K closest training emails (Euclidean distance) and takes the majority class."],
      ["How does SVM work?", "It finds the hyperplane that separates the two classes with the maximum margin."],
      ["What are support vectors?", "The points closest to the hyperplane. They decide where the margin is."],
      ["What is a kernel?", "A function that lets SVM separate data that is not linearly separable: linear, polynomial, RBF."],
      ["Why scale the features?", "Both KNN and SVM use distances, so large-valued features would dominate otherwise."],
      ["What is a confusion matrix?", "A table of TN, FP, FN and TP: correct and wrong predictions for each class."],
      ["Precision and recall?", "Precision = TP/(TP+FP): of emails marked spam, how many were spam. Recall = TP/(TP+FN): of real spam, how many were caught."],
      ["What is F1 score?", "The harmonic mean of precision and recall."],
      ["Which performed better?", "Usually SVM. KNN struggles with thousands of features (curse of dimensionality)."],
      ["How do you choose K?", "Try several values and pick the one with the lowest error. Odd K avoids ties."],
      ["Why is KNN called a lazy learner?", "It does no training. It stores the data and does all the work at prediction time."]
    ],
  },
  {
    n: 9,
    slug: "churn",
    group: "ml",
    lang: "Python",
    kind: "code",
    file: "09-churn.py",
    source: "list",
    ps: "Given a bank customer, build a neural network-based classifier that can determine whether they will leave or not in the next 6 months. Dataset: 10,000 sample points with 14 distinct features such as CustomerId, CreditScore, Geography, Gender, Age, Tenure, Balance, etc. Perform following steps: 1. Read the dataset. 2. Distinguish the feature and target set and divide the data set into training and test sets. 3. Normalize the train and test data. 4. Initialize and build the model. Identify the points of improvement and implement the same. Print the accuracy score and confusion matrix.",
    steps: [
      "Get Churn_Modelling.csv: curl -O lp3-nine.vercel.app/data/Churn_Modelling.csv (or download it from Kaggle) and keep it in the same folder as the code",
      "Install: pip install pandas scikit-learn tensorflow",
      "If tensorflow will not install, your Python is too new: use Google Colab (TensorFlow is already there) and upload the CSV",
      "Run: python3 churn.py (or Jupyter). Training takes 1–3 minutes"
    ],
    viva: [
      ["What is the problem?", "Binary classification: will the customer leave the bank (Exited = 1) or stay (0)."],
      ["Features and target?", "Target is Exited. Features are CreditScore, Geography, Gender, Age, Tenure, Balance, NumOfProducts, HasCrCard, IsActiveMember, EstimatedSalary."],
      ["Why drop RowNumber, CustomerId and Surname?", "They identify a person but say nothing about leaving, so they only add noise."],
      ["Why get_dummies (one-hot encoding)?", "A neural network needs numbers. Geography and Gender become 0/1 columns."],
      ["Why normalize?", "Balance is around 100000 and Tenure around 5. Scaling puts them on the same range so training converges faster."],
      ["What does StandardScaler do?", "z = (x − mean) / standard deviation, so each feature has mean 0 and std 1."],
      ["Why fit the scaler on train data only?", "So no information from the test set leaks into training."],
      ["What is a neural network?", "Layers of neurons. Each neuron takes a weighted sum of inputs and passes it through an activation function."],
      ["ReLU and sigmoid?", "ReLU = max(0, x), used in hidden layers. Sigmoid squashes output to 0–1, read as the probability of leaving."],
      ["Loss and optimizer used?", "Binary cross-entropy loss and the Adam optimizer (adaptive learning rate)."],
      ["Epoch and batch size?", "Epoch = one full pass over the training data. Batch size = samples used per weight update (32)."],
      ["What improvements were implemented?", "Two bigger hidden layers (64, 32), Dropout 0.3, up to 100 epochs with a validation split, and EarlyStopping."],
      ["What is EarlyStopping?", "Stops training when validation loss stops improving for 10 epochs and keeps the best weights, which prevents overfitting."],
      ["Why set_random_seed(42)?", "Neural network weights start random. A fixed seed gives the same result on every run."],
      ["What is Dropout?", "Randomly switches off some neurons during training so the model does not overfit."],
      ["Why is accuracy alone not enough?", "The data is imbalanced (about 80% stay). The confusion matrix shows how many leavers were missed."]
    ],
  },
  {
    n: 10,
    slug: "gradient",
    group: "ml",
    lang: "Python",
    kind: "code",
    file: "10-gradient-descent.py",
    source: "list",
    ps: "Implement Gradient Descent Algorithm to find the local minima of a function. For example, find the local minima of the function y=(x+3)² starting from the point x=2.",
    steps: [
      "Install: pip install numpy matplotlib",
      "Run: python3 gradient.py",
      "A plot shows the curve and the red path of x values"
    ],
    viva: [
      ["What is gradient descent?", "An iterative method that moves step by step opposite to the slope to reach a minimum."],
      ["Update rule?", "x = x − learning_rate × dy/dx."],
      ["Derivative of y = (x+3)²?", "dy/dx = 2(x + 3)."],
      ["What is the answer?", "Local minimum at x = −3, where y = 0."],
      ["What is the learning rate?", "The step size. Too big overshoots or diverges, too small is very slow. Here 0.01."],
      ["When does the loop stop?", "When x changes by less than the precision 0.000001, or after 10000 iterations."],
      ["Why move in the negative gradient direction?", "The gradient points uphill. The negative gradient points downhill, toward the minimum."],
      ["Local vs global minimum?", "Local is lowest in its neighbourhood, global is lowest overall. (x+3)² is convex, so its local minimum is also global."],
      ["Where is gradient descent used in ML?", "To minimize the loss when training linear regression, logistic regression and neural networks."],
      ["Types of gradient descent?", "Batch (all data per step), stochastic (one sample per step), mini-batch (a small batch per step)."]
    ],
  },
  {
    n: 11,
    slug: "knn",
    group: "ml",
    lang: "Python",
    kind: "code",
    file: "11-knn.py",
    source: "list",
    ps: "Implement K-Nearest Neighbors algorithm on diabetes.csv dataset. Compute confusion matrix, accuracy, error rate, precision and recall on the given dataset.",
    steps: [
      "Get diabetes.csv: curl -O lp3-nine.vercel.app/data/diabetes.csv (or download it from Kaggle) and keep it in the same folder as the code",
      "Install: pip install pandas numpy scikit-learn",
      "Run: python3 knn.py"
    ],
    viva: [
      ["Steps of KNN?", "Choose K, compute the distance from the new point to every training point, take the K nearest, majority vote."],
      ["Which distance is used?", "Euclidean: √Σ(xi − yi)²."],
      ["Why replace zeros in Glucose, BloodPressure, BMI etc.?", "These cannot really be 0, so zeros are missing values. They are replaced by the column mean."],
      ["Layout of the confusion matrix?", "[[TN, FP], [FN, TP]]: rows are actual, columns are predicted."],
      ["Accuracy and error rate?", "Accuracy = (TP + TN) / total. Error rate = 1 − accuracy = (FP + FN) / total."],
      ["Precision and recall?", "Precision = TP / (TP + FP). Recall = TP / (TP + FN)."],
      ["Which matters more for diabetes?", "Recall, because missing a diabetic patient (false negative) is worse than a false alarm."],
      ["Effect of K?", "Small K is noisy (overfits), large K over-smooths. Pick the K with the lowest error."],
      ["Why an odd K?", "To avoid ties in a two-class vote."],
      ["Why scale the data?", "KNN uses distance, so large-range columns like Insulin would dominate."],
      ["Type I and Type II error?", "Type I = false positive. Type II = false negative."],
      ["Why is KNN non-parametric and lazy?", "It assumes nothing about the data's shape and does not train. It just stores the data."]
    ],
  },
  {
    n: 12,
    slug: "kmeans",
    group: "ml",
    lang: "Python",
    kind: "code",
    file: "12-kmeans.py",
    source: "list",
    ps: "Implement K-Means clustering/ hierarchical clustering on sales_data_sample.csv dataset. Determine the number of clusters using the elbow method.",
    steps: [
      "Get sales_data_sample.csv: curl -O lp3-nine.vercel.app/data/sales_data_sample.csv (or download it from Kaggle) and keep it in the same folder as the code",
      "Install: pip install pandas matplotlib scikit-learn",
      "Run: python3 kmeans.py (or Jupyter)"
    ],
    viva: [
      ["What is clustering?", "Unsupervised learning: grouping similar points together without any labels."],
      ["Steps of K-means?", "Choose k, pick k centroids, assign each point to its nearest centroid, move each centroid to the mean of its points, repeat until nothing changes."],
      ["What is WCSS?", "Within-cluster sum of squares: total squared distance of points from their centroid (inertia_)."],
      ["What is the elbow method?", "Plot WCSS for k = 1 to 10. The point where the drop suddenly slows (the elbow) is the best k."],
      ["What is k-means++?", "A smarter start that spreads the first centroids apart, giving better and faster results."],
      ["Why scale the features?", "K-means uses distance. SALES is in thousands and would dominate QUANTITYORDERED."],
      ["Why encoding='latin1'?", "The file has non-UTF-8 characters, so reading it with the default encoding fails."],
      ["What is n_init=10?", "K-means runs 10 times with different starting centroids and keeps the best result."],
      ["What is hierarchical clustering?", "It merges the closest clusters step by step into a tree (dendrogram). You don't need k in advance."],
      ["K-means vs hierarchical?", "K-means is fast but needs k. Hierarchical gives a dendrogram but is slow (O(n²) or more)."],
      ["Limitations of K-means?", "Needs k, sensitive to outliers and starting centroids, assumes round clusters."],
      ["Supervised vs unsupervised?", "Supervised learns from labelled data. Unsupervised finds structure in data with no labels."]
    ],
  },
  {
    n: 13,
    slug: "metamask",
    group: "bt",
    lang: "Steps",
    kind: "steps",
    file: "13-metamask.txt",
    source: "list",
    ps: "Installation of MetaMask and study spending Ether per transaction.",
    steps: [
      "No code: the numbered steps are the practical itself, do them in Chrome",
      "Show the examiner the confirmed transaction and its fee on Etherscan"
    ],
    viva: [
      ["What is MetaMask?", "A browser extension and mobile crypto wallet for Ethereum that also connects websites (dApps) to the blockchain."],
      ["What is the Secret Recovery Phrase?", "12 words that can regenerate all your private keys. Anyone with it owns the wallet, so never share it."],
      ["Public key, private key and address?", "The private key signs transactions and is secret. The public key comes from it, and the address (0x + 40 hex) comes from the public key."],
      ["What is gas?", "The unit of computation work on Ethereum. Every operation costs some gas."],
      ["How is the transaction fee calculated?", "Fee = gas used × gas price. A plain ETH transfer uses 21,000 gas."],
      ["What is Gwei?", "A small unit of Ether: 1 Gwei = 10⁻⁹ ETH. Gas prices are quoted in Gwei."],
      ["What is the gas limit?", "The maximum gas you allow a transaction to use. Unused gas is refunded."],
      ["Base fee and priority fee?", "Since EIP-1559 the base fee is burned and the priority fee (tip) goes to the validator."],
      ["What is a testnet?", "A practice Ethereum network (Sepolia) whose ETH has no real value."],
      ["What is a faucet?", "A website that gives free test ETH on a testnet."],
      ["What is Etherscan?", "A block explorer: a website to look up any transaction, address or block."],
      ["Ether spent per transaction?", "The amount sent plus the transaction fee."]
    ],
  },
  {
    n: 14,
    slug: "wallet",
    group: "bt",
    lang: "Steps",
    kind: "steps",
    file: "14-wallet.txt",
    source: "list",
    ps: "Create your own wallet using Metamask for crypto transactions.",
    steps: [
      "No code: the numbered steps are the practical itself, do them in Chrome",
      "Show the examiner both accounts, the confirmed transfer and its details on Etherscan"
    ],
    viva: [
      ["What is a crypto wallet?", "Software that stores your private keys and signs transactions. The coins themselves stay on the blockchain."],
      ["Custodial vs non-custodial wallet?", "Custodial: a company (an exchange) holds your keys. Non-custodial: you hold them. MetaMask is non-custodial."],
      ["Hot vs cold wallet?", "Hot is connected to the internet (MetaMask). Cold is offline (hardware wallet like Ledger), which is safer."],
      ["What is an Ethereum address?", "0x followed by 40 hex characters (20 bytes), derived from the public key."],
      ["Fields of a transaction?", "From, to, value, gas limit, gas price, nonce, data and signature."],
      ["What is a nonce?", "A counter of transactions sent from an account. It stops the same transaction being replayed."],
      ["Seed phrase vs private key?", "The seed phrase generates all accounts in the wallet. A private key controls only one account."],
      ["How do you receive crypto?", "Share your public address or QR code. Never share the private key or phrase."],
      ["When is a transaction confirmed?", "When a validator includes it in a block that gets added to the chain."],
      ["What is Import account?", "Adding an existing account to MetaMask using its private key."]
    ],
  },
  {
    n: 15,
    slug: "bank",
    group: "bt",
    lang: "Solidity",
    kind: "code",
    file: "15-bank.sol",
    source: "syllabus",
    ps: "Write a smart contract on a test network, for Bank account of a customer for following operations: Deposit money, Withdraw Money, Show balance.",
    steps: [
      "Open remix.ethereum.org > File explorer > new file Bank.sol > paste the code",
      "Solidity compiler tab > compiler 0.8.x > Compile Bank.sol",
      "Deploy & run tab > Environment: Remix VM (or Injected Provider - MetaMask on Sepolia for a real test network) > Deploy",
      "Deposit: set VALUE to 1 Ether (above the Deploy button) > click deposit",
      "Show balance: click getBalance (shown in wei: 1 Ether = 10^18 wei)",
      "Withdraw: enter 500000000000000000 (0.5 Ether) next to withdraw > click > getBalance again",
      "Open a transaction in the Remix terminal to see gas, transaction cost and execution cost"
    ],
    viva: [
      ["What is a smart contract?", "A program stored on the blockchain that runs automatically when called. Nobody can change it after deployment."],
      ["What does payable mean?", "The function can receive Ether with the call. deposit is payable."],
      ["msg.sender and msg.value?", "msg.sender is the address calling the function. msg.value is the Ether (in wei) sent with it."],
      ["What is a mapping?", "A key → value store. Here address → balance."],
      ["What does require do?", "Checks a condition. If false, the transaction reverts with the message and remaining gas is returned."],
      ["How is money withdrawn?", "payable(msg.sender).transfer(amount) sends Ether back to the caller."],
      ["Why reduce the balance before transfer?", "Checks-effects-interactions pattern. It protects against re-entrancy attacks."],
      ["What does view mean?", "The function only reads data. Calling it from outside costs no gas."],
      ["What is wei?", "The smallest unit of Ether. 1 Ether = 10^18 wei."],
      ["Remix VM vs Injected Provider?", "Remix VM is a fake chain in the browser. Injected Provider uses MetaMask to deploy on a real network like Sepolia."],
      ["What is the EVM?", "The Ethereum Virtual Machine, which runs compiled contract bytecode on every node."],
      ["What does pragma solidity ^0.8.0 mean?", "Compile with version 0.8.0 or newer but below 0.9.0."]
    ],
  },
  {
    n: 16,
    slug: "student",
    group: "bt",
    lang: "Solidity",
    kind: "code",
    file: "16-student.sol",
    source: "list",
    ps: "Write a program in solidity to create Student data. Use the following constructs: Structures, Arrays, Fallback. Deploy this as smart contract on Ethereum and Observe the transaction fee and Gas values.",
    steps: [
      "Open remix.ethereum.org > new file Student.sol > paste the code",
      "Compile with 0.8.x",
      "Deploy & run > Environment: Remix VM (or Injected Provider - MetaMask on Sepolia) > Deploy",
      "addStudent: enter 1, \"Amit\", 90 > transact",
      "getStudent: enter 0 > call. getCount shows the number of students",
      "Fallback: under Low level interactions put CALLDATA 0x1234 > Transact. The Received event shows in the logs",
      "Observe gas: expand the transaction in the Remix terminal > gas, transaction cost, execution cost. On Sepolia also see the fee in MetaMask / Etherscan"
    ],
    viva: [
      ["What is a struct?", "A custom data type that groups related fields. Here rollNo, name and marks."],
      ["What kind of array is used?", "A dynamic array Student[] that grows with push()."],
      ["What is a fallback function?", "Runs when a call matches no function name, or data is sent that the contract does not understand."],
      ["Fallback vs receive?", "receive runs for plain Ether with empty calldata. fallback runs for unknown function calls (or Ether with data)."],
      ["Why are fallback and receive external payable?", "They are only called from outside, and payable lets them accept Ether."],
      ["What is an event?", "A log entry written to the blockchain with emit. Apps can listen to it, and it is cheaper than storage."],
      ["memory vs storage?", "storage is permanent and saved on the chain (costly). memory is temporary for the function call."],
      ["What does public on the array do?", "Solidity creates a getter students(index) automatically."],
      ["Transaction cost vs execution cost?", "Transaction cost = full gas for sending the transaction. Execution cost = gas for running the code only."],
      ["Why does getStudent cost no gas?", "It is a view function called locally, so no transaction is created."],
      ["Why does addStudent cost gas?", "It changes blockchain state (storage), so it must be mined in a transaction."],
      ["What is the SPDX line?", "A license identifier. The compiler warns if it is missing."]
    ],
  },
  {
    n: 17,
    slug: "survey",
    group: "bt",
    lang: "Notes",
    kind: "notes",
    file: "17-survey.txt",
    source: "list",
    ps: "Write a survey report on types of Blockchains and its real time use cases.",
    steps: [
      "No code: the notes are the report content",
      "Write it as: introduction, four types with examples, comparison table, use cases, conclusion"
    ],
    viva: [
      ["What is a blockchain?", "A distributed, append-only ledger. Each block stores the previous block's hash, so past data cannot be changed secretly."],
      ["Types of blockchain?", "Public, private, consortium and hybrid."],
      ["Public blockchain?", "Anyone can join, read and validate. Fully decentralized but slow. Bitcoin, Ethereum."],
      ["Private blockchain?", "Run by one organization, only invited members. Fast but centralized. Hyperledger Fabric."],
      ["Consortium blockchain?", "Run by a group of organizations together. R3 Corda, used by banks."],
      ["Hybrid blockchain?", "Private data with public verification. XinFin, Dragonchain."],
      ["What is a consensus mechanism?", "The rule nodes use to agree on the next block: Proof of Work, Proof of Stake, PBFT."],
      ["PoW vs PoS?", "PoW: miners solve puzzles using electricity (Bitcoin). PoS: validators lock up coins as stake (Ethereum now)."],
      ["Why is blockchain immutable?", "Changing one block changes its hash, which breaks every block after it, and the majority of nodes reject it."],
      ["Real-time use cases?", "Payments (Ripple), supply chain (Walmart + IBM Food Trust), health records, e-voting, digital identity, land records, NFTs."],
      ["What is a smart contract?", "Code on the blockchain that runs automatically when its conditions are met."],
      ["What is a hash?", "A fixed-size fingerprint of data (SHA-256). Any change in the data gives a completely different hash."]
    ],
  },
];

const plotSlugs = new Set(["uber", "gradient", "kmeans"]);
const plotViva: [string, string] = [
  "Why does a graph window open and the program pause?",
  "plt.show() opens each graph in a window and waits until you close it. In Jupyter the graph shows inside the notebook instead.",
];

const list: Practical[] = raw.map((p) => {
  const dataset = datasets.find((d) => d.file === datasetFor[p.slug]);
  const viva: [string, string][] = dataset
    ? [[`Which dataset is used?`, `${dataset.file}: ${dataset.rows} rows × ${dataset.cols} columns. ${dataset.about}.`], ...p.viva]
    : p.viva;
  if (plotSlugs.has(p.slug)) viva.push(plotViva);
  return { ...p, viva, dataset, output: outputs[p.slug] ?? [] };
});

export const practicals = list;

export function getCode(p: Practical) {
  return code[p.file];
}

export function findPractical(id: string) {
  const key = id.toLowerCase();
  return list.find((p) => String(p.n) === key || p.slug === key);
}

export function getCodeHtml(p: Practical) {
  return codeHtml[p.file];
}

export function fileName(p: Practical) {
  const ext = p.file.split(".").pop();
  return ext === "txt" ? `${p.slug}.txt` : `${p.slug}.${ext}`;
}
