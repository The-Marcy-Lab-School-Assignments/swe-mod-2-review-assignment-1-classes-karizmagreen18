// Problem 2: Composition - Team and Player
// Implement your Player and Team classes below

class Player {
  constructor(name, position, jerseyNumber) {
    this.name = name;
    this.position = position;
    this.jerseyNumber = jerseyNumber;
  }
}

// Test code here
const player1 = new Player("LeBron James", "Forward", 23);
const player2 = new Player("Stephen Curry", "Guard", 30);
const player3 = new Player("Kevin Durant", "Forward", 35);
const player4 = new Player("Anthony Davis", "Center", 3);

console.log(player1); // Player { name: "LeBron James", position: "Forward", jerseyNumber: 23 }
console.log(player2); // Player { name: "Stephen Curry", position: "Guard", jerseyNumber: 30 }
console.log(player3); // Player { name: "Kevin Durant", position: "Forward", jerseyNumber: 35 }
console.log(player4)

class Team {
  #starters = [];
  #bench = [];
  constructor(name) {
    this.name = name;
  }

  getStarters() {
    return this.#starters;
  }

  getBench() {
    return [...this.#bench];
  }

  addBenchPlayer(player) {
    [...this.#bench]
    return this.#bench.push(player);
  }

  getPlayerCount() {
    return this.#bench.length + this.#starters.length;
  }

  moveToBench(name) {
    const index = this.#starters.findIndex((player) => player.name === name);
    if (index !== -1) {
      const removedPlayer = this.#starters.splice(index, 1)[0];
      this.#bench.push(removedPlayer);
      return true;
    }
    return false;
  }

  moveToStarters(name) {
    const index = this.#bench.findIndex((player) => player.name === name);
    if (index !== -1) {
      const remove = this.#bench.splice(index, 1)[0];
      this.#starters.push(remove);
      return true;
    }
    return false;
  }
}

// Test code here
// const player1 = new Player("LeBron James", "Forward", 23);
// const player2 = new Player("Stephen Curry", "Guard", 30);
// const player3 = new Player("Kevin Durant", "Forward", 35);
 //const player4 = new Player("Anthony Davis", "Center", 3);

const team = new Team("All Stars");
console.log(team); // Team { name: "All Stars" }

// 1. Adding players to the bench
team.addBenchPlayer(player1);
team.addBenchPlayer(player2);
team.addBenchPlayer(player3);
team.addBenchPlayer(player4);

//console.log(team.getBench());
// OR if you use the get syntax:
//console.log(team.bench);
/*
[
  Player { name: "LeBron James", position: "Forward", jerseyNumber: 23 },
  Player { name: "Stephen Curry", position: "Guard", jerseyNumber: 30 },
  Player { name: "Kevin Durant", position: "Forward", jerseyNumber: 35 },
  Player { name: "Anthony Davis", position: "Center", jerseyNumber: 3 }
]
*/
console.log(team.getStarters()); // []

// 2. Getting total player count
console.log(team.getPlayerCount()); // 4

// 3. Moving players to starters
console.log(team.moveToStarters("LeBron James")); // true
console.log(team.moveToStarters("Stephen Curry")); // true
console.log(team.moveToStarters("Michael Jordan")); // false (not on the team)

console.log(team.getStarters());
/*
[
  Player { name: "LeBron James", position: "Forward", jerseyNumber: 23 },
  Player { name: "Stephen Curry", position: "Guard", jerseyNumber: 30 }
]
*/
console.log(team.getBench());
/*
[
  Player { name: "Kevin Durant", position: "Forward", jerseyNumber: 35 },
  Player { name: "Anthony Davis", position: "Center", jerseyNumber: 3 }
]
*/

// 4. Moving a player back to the bench
console.log(team.moveToBench("Stephen Curry")); // true
console.log(team.getStarters().length); // 1
console.log(team.getBench().length); // 3

module.exports = { Player, Team };
