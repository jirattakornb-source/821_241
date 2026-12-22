let number1=5
let number2=8 
let condition = number1>= 3 && number2 >=10
console.log('result of condition:',condition)

let counter = 0
while (counter <=9){
    console.log('H1')
    counter++
}

for (let counter = 0; counter <10;counter++)
    console.log('hello2')

let age1 = 30
let age2 = 40

let ages = [10,20,30]
console.log ('ages',ages[0])
console.log ('ages',ages[2])

ages =[100]
console.log ('ages',ages[0])
let ages2 =[100]
ages2.push(40)
console.log ('ages2')  
ages2.pop()
console.log ('ages2')

let name_list =['aaa','bbb','ccc']
name_list.push('ddd')
console.log(name_list)

for(let index=0; index<name_list.length;index++){
    console.log('name_list',name_list[index])

    let student = [{
        age: 30,
        name: 'aa',
        grade: 'F'
    },{
         age: 50,
        name: 'bb',
        grade: 'A'
    }]

for(let index=0; index<student.length;index++){
    console.log('student',student[index].age)
    console.log('student',student[index].name)
    console.log('student',student[index].grade)
}
}

let score = 50
let grade = ''

function calculation_grade(score){
if (score >= 80) {
    grade = 'A'
}else if (score >= 70) {
    grade = 'B'
}else if (score >= 60) {
    grade = 'C'
}else if (score >= 50) {
    grade = 'D'
}else{
    grade = 'F'
}
return grade
}
let grade1 = calculation_grade(60)
console.log(grade1)

let scores = [10,20,30]
for (let index=0; index<scores.length;index++){
    console.log('score',scores[index])
}

scores=scores.map((s) => {
    return s*2
})
scores.forEach((s) => {
    console.log('score',s)
})