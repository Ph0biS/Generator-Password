import string
import random
def repeat(rep):
    groups=[
        string.ascii_lowercase,
        string.ascii_uppercase,
        string.digits,
        string.punctuation
    ]
    if rep:
        groups[0]=groups[0].replace('i','').replace('l','').replace('o','')
        groups[1]=groups[1].replace('O','')
        groups[2]=groups[2].replace('1','').replace('0','')
    return groups

def gen_group(dif,rep):
    groups=repeat(rep)
    group = []
    if dif==1:
        group.append(groups[0])
    elif dif==2:
        group.append(groups[0])
        group.append(groups[1])
        group.append(groups[2])
    elif dif==3:
        group.append(groups[0])
        group.append(groups[1])
        group.append(groups[2])
        group.append(groups[3])
    return group


def gen_pass(length,dif,rep):
    group=gen_group(dif,rep)
    passw = ""
    for i in range(len(group)):
        passw+= random.choice(group[i])
    for f in range(length-len(group)):
        gr=random.randint(0,len(group)-1)
        c=random.choice(group[gr])
        passw+=c
    passw=list(passw)
    random.shuffle(passw)
    random.shuffle(passw)
    random.shuffle(passw)
    return "".join(passw)

def col_pass(length,dif,col,passwords,rep):
    for x in range(col):
        passwords.append(gen_pass(length,dif,rep))
    return passwords


