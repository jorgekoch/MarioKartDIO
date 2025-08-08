class Player {
    constructor(name, speed, handling, power) {
        this.name = name;
        this.speed = speed;
        this.handling = handling;
        this.power = power;
        this.score = 0;
    }
}

class Track {
    constructor(players) {
        this.players = players;
        this.blocks = ['RETA', 'CURVA', 'CONFRONTO'];
    }

    getRandomBlock() {
        const randomIndex = Math.floor(Math.random() * this.blocks.length);
        return { type: this.blocks[randomIndex] };
    }

    getOpponent(player) {
        return this.players.find(p => p !== player);
    }

    getWinner() {
        return this.players.reduce((prev, current) => (prev.score > current.score) ? prev : current);
    }
}

class Dice {
    roll() {
        return Math.floor(Math.random() * 6) + 1;
    }
}



const mario = new Player('Mario', 4, 3, 3);
const peach = new Player('Peach', 3, 4, 2);
const yoshi = new Player('Yoshi', 2, 4, 3);
const bowser = new Player('Bowser', 5, 2, 5);
const luigi = new Player('Luigi', 3, 4, 4);
const donkeyKong = new Player('Donkey Kong', 2, 2, 5);
const players = [mario, peach, yoshi, bowser, luigi, donkeyKong];
const track = new Track(players);
const dice = new Dice();
const rounds = 5;

function startRace() {
    for (let i = 0; i < rounds; i++) {
        const block = track.getRandomBlock();
        console.log(`Round ${i + 1}: ${block.type}`);
    
        players.forEach(player => {
        let roll = dice.roll();
        let score = 0;
    
        switch (block.type) {
            case 'RETA':
            score = roll + player.speed;
            break;
            case 'CURVA':
            score = roll + player.handling;
            break;
            case 'CONFRONTO':
            score = roll + player.power;
            break;
        }
    
        if (block.type === 'CONFRONTO') {
            const opponent = track.getOpponent(player);
            if (score > opponent.score) {
            player.score++;
            opponent.score = Math.max(0, opponent.score - 1);
            } else if (score < opponent.score) {
            opponent.score++;
            player.score = Math.max(0, player.score - 1);
            }
        } else {
            player.score += score > 0 ? 1 : 0;
        }
    
        console.log(`${player.name} rolled ${roll} and now has ${player.score} points.`);
        });
    }
    
    const winner = track.getWinner();
    console.log(`The winner is ${winner.name} with ${winner.score} points!`);
    }

startRace();
