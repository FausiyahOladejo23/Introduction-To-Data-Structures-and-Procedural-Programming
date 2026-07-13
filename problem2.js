// ===============================
// PROBLEM 2: DOT PRODUCT
// ===============================

// Procedure version
function dotProductProcedure(v1, v2, ps) {
    ps.value = 0;

    for (let i = 0; i < v1.length; i++) {
        ps.value += v1[i] * v2[i];
    }
}

// Function version
function dotProduct(v1, v2) {
    let ps = 0;

    for (let i = 0; i < v1.length; i++) {
        ps += v1[i] * v2[i];
    }

    return ps;
}

// Arrays containing n pairs of vectors
const vectorsA = [
    [1, 2],
    [2, 3],
    [1, 0]
];

const vectorsB = [
    [2, -1],
    [3, -2],
    [0, 5]
];

console.log("=== Using Procedure ===");

for (let i = 0; i < vectorsA.length; i++) {

    let ps = { value: 0 };

    dotProductProcedure(vectorsA[i], vectorsB[i], ps);

    console.log(`Pair ${i + 1}`);

    if (ps.value === 0) {
        console.log("Orthogonal");
    } else {
        console.log("Not Orthogonal");
    }

    console.log("Dot Product =", ps.value);
}

console.log("\n=== Using Function ===");

for (let i = 0; i < vectorsA.length; i++) {

    const result = dotProduct(vectorsA[i], vectorsB[i]);

    console.log(`Pair ${i + 1}`);

    if (result === 0) {
        console.log("Orthogonal");
    } else {
        console.log("Not Orthogonal");
    }

    console.log("Dot Product =", result);
}