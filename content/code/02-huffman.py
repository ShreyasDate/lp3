class Node:
    def __init__(self, freq, symbol, left=None, right=None):
        self.freq = freq
        self.symbol = symbol
        self.left = left
        self.right = right
        self.huff = ""


def print_nodes(node, val=""):
    new_val = val + str(node.huff)
    if node.left:
        print_nodes(node.left, new_val)
    if node.right:
        print_nodes(node.right, new_val)
    if not node.left and not node.right:
        print(f"{node.symbol} -> {new_val}")


chars = ["a", "b", "c", "d", "e", "f", "g"]
freq = [4, 7, 12, 14, 17, 43, 54]

nodes = [Node(freq[i], chars[i]) for i in range(len(chars))]

while len(nodes) > 1:
    nodes = sorted(nodes, key=lambda x: x.freq)
    left = nodes.pop(0)
    right = nodes.pop(0)
    left.huff = 0
    right.huff = 1
    nodes.append(Node(left.freq + right.freq, left.symbol + right.symbol, left, right))

print_nodes(nodes[0])
