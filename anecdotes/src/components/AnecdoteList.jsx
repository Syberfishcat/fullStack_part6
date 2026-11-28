import { useNotificationActions } from '../notificationStore'
import { useAnecdotes, useAnecdoteActions, useFilter } from '../store'

const AnecdoteList = () => {
    const filter = useFilter()
    const anecdotes = useAnecdotes()
    const { vote, remove } = useAnecdoteActions()
    const { setNotification } = useNotificationActions()

    const shown = anecdotes
        .filter(a => a.content.toLowerCase().includes(filter.toLowerCase()))
        .toSorted((a, b) => b.votes - a.votes)
    
    const handleVote = async (anecdote) => {
        await vote(anecdote.id)
        setNotification(`you voted '${anecdote.content}'`)
    }

    return (
        <div>
            {shown.map((anecdote) => (
                <div key={anecdote.id}>
                    <div>{anecdote.content}</div>
                    <div>
                        has {anecdote.votes}
                        <button onClick={() => handleVote(anecdote)}>vote</button>
                        {anecdote.votes === 0 && (
                            <button onClick={() => remove(anecdote.id)}>delete</button>
                        )}
                    </div>
                </div>
            ))}
        </div>
    )
}

export default AnecdoteList