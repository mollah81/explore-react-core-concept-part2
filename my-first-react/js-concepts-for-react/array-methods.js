const products=[
    {name:'laptop', price:56000, brand:'iphone',color:'golden'},
    {name:'mobile', price:6000, brand:'samsung',color:'black'},
    {name:'watch', price:5000, brand:'casio',color:'yellow'},
    {name:'camera', price:5800, brand:'canon',color:'gray'},
];
const brands=products.map(product=>product.brand);
// console.log(brands);
const prices=products.map(product=>product.price);
// console.log(prices);
// products.forEach(product=>console.log(product));
// products.forEach(product=>console.log(product.color));
const cheap=products.filter(product=>product.price<=6000);
// console.log(cheap);
const special=products.find(product=>product.name.includes('p'));
// console.log(special);
const specialName=products.filter(product=>product.name.includes('a'));
console.log(specialName)
