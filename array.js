//Array data store
const number = [45,45,758,46,2,77,55,88];
const friends =['imran','Minhaj','Nahid','Rakib','abul','kabul',];
const passed =[true,false,true,false];


const mixedArray =[32,'imran',true,45.62];



//Output
console.log(number);
console.log(number.length);

console.log(friends);
console.log(friends.length);


console.log(passed);

//Book problem 3
const grosurry =['alu','onion','Begun','Mula','gazor','tomato','dharos','law','sosa','Potol'];

const size =grosurry.length;
console.log(size);


//Position
console.log(grosurry[3]);
console.log(grosurry[6]);

console.log(grosurry[11]);

//data add 
grosurry[6]='Khassi';
console.log(grosurry);
console.log(grosurry[6]);


//empty array
const car =[];
car[0]='saab';
car[1]='Volvo';
car[2]='BMW';

console.log(car);


const cars =new Array('BMw','Toyota','CHR');
console.log(cars);


const roll =[10,15,44,66,33,48];
console.log(roll);
console.log(roll.toString());


console.log(typeof(grosurry));


//push
const numbers =[54,48,76,98,12,32,45,10,22];
numbers.push(11,22,33);
console.log(numbers);
console.log(numbers.length);


//pop

const remove = numbers.pop();
console.log(remove);

numbers.pop();

console.log(numbers);

//Includes function

const friend =['balam','khalam','salam','gelam','pailam'];
const exit = friend.includes('gelam');
console.log(exit);


//indexOf 
const index=friend.indexOf('salam');
console.log(index);


//if-else include use
const bondu =['rahim','karim','salam','rafiq','borkot'];
if(bondu.includes('taz')){
    console.log("Partty")
}
else{
    console.log("No Food. We are fasting");
}