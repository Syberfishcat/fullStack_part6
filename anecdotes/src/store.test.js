import { describe, it, expect, vi, beforeEach } from 'vitest'
import { useAnecdoteStore } from './store'
import anecdoteService from './services/anecdotes'

vi.mock('./services/anecdotes')

describe('anecdote store', () => {
    beforeEach(() => {
        useAnecdoteStore.setState({ anecdotes: [], filter: ''})
        vi.clearAllMocks()
    })

    it('initialize loads anecdotes from the backend', async () => {
        const mockAnecdotes = [
            { id: '1', content: 'Test anecdote one', votes: 3 },
            { id: '2', content: 'Test anecdote two', votes: 0 },
        ]
        anecdoteService.getAll.mockResolvedValue(mockAnecdotes)

        await useAnecdoteStore.getState().actions.initialize()

        expect(anecdoteService.getAll).toHaveBeenCalledTimes(1)
        expect(useAnecdoteStore.getState().anecdotes).toEqual(mockAnecdotes)

    })
})