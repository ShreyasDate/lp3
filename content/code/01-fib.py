calls = 0


def fib_recursive(n):
    global calls
    calls += 1
    if n <= 1:
        return n
    return fib_recursive(n - 1) + fib_recursive(n - 2)


def fib_iterative(n):
    a, b = 0, 1
    steps = 0
    for _ in range(n):
        print(a, end=" ")
        a, b = b, a + b
        steps += 1
    print("\nSteps:", steps)


n = int(input("Enter number of terms: "))

print("Non-recursive:")
fib_iterative(n)

print("Recursive:")
for i in range(n):
    print(fib_recursive(i), end=" ")
print("\nFunction calls:", calls)
