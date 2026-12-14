import random
import sys
import time

sys.setrecursionlimit(10000)
comparisons = 0


def partition(a, low, high):
    global comparisons
    pivot = a[high]
    i = low - 1
    for j in range(low, high):
        comparisons += 1
        if a[j] <= pivot:
            i += 1
            a[i], a[j] = a[j], a[i]
    a[i + 1], a[high] = a[high], a[i + 1]
    return i + 1


def quick_sort(a, low, high):
    if low < high:
        p = partition(a, low, high)
        quick_sort(a, low, p - 1)
        quick_sort(a, p + 1, high)


def randomized_partition(a, low, high):
    r = random.randint(low, high)
    a[r], a[high] = a[high], a[r]
    return partition(a, low, high)


def randomized_quick_sort(a, low, high):
    if low < high:
        p = randomized_partition(a, low, high)
        randomized_quick_sort(a, low, p - 1)
        randomized_quick_sort(a, p + 1, high)


def run(sort, a, name):
    global comparisons
    comparisons = 0
    start = time.perf_counter()
    sort(a, 0, len(a) - 1)
    end = time.perf_counter()
    print(f"{name}: comparisons = {comparisons}, time = {end - start:.6f} s")
    if len(a) <= 20:
        print("Sorted:", a)


n = int(input("Enter number of elements: "))
data = [random.randint(1, 1000) for _ in range(n)]

print("\nRandom input (average case)")
run(quick_sort, data.copy(), "Deterministic")
run(randomized_quick_sort, data.copy(), "Randomized")

data.sort()
print("\nSorted input (worst case for deterministic)")
run(quick_sort, data.copy(), "Deterministic")
run(randomized_quick_sort, data.copy(), "Randomized")
