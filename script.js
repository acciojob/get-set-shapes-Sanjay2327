// class Person {
//     constructor(name, age) {
//         this.name = name;
//         this.age = age;
//     }
//     greet() {
//         return `Hello, my name is ${this.name} , I am   ${this.age}   years old.`
//     }
// }

// class Employee extends Person  {
//     constructor(jobTitle) {
//         super("Sanju" , "27")
//         this.jobTitle = jobTitle;
//     }
//     namste(){
//         return `Hello, my name is ${this.name} , I am   ${this.age}   years old. and i am working as a ${this.jobTitle}`

//     }
// }

// Person.prototype.Employee = functi

// console.log(Employee.__proto__.__proto__);
// console.log(Person.__proto__.__proto__);
// console.log(Person.prototype.__proto__);
// console.log(Person.__proto__);



// let person1 = new Person("Sanjay", "28")
// console.log(person1.greet());
// let employee1 = new Employee("WebDev")
// console.log(employee1.namste());


//complete this code
class Rectangle {
    constructor(width, height) {
        this.width = width;
        this.height = height;
    }

    get width() {
        return this._width;
    }
    set width(value) {
        this._width = value;
    }

    get height() {
        return this._height;
    }
    set height(value) {
        this._height = value;
    }
    getArea() {
        console.log(this.width * this.height);
    }
}


class Square extends Rectangle {
    constructor(side) {
        super(side , side)
    }

    get getPerimeter() {
        4 * this.side;
    }
}

// Creating a Rectangle instance
const rectangle = new Rectangle(5, 10);
console.log(rectangle.width); // Output: 5
console.log(rectangle.height); // Output: 10
console.log(rectangle.getArea()); // Output: 50

// Creating a Square instance
const square = new Square(7);
console.log(square.width); // Output: 7
console.log(square.height); // Output: 7
console.log(square.getArea()); // Output: 49
console.log(square.getPerimeter()); // Output: 28



// Do not change the code below this line
window.Rectangle = Rectangle;
window.Square = Square;
