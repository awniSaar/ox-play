"use client";
import Square from "@/app/components/Square";
import {useState} from "react";

export default function Board() {
    const [squares, setSquares] = useState<(string | null)[]>(Array(9).fill(null));
    const [xIsNext, setXIsNext] = useState(true);

    const winner = calculateWinner(squares);
    function handleClick(index: number) {
        const next = squares.slice();
        if (next[index] !== null || winner) return;
        next[index] = xIsNext ? "X" : "O";
        setXIsNext(!xIsNext);
        setSquares(next);
    }


    return (
        <div>
            <div className="text-center">
                {winner ? ("Winner: " + winner) : (xIsNext ?  "Next Player X" : "Next Player O")}
            </div>
            <div className="grid grid-cols-3">
                {squares.map((square, index) => (
                    <Square key={index} value={square} onClickSquare={() => handleClick(index)}/>
                ))}

            </div>
        </div>
    )
}

function calculateWinner(squares: (string | null)[]) : string | null {
    const next = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [2, 5, 8], [0, 3, 6], [1, 4, 7], [0, 4, 8], [2, 4, 6]];
    for (const [a, b, c] of next) {
        if (squares[a] && squares[b] === squares[a] && squares[a] === squares[c]) return squares[a];
    }
   return null;
}