import { useAnecdotes, useAnecdoteActions, useFilter } from '../store'

const AnecdoteList = () => {
    const filter = useFilter()
    const anecdotes = useAnecdotes()
    const { vote } = useAnecdoteActions()

    const shown = anecdotes
        .filter(a => a.content.toLowerCase().includes(filter.toLowerCase()))
        .toSorted((a, b) => b.votes - a.votes)

    return (
        <div>
            {shown.map((anecdote) => (
                <div key={anecdote.id}>
                    <div>{anecdote.content}</div>
                    <div>
                        has {anecdote.votes}
                        <button onClick={() => vote(anecdote.id)}>vote</button>
                    </div>
                </div>
            ))}
        </div>
    )
}

export default AnecdoteList