class Student{
    public id : number;
    protected name : string;
    constructor(id : number, name : string){
        this.id = id;
        this.name = name;
    }

    public sayHello(){
        console.log(`Hello ${this.name}`);
    }

    public getId(){
        return this.id;
    }
    public getName(){
        return this.name;
    }

    public setId(id : number){
        this.id = id;
    }
    public setName(name : string){
        this.name = name;
    }
}

let s : Student = new Student(1, "John");
// console.log("id: " + s.id + ", name: " + s.name); //protected
// s.sayHello(); // if private cannot except 

class subStudent extends Student{
    private address : string;
    constructor(id : number, name : string, address : string){
        super(id, name);
        this.address = address;
    }
    public sayHello(){
        console.log(`Hello ${this.name} from ${this.address}`);
    }
    
}

let s2 : subStudent = new subStudent(1, "John", "New York");