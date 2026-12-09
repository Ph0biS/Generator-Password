import string
import random
def gen_group(dif):
    group = []
    if dif==1:
        group.append(string.ascii_lowercase)
    elif dif==2:
        group.append(string.ascii_lowercase)
        group.append(string.ascii_uppercase)
        group.append(string.digits)
    elif dif==3:
        group.append(string.ascii_lowercase)
        group.append(string.ascii_uppercase)
        group.append(string.digits)
        group.append(string.punctuation)
    return group


def gen_pass(length,dif):
    group=gen_group(dif)
    passw = ""
    for i in range(len(group)):
        passw+= random.choice(group[i])
    for f in range(length-len(group)):
        gr=random.randint(0,len(group)-1)
        c=random.choice(group[gr])
        passw+=c
    passw=list(passw)
    random.shuffle(passw)
    passw="".join(passw)
    return passw

def col_pass(length,dif,col):
    passwords=[]
    for x in range(col):
        passwords.append(gen_pass(length,dif))
    return passwords