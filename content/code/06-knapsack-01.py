def knapsack(capacity, weight, value, n):
    dp = [[0] * (capacity + 1) for _ in range(n + 1)]
    for i in range(1, n + 1):
        for w in range(1, capacity + 1):
            if weight[i - 1] <= w:
                dp[i][w] = max(value[i - 1] + dp[i - 1][w - weight[i - 1]], dp[i - 1][w])
            else:
                dp[i][w] = dp[i - 1][w]

    selected = []
    w = capacity
    for i in range(n, 0, -1):
        if dp[i][w] != dp[i - 1][w]:
            selected.append(i)
            w -= weight[i - 1]
    return dp[n][capacity], selected[::-1]


n = int(input("Enter number of items: "))
value = [int(v) for v in input(f"Enter the values of the {n} items: ").split()]
weight = [int(w) for w in input(f"Enter the weights of the {n} items: ").split()]
capacity = int(input("Enter knapsack capacity: "))

max_value, selected = knapsack(capacity, weight, value, n)
print("Maximum value:", max_value)
print("Items selected:", selected)
