import Board from "@/app/components/Board";
export default function Home() {
    return (
        <main className="flex flex-col items-center min-h-screen justify-center">
            <h1 className="text-4xl font-bold">OX Play</h1>
            <p>tic-tac-toe for two Players</p>
            <Board />
        </main>
    )
}
