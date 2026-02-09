const readline = require("readline");

const r1 = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});
console.log("welcome to snake, water, gun game!");
r1.question("Enter your choice (snake, water, Gun ):", function (user) {
    user=user.toLowerCase();

    let cpuI = Math .floor(Math.random()*3);
    let cpu = ["snake", "water", "gun"][cpuI];

    const match =(cpu, user)=>{
        if(cpu===user) return "nobody";

        if (cpu ==="snake" && user==="water") return "cpu";
        if (cpu ==="snake" && user==="gun") return "user";

        if (cpu ==="water" && user==="gun") return "cpu";
        if (cpu ==="water" && user==="snake") return "user";

        if (cpu ==="gun" && user==="snake") return "cpu";
        if (cpu ==="gun" && user==="water") return "user";

    }
    let result = match(cpu, user);
    console.log("\n CPU:",cpu);
    console.log("USER:", user);
    console.log("Winner:", result.toUpperCase());
    r1.close();
});