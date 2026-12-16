
type SquareProps = {
    value: string | null;
    onClickSquare : () => void;
}

export default function Square({value, onClickSquare} : SquareProps) {
    return (
            <button onClick={onClickSquare} className= "w-20 h-20 border font-bold text-4xl">{value}</button>
    )
}