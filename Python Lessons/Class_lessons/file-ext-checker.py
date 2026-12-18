import os
import time
os.system("cls")
# File type checker for file extensions

# Ask user for a file name
file_name = input("Enter a file name (with extension): ")

print()
time.sleep(1)

print("Checking file type...")
time.sleep(1)

print()

# Split the file name into name and extension
file_parts = file_name.rsplit('.', 1)

# Get the file name and extension
file_name = file_parts[0]
file_extension = file_parts[1]

match file_extension:
    case "txt":
        print(f"{file_name}.{file_extension} is a text file.")
    case "jpg" | "jpeg" | "png":
        print(f"{file_name}.{file_extension} is an image file.")
    case "pdf" | "docx" | "doc":
        print(f"{file_name}.{file_extension} is a document file.")

print()