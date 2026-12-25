// Primitive Datatypes

// ==============   1. NUMBER    ==============
// let a = 10+20;
// let b = 10-20;
// let c = 10*20;
// let d = 10/20;
// let e = 40%20;
// let f = 0/20;
// let g = 20/0;
// let h=0/0;

// console.log(a);
// console.log(b);
// console.log(c);
// console.log(d);
// console.log(e);
// console.log(f);
// console.log(g);
// console.log(h);
// console.log(typeof h);


// ==============   2. String    ==============
// let str1= "Prem";
// let str2= "Dhananjay";
// let str3= "Dhananjay";
// console.log(str1);
// console.log(str2);
// console.log(typeof str1);             // String
// console.log(str2.length);             // 9
// console.log(str2[0]);                 // D
// console.log(str1[6]);                 // undefined

// str1[0]="D";
// console.log(str1);

// console.log(str2 == str3);


// let s1="Prem";
// let s2=s1;


// s2[0]="D";                      //No Change

// console.log(s1);                //Prem
// console.log(s2);                //Prem
// console.log(s1 == s2);          //true


// ===================  3. Boolean   ======================

// let isGraduated = (Boolean)(-77);     // if 0 then only false else any number pos/neg is true
// console.log(isGraduated);
// console.log(typeof isGraduated);  

// let educated = isGraduated == true;
// console.log(educated)



// ===================  4. Undefined   ======================
// there is not data currently but later on data may come or not so undefined


// let x;
// console.log(x);

// let str1="prem";
// console.log(str1[9]);
// console.log(typeof x);



// ===================  5. Null   ======================
// when we say that 100% data will come later on then use null
// There is one historical error in JS that when we print typeof null then it shows object it should be null

// let str1 = null;
// console.log(str1);
// console.log(typeof str1);



// ===================  6. Symbol   ======================
// Symbol is used to make seperate object of same data
// Same data then object same but by symbol we can treat it as different object

//----------------------  without symbol ------------------

// let x="prem";
// let y="prem";

// %DebugPrint(x);
// %DebugPrint(y);

// console.log(x == y);             // true

// let list={
//     [x] : 1,
//     [y] : 2                
// }
// console.log(list);      //  { prem: 2 }            value replace because of same address


//----------------------  with symbol ------------------

// let x=Symbol("prem");
// let y=Symbol("prem");

// %DebugPrint(x);
// %DebugPrint(y);

// console.log(x == y);        // false

// let list={
//     [x] : 1,
//     [y] : 2                
// }
// console.log(list);  //{ [Symbol(prem)]: 1, [Symbol(prem)]: 2 }     value do not replace because of same address



// ======================== 7. Big Int  ======================
// When there is simple number then after a certain range(-217  to  217) crore i ignore then number


// Simple Number
// let num1 = 111111111111111111111111111;
// let num2 = 111111111111111111111111112;

// console.log(num1);
// console.log(num2);
// console.log(num1 == num2);       // true because further range is not calculated

// For BigInt use 'n' letter at last of simple number

// let num1 = 111111111111111111111111111n;
// let num2 = 111111111111111111111111112n;

// console.log(num1);
// console.log(num2);
// console.log(num1 == num2);

