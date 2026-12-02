const { knightMoves } = require("./index.js");

describe("Knight Moves", () => {
    test("Is defined", () => {
        expect(knightMoves).toBeDefined();
    });
    test("Works for starting [0,0] and target of [2,1]", () => {
        expect(knightMoves([0,0],[2,1])).toBe(true);
    });
    test("Works for starting [0,0] and target of [2,5]", () => {
        expect(knightMoves([0,0],[2,5])).toBe(true);
    });
    test("Works for out of bounds inputs starting [0,0] and target of [-2,8]", () => {
        expect(knightMoves([0,0],[-2,5])).toBe(false);
    });
});