import { useNotificationActions } from "../notificationStore"
import { useAnecdoteActions } from "../store"

const AnecdoteForm = () => {
    const { add } = useAnecdoteActions()
    const { setNotification } = useNotificationActions()

    const addAnecdote = async (event) => {
        event.preventDefault()
        const content = event.target.anecdote.value
        event.target.anecdote.value = ''
        await add(content)
        setNotification(`you created '${content}'`)
    }

    return (
        <div>
            <h2>create new</h2>
            <form onSubmit={addAnecdote}>
                <div>
                <input name="anecdote" />
                </div>
                <button type="submit">create</button>
            </form>
        </div>
    )
}

export default AnecdoteForm