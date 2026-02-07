

for (let i = 0; i <= 20; i+= 1) {
    if (i%2 == 0) {
        continue;
    }
    console.log(i);
}

for (let i = 0; i <= 70; i+=7) {
    console.log(i);
}

const n = 35;
for (let i = 0; i <= 60 ; i+=1) {
    if (i >=n) {
        break;
    }
    console.log(i);
}