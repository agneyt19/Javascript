document.write("Hello World");
        document.write("<br> Browser Object Model");
        document.write("<h1 style='color: blue; text-align: center'> Javascript is here</h1>");
        console.log("Hello World");
        console.log("sum of 2 numbers is " + (5 + 10));
        console.log("sum of 2 numbers is ", 3 + 10);
        document.getElementById("demo").innerHTML = "Hello World";
        // variable declaration
        let x = 5;
        document.write("<br> value of x is " + x);
        document.write(`<br> value of x is ${x}`);
        document.write("<br> type of x is " + typeof x);

        let y = "Hello";
        document.write("<br> value of y is " + y);
        document.write(`<br> value of y is ${y}`);
        document.write("<br> type of y is " + typeof y);   
        
        let z = '20';
        document.write("<br> value of z is " + z);
        document.write("<br> type of z is " + typeof z);

        let a = true;
        document.write("<br> value of a is " + a);
        document.write("<br> type of a is " + typeof a);

        let b = null;
        document.write("<br> value of b is " + b);
        document.write("<br> type of b is " + typeof b);

        let person = {
            firstName: "John",
            lastName: "Doe",
            age: 30,
        }
        document.write("<br> value of person is " + person);
        document.write("<br> type of person is " + typeof person);
        document.write("<br> first Name is " + person.firstName);   
        document.write("<br> last Name is " + person.lastName);
        document.write("<br> age is " + person.age); 
        

    const d=10;
    document.write("<br> value of d is " + d);
    const arr = [1, 2, 3, 4, 5];
    document.write("<br> value of arr is " + arr);
    document.write("<br> type of arr is " + typeof arr);

    // arithmetic operators
    let num1 = 10;
    let num2 = 5;   
    sum = num1 + num2;
    document.write("<br> sum of num1 and num2 is " + sum);
    sub = num1 - num2;
    document.write("<br> sub of num1 and num2 is " + sub);  
    //concatination of string
    let num3 = '10';
    let num4 = '5';
    let sum2 = num3 + num4;
    document.write("<br> sum of num3 and num4 is " + sum2);
//type casting
x1 = '10';
x2 = Number(x1);
y1= '20';
y2 = Number(y1);
document.write("<br> sum of " + x1 + " and " + y1 + " is " + (x2 + y2));
//division
z= 10;
l=4;
w=z/l;
document.write("<br> division of " + z + " and " + l + " is " + w);
z1= 10;
l1=4;
w1=z1%l1;
document.write("<br> modulus of " + z1 + " and " + l1 + " is " + w1);
//multiplication
z2= 10;
l2=4;   
w2=z2*l2;
document.write("<br> multiplication of " + z2 + " and " + l2 + " is " + w2);

let num5 = 10;
document.write("<br> value of num5 is " + num5);
{
     num5 = 20;
    document.write("<br> value of num5 is inside block: " + num5);
}
document.write("<br> value of num5 is outside block: " + num5);

const num6 = 10;
document.write("<br> value of num6 is " + num6);
{
    const num6 = 20; // This will throw an error because num6 is a constant
    document.write("<br> value of num6 is inside block: " + num6);
}
document.write("<br> value of num6 is outside block: " + num6);


document.write("<br>1");
document.write("<br>12");
document.write("<br>123");
