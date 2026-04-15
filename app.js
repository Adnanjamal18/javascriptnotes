// document.querySelectorAll('.btn').forEach((item )=> {
//     item.addEventListener('click',()=>{
//        alert('this is ios') 
//     }
// )
// })
// document.write('helloworld')
// alert({name:'hello world'})
// console.log({name:'hihfiu'})
// const randomnumber =13 ;
// document.querySelector('.form').addEventListener('submit',

//     function(e) {
//    e.preventDefault();
//    let value = document.getElementById('ammount').value;
//    value = parseInt(value)
//    console.log(randomnumber)
//    console.log('afaf');
//    console.log(value)
//    console.log(randomnumber+value)
//     }
// )
 
//! arrays functions and objects
// const frient1 = 'anna';
// const frient2 = 'john';
// const frient3 = 'indiana';
// const frient4 = 'anna'
// const frients = [
// 'john','bob','james','kelly1',12,undefined,null
// ]
// let bestfrients = frients
// console.log(frients[0])
// console.log(frients[5])
// console.log(frient1)
// console.log(frient2)

//!funcions
// function hello (name,age){
//     console.log('hello')
//     console.log('hello')
//     console.log('hello')
//     console.log('hello')
//     console.log('hello')
//     console.log('hello your name is '+ name + 'your age is' + age)

// }
// hello();
// hello();
// hello();

//! objects

// const person = {
//     name : 'john',
//     lastname : 'jina',
//     age :40,
//     educaton : false,
//     married : true,
//     sublings : ['maria','peter','susan'],
//     greeetings : function (){
//         console.log('hello ')
//     }
// }
// console.log(person.age)
// console.log(person.greeetings())
// console.log(person.educaton)
// console.log(person.sublings[2])

//! switch case statement 
// dice =1;

// switch (dice) {

//     case 1:
//         console.log('your dice is 1 ')  
//         break;

//         case 2:
//         console.log('your dice is 12 ')  
//         break;

//         case 3:
//         console.log('your dice is 3 ')  
//         break;

//     default:
//         break;
// }


//! do while loop
// let money = 0;
// do {
//     console.log ('you have '+ money +'dollars')
//     money ++
// } while (money>10);

// !@ string operations
// let text = 'perter jordan'
// let result = text.length
// console.log(result)  
// console.log(text.trim().toLowerCase().startsWith('peter'));  
// console.log(text.slice(0,2)) //*will get us all the element at index in between staring and ending so pe in our case
// console.log(result)  
// console.log(text.toUpperCase)  
// console.log(text.charAt[2])  
// console.log(text.charAt(text.length-1))  

//!string interpolation 
// const name = 'john';
// const age = 25;
// const sentance = "hey its"+ name +'he is '+ age + ' years old' ;

// const value = `hey its ${name} and he is ${age} and here is some simple math ${4+4}`
// console.log(value)
// console.log(sentance)

//! array method and properties
// let names = ['john','bob','barry','olga','ben']
// const lastnames =  ['papper','onion','banana',]
// console.log(names)
// console.log(names.reverse())
// console.log(names.unshift('momo'))
// console.log(names)
// console.log(names.push('sussy '))
// console.log(names)
// console.log(names.concat(lastnames))
// console.log(names.shift()) //removes momo we added earlier
// console.log(names)
// console.log('yooo')
// specificnames = names.splice(3,5)  //gets you all names between two index
// console.log(specificnames)
// console.log(names)

//!value vs refrence 

// const nuimber = 1 
// let number2 = nuimber
// number2 =7 ;
// console.log(`the first value is ${nuimber}`);
// console.log(`the first value is ${number2}`);
// //when assiginiing primitive data type value to a variable any changes are made directly to that value without affecting orignal value


// // let person = {name: 'bop',};
// // let person2 = person;
// // person2.name = 'susy'
// // console.log(`the name first name is ${person.name}`)
// // console.log(`the name second name is ${person.name}`)
// //when assiging non-premitive data type value to a variable is done by refrence so any changes will affect all the refrences(orignal)

// //?anotehr way around

// let person = {name: 'bop',};
// let person2 = {...person};
// person2.name = 'susy'
// console.log(`the name first name is ${person.name}`)
// console.log(`the name second name is ${person2.name}`)


//!functions 
// higher order functions (passing another func to one func as argument) ,callback function

// function morning (name){
//     return `good morning ${name}`
// }

// function afternoon (name){
//     return `good morning ${name}`
// }


// function greet(name, cb){
//     const myname = 'john';
//     console.log(`${cb(name)} , my name is ${myname}`);

// }

// greet('bobo',morning);
// greet('bubu ', morning);
// //* so the higher order function is the function that accepts another function (greet()) and callback function is that we pass to it (morning(), afternoon())

//!array methods foreach , map , filter , find , reduce 

// const numbers = [0,1,2,3,4];
// //show all numbrs
// for(let i = 0 ;i< numbers.length; i++){
// console.log(numbers[i]);
// }

// //! foreach
// //does not return a new array

// const people = [
//     {name : 'bob ', age: 20 , position:'developer',id :233, salary: 220 },
//     {name : 'peter ', age: 26 , position:'developer senior',id :23, salary :300 },
//     {name : 'susy ', age: 2 , position:'developer junior',id :33 , salary :200}  ,
// ]

// function showperson (person){
//     console.log(person.position.toUpperCase())
// }

// people.forEach(showperson)

// people.forEach(function (item){

// console.log(item.position.toUpperCase());

// });
//! map
// const  ages = people.map(function(people) {
//     console.log(people)
//     return 'hello';
// });
// console.log(ages);

//! filter

// const youngpeople = people.filter(function(person){
//     return person.age<=25
// })

// console.log(youngpeople)

//!find 
//returns a single instance ( in thias case object) useful for searching single item

// const person = people.find(function(person){
//     return person.id === 233;
// })

// console.log(person)

//! reduce() array ko iterate karta hai aur end me ek single value return karta hai.
// Reduce ke parameters Reduce ke andar 2 cheeze hoti hain: array.reduce(callback, initialValue) callback
// callback ke andar 2 important parameters hote hain:
// (acc, curr) acc (accumulator) → previous resultcurr (current) → current array value

// const total = people.reduce(function (acc,currItem){
//     console.log(`total ${acc}`)
//     console.log(currItem)
//     acc += currItem.salary
//     return acc
  
// },220)


// Ye 0 kya hota hai ?
// }, 0)
// Ye initial value hai accumulator ki.
// Matlab:
// acc = 0 Reduce start hone se pehle accumulator ki value 0 set ho jati hai.
// Step by step execution

// const numbers = [1,2,3,4];

// const sum = numbers.reduce((acc, curr) => {
//   return acc + curr;
// }, 0);

// Iteration 1
// acc = 0
// curr = 1
// 0 + 1 = 1
// Iteration 2
// acc = 1
// curr = 2
// 1 + 2 = 3
// Iteration 3
// acc = 3
// curr = 3
// 3 + 3 = 6
// Iteration 4
// acc = 6
// curr = 4
// 6 + 4 = 10
// Final result:
// 10



// months = [
//    "January",
//     "February",
//     "March",
//     "April",
//     "May",
//     "June",
//     "July",
//     "August",
//     "September",
//     "October",
//     "November",
//     "December"
// ];
// const days =[
//     "Sunday",
//     "Monday",
//     "Tuesday",
//     "Wednesday",
//     "Thursday",
//     "Friday",
//     "Saturday"
// ]
// console.log(new Date().getMonth()); // 0–11//! for understanding indexing of date ibject it actully starts from 0 undex of 0 is january which match our array
// console.log(new Date().getDay());   // 0–6
// const date = new Date()
// const month = date.getMonth()
//  console.log(months[month]);
// const day = date.getDay()
// console.log(days[day])
//! dom
 //?document object model basically the tree of elements 
//! getelement by id
// const h1 = document.getElementById('title')
// h1.style.color='red'

// btn = document.getElementById('btn')
// btn.style.color='teal'

// btnn = document.getElementsByClassName('btn')
// console.log(btnn)
// btnn[0].style.color = 'red'

//!querryselector 
//* best thing about querryselector and querryselectoreall is nthat we can use for each and other methods on them directly

// const result = document.querySelector('#result')
// result.style.backgroundColor = 'blue'

// item = document.querySelector('.special')
// console.log(item) //going to prinnt one single item only

// const last = document.querySelector('li:last-child')
// console.log(last)

// //!querryselectorAll
//  allitems = document.querySelectorAll('.special')
//  console.log(allitems)// returns a NodeList(3) so a list like object
// allitems.forEach(element => {//we can use for each method directly to it
//     console.log(element)
//     element.style.color = 'red';
// });
//!getelementbytagname
//  item=document.getElementsByTagName('li')
//  item[1].style.color= 'red'
//  console.log(item)
// const betteritems= [...item]
//  betteritems.forEach( function (element) {
//     console.log(element.textContent)
//  });


//! getelement by class name
// const listitems = document.getElementsByClassName('special');
// listitems[1].style.color = 'blue'
// console.log(listitems)
// //here we convert nodelist to list so we can use for each on it 
// specialitems = [...listitems]
// specialitems.forEach(element => {
//     console.log(element.textContent)
// });




//!nodelist node object window document
//* if js cant find a property on document object it will always look for it in window onject for example 
//* document itself is peoperty of window check that out by running and expending object in console 
// console.log(window)
//*nodelist = arraylike object 

// *there are going to be time where we might not be able to use our methods so we will have to navigate our dom tree
//!childnodes- returns all childnodes including whitespace which is treated as a text node
//!children
//!firstchild
//!lastchild
//!textcontent
// const item =document.querySelector('#result');
// const allchildrens = item.childNodes
// console.log(allchildrens)

// const childrens = item.children;
// console.log(childrens)

// const item1 =document.querySelector('#result');
// const allchildrens1 = item.firstChild.childNodes
// console.log(allchildrens)

// //textContent
// const item2 =document.querySelector('#result');
// const easyvalue = item.textContent
// console.log(allchildrens)


 //!getattribute
 //!setattribute


// const first = document.querySelector('.first')
// classsvalue =  first.getAttribute('class')
// //console.log(classsvalue)


// link = document.getElementById('link');
// console.log(link)
// showlink = link.getAttribute('href');
// console.log(showlink);
// const links1 = document.querySelectorAll('.first')
// console.log(links1.length)
// const last = link.nextElementSibling;
// console.log(last)
// //first thing we pass to it is what kind of element we would like to add ands second one is what would be the vlaue
// last.setAttribute('class','first')
// last.textContent = 'iam batman'
// console.log(last)
// const links = document.querySelectorAll('.first')
// console.log(links.length)


//!classname
//!classlist
//! remove
// first = document.getElementById('first')
// second = document.getElementById('second')
// third = document.getElementById('third')

// classValue = first.className;
// console.log(classValue)
// //second.className = 'colors'
// classVAlue = third.classList;
// console.log(classVAlue)
// //second.className='colors text'
// third.classList.add('colors')
// third.classList.add('text')
// console.log(classVAlue)
// third.classList.remove('text')

// console.log(classVAlue)
// //we also have contins poroperty on classList which returns a bool if object does or does not contain value

//!createElement()
//!createTextNode()
//!element.appendChile(childElement)
//!nsertbefore
// //replaceChild
// resule = document.querySelector('#result')

// //create empty element
// bodydiv = document.createElement('div')
// //create textNode
// text = document.createTextNode('a ssimple body node')
// bodydiv.appendChild(text);
// document.body.appendChild(bodydiv)

// const heading = document.createElement('h2')
// headinttext = document.createTextNode('dynamic heading')
// heading.appendChild(headinttext)
// document.body.appendChild(heading)
// heading.classList.add('blue')
// document.body.insertBefore(bodydiv,result)

 //!prepend
 //!innertext
//  const heading = document.createElement('h2')
//  heading.innerText =`iam a dynamiv heading`;
//  document.body.prepend(heading);
//  //document.body.appendChild(heading);

 //? difference between removeChild and remove is that remove will remove the whole object and removechild will remove just child only

 //! innerhtml
 //! textcontent
 //? centering div
// const item1 = document.querySelector('#first')
// const item2 = document.querySelector('.item')
// const item3 = document.querySelector('#second')
// console.log(item3.textContent)

// document.body.prepend(item2,item3)

// const list = document.querySelector('#first')
// const div = document.querySelector('#second')
// const item = document.querySelector('.item')
// // console.log(div.textContent)
// // console.log(list.innerHTML)
// // console.log(list.textContent)
// const randomvar = 'random value';

// const ul =  document.createElement('ul');
// ul.innerHTML = `<li class="item">${randomvar}list item1</li>
//     <li>list item2</li><li>list item3</li>`;
// document.body.appendChild(ul);

// div.textContent = ' hello world'
// div.innerHTML= 'hello world2'
// //? both work the same almost but there are some cases where you cant use textcintent in place of innerhtml like you cant write html using textcontent it will be treated as text
// //?FOR EXAMPLE 
// div.textContent = '<li class="item">${randomvar}list item1</li><li>list item2</li><li>list item3</li>';
// div.innerHTML= '<li class="item">${randomvar}list item1</li><li>list item2</li><li>list item3</li>';


//!CSS
// const random = document.querySelector('.random');
// // console.log(random.style);
// // random.style.backgroundColor = 'blue';
// // random.style.color = 'white';
// // random.style.fontsize = '3rem';
// // random.style.textTranform = 'Capitalize';
// //? quick way
// random.classList.add("title")

//! EVENTS
//!select element 
//!addeventlistener()
//!what event ,  what to do 
// const btn = document.querySelector('.btn')
// heading =document.querySelector('h2');

// function changeColors(){
//     let hasClass = heading.classList.contains('red')//? class list hass contain method thus we use it instead of is statement
//       if (hasClass) {
//         heading.classList.remove('red');
//       } else{
//         heading.classList.add('red');
//       }
      
// }

// btn.addEventListener('click',changeColors);

//!click- fires after full action occours
//!mousedown - buttn=on is pressed
//!mouseup- button is released
//!mouseenter - moved out of an element 
//!mouseleave - moved out of an element 

// const btn = document.querySelector('.btn')
// const heading =document.querySelector('h1');
// const list = document.querySelector('li')
 
// btn.addEventListener('click',function(){
//     console.log('you clickied me');
// })
// btn.addEventListener('mousedown',function(){
//     console.log('down');
// })
// btn.addEventListener('mouseup',function(){
//     console.log('up');
// })
// heading.addEventListener('mouseenter',function(){
//     heading.classList.add('blue');
// })
// heading.addEventListener('mouseleave',function(){
//     heading.classList.remove('blue');
// })
// list.addEventListener('mouseenter',function(){
//     list.classList.add('btn')
// })

//!keypress
//!keydown
//!keyup

// const nameinput1 = document.getElementById('name');
// nameinput.addEventListener('keypress',function(){
//     console.log('you pressed a key');
// })
// nameinput1.addEventListener('keydown',function(){
//     console.log('you pressed a key');
// })
// nameinput1.addEventListener('keydown',function(){
//     console.dir(nameinput1);
//     console.log(nameinput1.value)
// })


//! !event object argument event
//! info about truggered event
//! event.type
//! event,currentTarget 
//! this.keyword 
//! preventdefault()


// const btn = document.querySelector('.btn')
// const heading =document.querySelector('h1');
// heading.addEventListener('click',function(){
//     heading.classList.add('blue');
// })

//? what if we misspell so headings instead of heading in callback func
// "heading =document.querySelector('h1');
// headings.addEventListener('click',function(){
//     heading.classList.add('blue');" so how can we get our event object to alwas alwas select the element that has the event listener attached to it
//? so in this case we are gonna be selecting heading but when we are gonna add click event lets say to a button we alwasy always are gonna select that particular elment from our callback function and same would happen 
//? if we would use function refrence

// const btn = document.querySelector('.btn')
// const heading =document.querySelector('h1');
// const link = document.getElementById('link')
// heading.addEventListener('click',function(e){
//    // console.log(e.currentTarget)
//     console.log(this)
//     heading.classList.add('blue');
// })
// btn.addEventListener('click',function(e){
//     e.currentTarget.classList.add('blue');
//     console.log(e.type)
//     console.log(this)
// })
//? another wayn to listen to a even opr select ir we use this key word

// function somefuction(e){
// e.preventDefault();
// }
// link.addEventListener('click',somefuction)

//!current target alwas refers to the element to which the ebent handler has been attached to 
//!target identifies the element on which the event is occoured

// const btns = document.querySelectorAll('.btn')
// btns.forEach(function(btn){
//     btn.addEventListener('click',function(e){
//     // console.log(e.currentTarget)
//     // e.currentTarget.style.color= 'green';
//     // current target selects the whole element to which handler is attached to
//    console.log('target',e.target);
//    console.log('current target', e.currentTarget);
//    e.target.style.color= 'green';
// })
// })


//!event propagation- order the events are fired up
//!event bubling - clicked element firstr then bubbles up default 
//!event capturing - fires at the root and fires untill reaches target
// const container = document.querySelector('.container')
// const list = document.querySelector('.list-items');

// function showbubbling(e){
//     console.log('current target',e.currentTarget);
//     console.log('target',e.target);
// }
// function stopPropagation (e){
//     e.stopPropagation();
// }
// list.addEventListener('click',stopPropagation,{capture:true})
// container.addEventListener('click',showbubbling,{capture:true})
// document.addEventListener('click',showbubbling,{capture:true})
// window.addEventListener('click',showbubbling,{capture:true})
//?bubbling is happening by default is is going to ragister all the way up to the window how ever we can stop this via stoppropagation
//?we will still get the bubbling if we tap somewhere other than just link text coz we stilll are listening t event

//!submit event listener
//!prevent default
//!how to get a value
// const form = document.getElementById('form');
// const name = document.getElementById('name');
// const password = document.getElementById('password');

// form.addEventListener('submit',function(e){
//     e.preventDefault()
//   console.log('form submitted')
//   console.log(name.value)
//   console.log(password.value)
// })

//! web storage api - provided by browser
//! session storage , local storage
//! seritem , getitem, removeitem , clear

// localStorage.setItem('name','john');
// sessionStorage.setItem('friend','peter');
// sessionStorage.setItem('address','street 123');
// sessionStorage.setItem('job','developer');

// const name = localStorage.getItem('name')
// console.log(name)
// localStorage.removeItem('name');
// const anothername = localStorage.getItem('name');
// console.log(anothername)
// localStorage.clear();

//json.stringify(), json.parse()
const friends = ['john','peter','bob']
localStorage.setItem('friends',JSON.stringify(friends))
const values = JSON.parse( localStorage.getItem('friends'));

console.log(values[0])

