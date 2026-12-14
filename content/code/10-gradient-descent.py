import numpy as np
import matplotlib.pyplot as plt

cur_x = 2
rate = 0.01
precision = 0.000001
previous_step_size = 1
max_iters = 10000
iters = 0


def df(x):
    return 2 * (x + 3)


xs = [cur_x]
while previous_step_size > precision and iters < max_iters:
    prev_x = cur_x
    cur_x = cur_x - rate * df(prev_x)
    previous_step_size = abs(cur_x - prev_x)
    iters += 1
    xs.append(cur_x)
    print("Iteration", iters, "x =", cur_x)

print("Local minimum occurs at x =", cur_x)
print("Total iterations:", iters)

x = np.linspace(-8, 4, 100)
plt.plot(x, (x + 3) ** 2)
plt.scatter(xs, [(i + 3) ** 2 for i in xs], color="red", s=10)
plt.xlabel("x")
plt.ylabel("y = (x + 3)^2")
plt.title("Gradient Descent")
plt.show()
