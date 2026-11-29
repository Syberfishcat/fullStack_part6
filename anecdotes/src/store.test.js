import { describe, it, expect, vi, beforeEach } from 'vitest'
import { useAnecdoteStore, useAnecdotes } from './store'
import { renderHook } from '@testing-library/react'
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

    it('useAnecdotes returns anecdotes sorted by votes', () => {
        useAnecdoteStore.setState({
            anecdotes: [
                { id: '1', content: 'low', votes: 1 },
                { id: '2', content: 'high', votes: 5 },
                { id: '3', content: 'mid', votes: 3 },
            ],
        })

        const { result } = renderHook(() => useAnecdotes())

        expect(result.current.map((a) => a.votes)).toEqual([5, 3, 1])
    })

    
})