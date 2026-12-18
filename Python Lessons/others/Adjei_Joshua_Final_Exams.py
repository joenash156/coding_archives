vowels = "aeiouAEIOU"

student_responses = []

def score_report(students_responses:list):
    return students_responses

def data_processing(responses:list):
    filtered_responses = []
    for response in responses:
        response = response.split(":")
        name = response[0]
        for vowel in vowels:
            if name.startswith(vowel):
                filtered_responses.append(response)
                
    return filtered_responses

#print(data_processing(["Ama:True,False,True","eRIC:False,False,True","Yaw:False,True,False"]))

def split_responses(responses:list):
    reports = []
    answer_tokens = []
    answer_tokens1 = []
    for response in responses:
        response = response.split(":")
        name = response[0]
        if len(name) < 3:
            name = "x" + name
            ID = name[:-4:-1] + str(len(name))         
        else:
            ID = name[:-4:-1] + str(len(name))
    

         # Transform answers to string
         
        answers = response[1]
        answers = answers.split(",")
        
        for answer in answers:
            if answer == "True":
                answer = 1
                answer_tokens.append(answer)
            elif answer == "False":
                answer = 0
                answer_tokens.append(answer)            
            else:
                continue
        
        reports.append(f"{ID} |  | ")
            
        
            
    return answer_tokens
        
            
print(split_responses(["Ama:True,False,True","eRIC:False,False,True","Yaw:False,True,False"]))


def pivot_shuffle(data:list, k:int):
    left = []
    middle = []
    right = []
    for i in data[:k]:
        left.append(i)
    for j in data[k:-k]:
        middle.append(j)
    for n in data[-k:]:
        right.append(n)
    
    right = left
    
    right = right[::-1]
    
    for i in range(len(right)):
        if right[i] in right[i+1:]:
            right[i+1:].remove(right[i])
    
    
    
    
#print(pivot_shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9, 10], 3))
        