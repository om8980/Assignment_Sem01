### Section - A

# Q.1

True
False
True
False

# Q.2

True
False
True
False

# Q.3

# GoodMorning
# Good Morning

# Q.4

first = [1, 2]
second = [3, 4]

result = first + second

print(result)  # [1,2,3,4]
print(first)   # [1,2]
print(second)  # [3,4]

# Q.5

# [10, 20, 30]
# 3

# Q.6

# ['Aarav', 18, True, 75.5]
# <class 'int'>
# <class 'bool'>

# Q.7

a = 10
b = a

b += 1

print(a) # 10
print(b) # 11

# Q.8

first = [1, 2, 3]
second = first

second += [4]

print(first)   # [1, 2, 3, 4]
print(second)  # [1, 2, 3, 4]
print(first is second)  # True

# Q.9

first = [5, 10, 15]
second = first

second.append(20)

print(first)  # [5, 10, 15, 20]
print(second) # [5, 10, 15, 20]
print(id(first) == id(second)) # True

# Q.10

first = [1, 2, 3]
second = first.copy()

second.append(4)

print(first)  # [1, 2, 3]
print(second) # [1, 2, 3, 4]
print(first is second) # False
print(first == second) # False

# Q.11

first = ["red", "green", "blue"]
second = first.copy()

print(first == second)  # True
print(first is second)  # False
print(id(first) == id(second)) # False

# Q.12

numbers = [10, 30, 40]

numbers.insert(1, 20)
numbers.insert(0, 5)

print(numbers) # [5,10,20,30,40]

# Q.13 imp

numbers = [0, 1]

numbers.insert(5, 2)

print(numbers)    # [0, 1, 2]
print(numbers[2]) # 2

# Q.14

first = [1, 2]
second = [3, 4]

first.extend(second)

print(first)   # [1, 2, 3, 4]
print(second)  # [3,4]

# Q.15

numbers = []

numbers.extend([1, 2])
numbers.extend([[3, 4]])

print(numbers) # [1, 2, [3,4]]
print(len(numbers)) # 3
print(numbers[2]) # [3,4]

# Q.16

# [10, 20, 30]
# 40

# Q.17

# [10, 30, 40, 50]
# 20

# Q.18

# [1, 2, 3, 2, 4]
# 2

# Q.19

# [10, 30, 40, 50]

# Q.20

# [10, 50, 60]

# Q.21

numbers = [1, 2, 3, 4]

numbers.clear()

print(numbers)      # []
print(len(numbers)) # 0

# Q.22

# 1
# 4

# Q.23

# 3
# 2
# 0

# Q.24

# [5, 10, 10, 13, 20, 34]
# ['apple', 'ball', 'cat']

# Q.25

# [1, 2, 5, 8]
# [8, 5, 2, 1]
# [1, 8, 2, 5]
