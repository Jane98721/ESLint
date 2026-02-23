const greet = (firstName: string) => {
  return `Hello ${firstName}`;
};

console.log(greet('Student'));


const double = (n: number) => {
  return n * 2;
}
console.log(`The result is ${double(5)}`);


const isEven = (num: number) => {
  return num % 2 === 0;
};

console.log(isEven(3));


const square = (x: number) => {
  return x * x;
};

console.log(`Square is ${square(3)}`);

const getAge = (year: number) => {
  return 2026 - year;
};

console.log(`The year is ${getAge(20)}`);


const prices = [10, 20, 30];
let total = 0;

prices.forEach((p) => {
  total += p
});

console.log(`The total will be ${total} kr`);

type Name = {
  name: string;
};

const user = {
  name: 'John'
};

const sayHi = (user: Name) => {
  console.log(`Hi ${user.name}`);
};

sayHi(user);

const colors: string[] = ['red', 'blue'];

colors.forEach((c) => {
  console.log(`My favorite color is ${c}`)
});

const items: number [] = [1, 2, 3];

const doubled = items.map((i) => {
  return i * 2;
});

console.log(`The doubled items are ${doubled}`);

type User = {
  isAdmin: boolean;
};

const checkAuth = (user: User) => {
  return user.isAdmin;
};

console.log(checkAuth({isAdmin: false}));

import fs from 'fs'

const read = async(path: string) => {
  try {
    const data = await fs.promises.readFile(path, "utf-8")
    console.log(`The text in the file: ${data}`);
  } catch (error) {
    console.log(error);
  }
};

read('test.txt');

const getData = async(url:string): Promise <void> => {
  try {
    const r = await fetch(url);
    const data = r.json();
    return data;
  } catch(error){
    console.log(`Something went wrong with the fetch ${error}`);
  }
};

getData('https://jsonplaceholder.typicode.com/todos/1')
.then((data)=> {
  console.log(data);
});

const process = (data: number[]) => {
  return data.filter((x) => {
    return x > 10;
  })
  .map((x) => {
    return x * 2;
  })
};

console.log(process([100, 20, 10, 3, 110, 3]));

const timer = (ms:number): Promise <void> => {
  return new Promise((res) => {
    setTimeout(() => {
      console.log(`Waited ${ms} ms`);
      res()
    }, ms)
  })
};

timer(2000);

const logErr = (m:number) => {
  console.error(`Error ${m}`);
};

logErr(20);