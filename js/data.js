let i = 0;
while (i <= 10) {
    i += 1;
    console.log(i);
}

for (let i = 0; i <= 20; i+= 1) {
    if (i%2 == 0) {
        continue;
    }
    console.log(i);
}

for (let i = 0; i <= 10; i+=1) {
    console.log(`7 * ${i} = ${i * 7}`);
}

const n = 35;
for (let i = 0; i <= 60 ; i+=1) {
    if (i >=n) {
        break;
    }
    console.log(i);
}

i = 1;
while (i <= 20) {
    if (i % 3 === 0) {
        i +=1;
        continue;
    }
    console.log(i);
    i += 1;
}