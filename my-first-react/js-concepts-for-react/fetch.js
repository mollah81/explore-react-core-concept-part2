// JSON
const student={
    name:'salim khan',
    age:43,
    movies:['king khan', 'dhakar mastan']
}
const studentJSON=JSON.stringify(student);
// console.log(student);
// console.log(studentJSON);

const studentobject=JSON.parse(studentJSON);
// console.log(studentobject);


//2. fetch
fetch('url')
.then(res=>res.json())
.then(dat=>console.log(data));

// keys, values

const keys=object.keys(student);
const values=object.values(student);

// for

const numbers=[56, 76, 87,45, 36];
numbers.forEach(num=>console.log(num));
numbers.map(num=>num*2);
// for of on arry like an object
// loop for on an object using for in

// add or remove from an array
const products=[
    {name:'laptop', price:56000, brand:'iphone',color:'golden'},
    {name:'mobile', price:6000, brand:'samsung',color:'black'},
    {name:'watch', price:5000, brand:'casio',color:'yellow'},
    {name:'camera', price:5800, brand:'canon',color:'gray'},
];

const newProduct=  {name:'webcam', price:800, brand:'lal',color:'gray'};

// copy products array and then add newProduct
const newProducts=[...products, newProduct];

// creat a new array without one specific item
const remaining=products.filter(product=>product.name !== 'laptop');
