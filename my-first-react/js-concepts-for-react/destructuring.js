// array destructuring
const numbers=[42, 65];
// const x=numbers[0];
// const y=numbers[1];
// const [x, y]=[42, 65];
// const [x, y]=numbers;
function boxify(num1, num2){
    const nums=[num1, num2];
    return nums;
}
// console.log(boxify(90, 87));

const student={
    name:'salim khan',
    age:43,
    movies:['king khan', 'dhakar mastan']
}
const [firstMovie, secondMovie]=student.movies;

console.log(firstMovie, secondMovie);
// const { name, age}={name:'Ali', age:43};

const { name, age}={ id: 12, name:'ali', age:43};
const employee={
    ide:'vs code',
    designation:'developer',
    machine:'mac',
    language:['html', 'css', 'js'],
    specification:{
        height:66,
        weight:67,
        address:'kugnrakhali',
        drink:'water'
    }

}
const {machine, ide}=employee;
const {weight, address}=employee.specification;