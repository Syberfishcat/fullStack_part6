import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { getAnecdotes, createAnecdote, updateAnecdote } from '../requests'
import { useNotify } from '../NotificationContext'


export const useAnecdotes = () => {
    const queryClient = useQueryClient()
    const notify = useNotify()

    const result = useQuery({
        queryKey: ['anecdotes'],
        queryFn: getAnecdotes,
        retry: 1,
    })

    const newAnecdoteMutation = useMutation({
        mutationFn: createAnecdote,
        onSuccess: (newAnecdote) => {
            queryClient.invalidateQueries({ queryKey: ['anecdotes']})
            notify(`anecdote '${newAnecdote.content}' created`)
        },
        onError: (error) => {
            notify(error.message)
        },
    })

    const voteMutation = useMutation({
        mutationFn: updateAnecdote,
        onSuccess: (updateAnecdote) => {
            queryClient.invalidateQueries({ queryKey: ['anecdotes']})
            notify(`anecdote '${updateAnecdote.content}' voted`)
        },
    })

    return {
        anecdotes: result.data,
        isPending: result.isPending,
        isError: result.isError,
        addAnecdote: (content) => newAnecdoteMutation.mutate({ content }),
        voteAnecdote: (anecdote) =>
            voteMutation.mutate({ ...anecdote, votes: anecdote.votes + 1}),
    }

}



