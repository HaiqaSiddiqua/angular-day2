
console.log("ex1. interface implementations")
interface Task {
  id: number;
  title: string;
  completed: boolean;
  dueDate?: string; // the ? means this field is optional
}

const myTask: Task = {
  id: 1,
  title: "Buy groceries",
  completed: false,
};
//

interface book {
  id: number;
  title: string;
  borrowed: boolean;
  page_count?: number; // the ? means this field is optional
}

const history_book: book = {
  id: 1,
  title: "Pakistan studies",
  borrowed: false,
  page_count: 300,
};
//

interface cake {
  
  name: string;
  paid: boolean;
  price?: number; // the ? means this field is optional
}

const chocolate_cake: cake = {
  name: "Chocolate Cake",
  paid: true,
  price: 15.99,
};

interface electronics {
  id: number;
  title: string;
  price?: number; // the ? means this field is optional
}

const computer: electronics = {
  id: 1,
  title: "Lenovo e16",
  price: 250,
};

interface car {
  id: number;
  model: string;
  engine_type: string;
  num_seats: number;
  price?: number; // the ? means this field is optional
}

const honda_City: car = {
  id: 1,
  model: "Honda City",
  engine_type: "Petrol",
  num_seats: 5,
  price: 20000000,
};

console.log(honda_City.model); // "Honda City"
console.log("Done ex1")

console.log("ex2. enum implementations")
enum Priority {
  Low = "LOW",
  Medium = "MEDIUM",
  High = "HIGH",
}

const taskPriority: Priority = Priority.High;
console.log(taskPriority); // "HIGH"
console.log("Done ex2")

console.log("ex3. interface implementations with enum")

interface New_task_with_enum {
  id: number;
  title: string;
  completed: boolean;
  priority: Priority; // using the enum from Exercise 2
}

const urgentTask: New_task_with_enum = {
  id: 2,
  title: "Submit assignment",
  completed: false,
  priority: Priority.High,
};

console.log(urgentTask.priority); // "HIGH"
console.log("Done ex3")

console.log("ex4. Generic implementations")

function getFirstItem<T>(items: T[]): T {
  return items[0];
}

// Works with strings:
const firstWord = getFirstItem<string>(["apple", "banana", "cherry"]);
console.log(firstWord); 

// Works with numbers:
const firstNum = getFirstItem<number>([10, 20, 30]);
console.log(firstNum); 

// Works with Tasks too:
const firstTask = getFirstItem<Task>([urgentTask]);
console.log(firstTask.title);

console.log("Done ex4")

