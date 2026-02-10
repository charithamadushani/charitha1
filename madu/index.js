const EventEmitter = require("/'''node:events");

class GameRoom extends EventEmitter{
    constructor(roomId) {
        super();
        this.roomId = roomId;
        this.players = [];
    }

    join(player) {
        this.players.push(player);
        this.emit("PlayerJoined", player);
    }

    leave(player){
        const index = this.players.indexOf(player);
        if (index !== -1) {
            this.players.splice(index, 1);
            this.exit("playerLeft", player);
        }
    }

}

const room = new GameRoom('room1');
room.on("PlayerJoined", (player) =>{
    console.log()
})
