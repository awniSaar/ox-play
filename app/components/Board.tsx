"use client";
import Square from "@/app/components/Square";
import {useState} from "react";


export default function Board() {
    const [squares, setSquares] = useState<(string | null)[]>(Array(9).fill(null));
    const [xIsNext, setXIsNext] = useState(true);

    const winner = calculateWinner(squares);
    const boardFull = squares.every(square => square !== null);
    const isDraw = boardFull && !winner;
    function handleClick(index: number) {
        const next = squares.slice();
        if (next[index] !== null || winner) return;
        next[index] = xIsNext ? "X" : "O";
        setXIsNext(!xIsNext);
        setSquares(next);
    }

    function resetGame() {
        setSquares(Array(9).fill(null));
        setXIsNext(true);
    }

    return (
        <div>
            <div className="text-center">
                {winner ? ("Winner: " + winner) : (isDraw ? "Draw!" : (xIsNext ?  "Next Player: X" : "Next Player: O"))}
            </div>
            <div className="grid grid-cols-3">
                {squares.map((square, index) => (
                    <Square key={index} value={square} onClickSquare={() => handleClick(index)}/>
                ))}

            </div>
            <div>
                <button onClick={resetGame} className="mt-4 border px-4 py-4 text-center">New Game</button>
            </div>
        </div>
    )
}

function calculateWinner(squares: (string | null)[]) : string | null {
    const lines = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [2, 5, 8], [0, 3, 6], [1, 4, 7], [0, 4, 8], [2, 4, 6]];
    for (const [a, b, c] of lines) {
        if (squares[a] && squares[b] === squares[a] && squares[a] === squares[c]) return squares[a];
    }
   return null;
}