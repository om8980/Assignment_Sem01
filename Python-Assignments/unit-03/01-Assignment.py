
# Section - A

# Q.1

# 1.

def display_welcome():
    print("===================================")
    print("    Welcome to Python Programming")
    print("        Let's learn Functions!")
    print("===================================")

display_welcome()
display_welcome()
display_welcome()

# Q.2

def display_student_card(name,age,course):
    print(f"+----------------------------+")
    print(f"|        STUDENT CARD        |")
    print(f"+----------------------------+")
    print(f"| Name    : {name:<17}|")
    print(f"| Age     : {age:<17}|")
    print(f"| Course  : {course:<17}|")
    print(f"+----------------------------+")

display_student_card("Rahul", 18, "B.Tech")
display_student_card("Priys", 19, "BCA")
display_student_card("Aman", 20, "B.Sc")

# Q.3

def calculate_square(number):
    print("Square:", number ** 2)

def calculate_cube(number):
    print("Cube:", number ** 3)

def calculate_double(number):
    print("Double:", number * 2)

calculate_square(4)
calculate_cube(4)
calculate_double(4)

# Q.4

import math
def calculate_simple_interest(principal, rate, time):
    print("Principal :", principal)
    print("Rate :", rate, "%")
    print("Time :", time, "Year")
    print("Simple Intrest :", math.floor(principal*rate*time/100))
    print("Total Amount :", math.floor(principal*rate*time/100 + principal))
calculate_simple_interest(5000, 5, 2)
calculate_simple_interest(10000, 7, 3)
calculate_simple_interest(2500, 4, 1)

# Q.5

def check_even_odd(number):
    if number%2==0:
        print(number, "is an Even number.")
    else:
        print(number, "is an Odd number.")
check_even_odd(11)
check_even_odd(0)
check_even_odd(5)
check_even_odd(-7)

# Section - B

# Q.6

def find_largest(num1, num2):
    if num1>num2:
        print(num1)
    else:
        print(num2)

find_largest(25,40)
find_largest(90,15)
find_largest(12,12)
find_largest(-5,-2)

# 7.

def celsius_to_fahrenheit(celsius):
    fahrenheit = ((9//5)*celsius) + 32
    print(fahrenheit)

def fahrenheit_to_celsius(fahrenheit):
    celsius = (5//9)*(fahrenheit-32)
    print(celsius)

celsius_to_fahrenheit(0)
celsius_to_fahrenheit(25)
celsius_to_fahrenheit(100)
fahrenheit_to_celsius(32)
fahrenheit_to_celsius(68)
fahrenheit_to_celsius(98.6)

# 8. M.IMP baki che

def calculate_sum_1(a, b):
    print(a + b)


def calculate_sum_2(a, b):
    return a + b

# method-1

calculate_sum_1(10,20)
calculate_sum_2(10,20)

# method-2

result_1 = calculate_sum_1(10,20)

result_2 = calculate_sum_2(10,20)

print(result_1)
print(result_2)

# 9.

def calculate_result(mark_1, mark_2, mark_3, mark_4, mark_5):
    total = mark_1 + mark_2 + mark_3 + mark_4 + mark_5
    result = (total*100)/500
    print("Total :", total, "&", "Result :", result)

calculate_result(75,80,65,90,70)
calculate_result(100,95,90,85,80)
calculate_result(50,60,55,65,70)


# 10.

def rectangle_details(length, breadth):
    area = length*breadth
    perameter = 2 * (length + breadth)

    return area, perameter

area, perameter = rectangle_details(10,5)

print("Area:", area)
print("Perimeter:", perameter)

area, perameter = rectangle_details(8,4)

print("Area:", area)
print("Perimeter:", perameter)

area, perameter = rectangle_details(7,7)

print("Area:", area)
print("Perimeter:", perameter)
