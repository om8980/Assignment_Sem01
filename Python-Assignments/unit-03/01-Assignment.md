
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

# Q.6
