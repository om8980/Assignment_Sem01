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


# Q.26 & 27

numbers = [12, 25, 38, 45, 50, 63]

num = int(input("Number :"))

if num in numbers:
    print(num, "is present in the list.")
else:
    print(num, "is not present in the list.")


# Q.28

num1 = input("Name1 : ")
num2 = input("Name2 : ")

fullname = num1 + " " + num2
print("Full Name : ", fullname)


# Q.29

first = [10, 20, 30]
second = [40, 50, 60]

combinelist = first + second
print(combinelist)


# Q.30 imp

lista = []
numwant = int(input("How many number do you want add : ",))

for i in range(numwant):
    numberapp = int(input("Enater-Number {}:".format(i+1)))
    lista.append(numberapp)

print(lista)

# Q.31

liststudent = []
numstudent = int(input("How many student do you want to add : "))

for i in range(numstudent):
    studentname = input("Enter a student name {}:".format(i+1))
    liststudent.append(studentname)
print(liststudent)



# Q32. Create a List of Even Numbers (imp)

om = []
new = []

num = int(input("How many number do want to enter?"))

for i in range(0, num):
    number = int(input("Enter number= "))
    om.append(number)
    if om[i] % 2 == 0:
        new.append(om[i])

print("Orignal List :", om)
print("New List :",new)


# Q.33

first = [10, 20, 30]
second = first
second.append(40)

print(first) # [10, 20, 30, 40]
print(second) # [10, 20, 30, 40]
print(first==second) # True


# Q.34

original = [2, 4, 6, 8]
copyoforiginal = original.copy()
print(id(original)==id(copyoforiginal)) # false


# Q.35

original1 = [[1, 2], [3, 4]]
copied1 = original1.copy()

copied1[0].append(5)
copied1[1]=[7, 8]

print(original1)
print(copied1)


# Q.36

numbers = [10, 20, 40, 50]

numbers.insert(2,30)
print(numbers)


# Q.37

names = ["Riya", "Aman", "Karan"]
name = input("Name : ")
names.insert(0,name)
print(names)


# Q.38

morning_batch = ["Aarav", "Riya", "Kabir"]
evening_batch = ["Meera", "Dev"]

morning_batch.extend(evening_batch)
print(morning_batch)


# Q.39

list1 = []

list1.extend([10, 20])
list1.extend([30, 40, 50])

print(list1)
print(len(list1))


# Q40

numbers = [10, 20, 30, 40, 50]

removed = numbers.pop()

print("Updated list:", numbers)
print("Removed value:", removed)


# Q41

numbers = [5, 10, 15, 20, 25, 30]

index = int(input("Enter index to remove: "))

removed = numbers.pop(index)

print("Removed value:", removed)
print("Updated list:", numbers)


# Q42

numbers = [10, 20, 30, 20, 40, 20]

value = int(input("Enter value to remove: "))

numbers.remove(value)

print("Updated list:", numbers)


# Q43

numbers = [10, 20, 30, 40, 50, 60, 70]

del numbers[1]
del numbers[2:4]

print("Final list:", numbers)


# Q44

subjects = ["Python", "Maths", "English", "Physics"]

subjects.clear()

print("Subjects:", subjects)
print("Length:", len(subjects))


# Q45

numbers = [12, 25, 18, 25, 30, 25]

num = int(input("Enter number to search: "))

print("First occurrence index:", numbers.index(num))


# Q46

numbers = [2, 4, 2, 6, 2, 8, 4, 10]

num = int(input("Enter number: "))

count = numbers.count(num)

print("{} occurs {} times.".format(num, count))


# Q47

numbers = [45, 12, 78, 23, 9, 56]

numbers.sort()
print("Ascending order:", numbers)

numbers.sort(reverse=True)
print("Descending order:", numbers)


# Q48

names = ["Rohan", "Aman", "Meera", "Karan", "Asha"]

names.sort()

print("Sorted names:", names)


# Q49

numbers = [10, 30, 20, 50, 40]

print("Before reverse:", numbers)

numbers.reverse()

print("After reverse:", numbers)


# Q50

matrix = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
]

print("First element:", matrix[0][0])

matrix[0][0] = 10

print("\nUpdated matrix:", matrix)

print("\nMatrix elements:")

for row in matrix:
    for element in row:
        print(element)
