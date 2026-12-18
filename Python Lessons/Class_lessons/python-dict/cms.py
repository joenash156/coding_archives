import os
os.system('cls')

contacts = {
  'Evans' : ['0233587362', 'evans.adu@gmail.com', 'Kumasi'],
  'Kelvin' : ['0546889721', 'kelvin12@gmail.com', 'Accra'],
  'Ama' : ['0251908735', 'amaappiah44@gmail.com', 'Kumasi'],
  'Precious' : ['0246890932', 'precious132@gmail.com', 'Lusaka'] 
}

with open('./python-dict/text.txt', "w") as file:
  for name, (phone, email, address) in contacts.items():
    contacts = f"{name}, {phone}, {email}, {address}\n"
    file.write(contacts)

with open('./python-dict/text.txt') as file:
  print(file.read())
  
print()