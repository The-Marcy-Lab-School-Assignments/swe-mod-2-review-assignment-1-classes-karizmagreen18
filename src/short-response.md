# Short Response

## Question 1

For each scenario, identify whether the relationship is **inheritance** or **composition**, and provide a brief explanation.

For example, a `Song` and a `MediaItem` have an inheritance relationship because "a song is a type of media item". Meanwhile a team and player have a composition relationship because "a team has many players".

1. A `Car` class and an `Engine` class, where a car contains an engine
2. A `Dog` class and an `Animal` class, where a dog is a type of animal
3. A `Classroom` class and a `Student` class, where a classroom contains multiple students
4. A `Rectangle` class and a `Shape` class, where a rectangle is a type of shape
5. A `Computer` class and a `CPU` class, where a computer contains a CPU
6. A `Manager` class and an `Employee` class, where a manager is a type of employee

### Response 1

1. A `Car` and an `Engine` have a composition relationship because a car has an engine
2. A `Dog` and an `Animal` have an inheritance relationship because a dog is a type of animal
3. A `Classroom` and a `Student` have a composition relationship because a classroom has students
4. A `Rectangle` and a `Shape` have an inheritance relationship because a rectangle is a type of shape
5. A `Computer` and a `CPU` have a composition relationship because a computer contains a CPU
6. A `Manager` and an `Employee` have an inheritance relationship because a manager is a type of employee

---

## Question 2

In Problem 1, you are asked to implement a `Song`, `Podcast`, and `Audiobook` classes that all extend the `MediaItem` base class. Each class has their own `play()` method. This demonstrates **polymorphism**.

In your own words, explain what polymorphism means and why it is useful. Use the `MediaItem` example from this assignment to support your explanation.

### Response 2

Polymorphism allows the same method name to behave differently depending on the class that uses it. This supports code reuse while letting each class define behavior that fits its specific role. In this structure, MediaItem serves as the parent class for Song, Podcast, and AudioBook. The subclasses inherit the play() method from MediaItem, but each one overrides it to customize how the method works. For example, the AudioBook implementation of play() includes its author and narrator properties, while the Song implementation includes the artist.

---

## Question 3

In JavaScript classes, properties and methods can be either **instance-level** or **static**.

a) What is the difference between an instance property and a static property?

b) Give an example of when you would want to use a static property or method instead of an instance property or method.

### Response 3

a) An instance property is a value that is tied to a specific object created from a class. Each instance can have its own version of that property. In contrast, a static property belongs to the class itself rather than to any individual instance.


b) 

class User {
  static totalUsers = 0; 
  constructor(name) {
    this.name = name; 
    User.totalUsers++; 
  }

  static getTotalUsers() { 
    return User.totalUsers;
  }
}

const user1 = new User("Karizma");
const user2 = new User("Jordan");

console.log(User.getTotalUsers()); // 2

we should use a static property and method because totalUsers tracks the total number of users created. This information applies to the entire User class, not to any single user instance, so it makes sense to store it as a static property and access it with a static method.

