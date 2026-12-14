def fractional_knapsack(value, weight, capacity):
    index = list(range(len(value)))
    ratio = [v / w for v, w in zip(value, weight)]
    index.sort(key=lambda i: ratio[i], reverse=True)

    max_value = 0
    fractions = [0] * len(value)
    for i in index:
        if weight[i] <= capacity:
            fractions[i] = 1
            max_value += value[i]
            capacity -= weight[i]
        else:
            fractions[i] = capacity / weight[i]
            max_value += value[i] * capacity / weight[i]
            break
    return max_value, fractions


n = int(input("Enter number of items: "))
value = [int(v) for v in input(f"Enter the values of the {n} items: ").split()]
weight = [int(w) for w in input(f"Enter the weights of the {n} items: ").split()]
capacity = int(input("Enter maximum weight: "))

max_value, fractions = fractional_knapsack(value, weight, capacity)
print("Maximum value of items that can be carried:", max_value)
print("Fractions in which the items should be taken:", fractions)
