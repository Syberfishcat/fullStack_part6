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

    it('useAnecdotes returens only ancedotes matching the filter', () => {
        useAnecdoteStore.setState({
            anecdotes: [
            { id: '1', content: 'Real artists ship code', votes: 7 },
            { id: '2', content: 'Simplicity is the ultimate sophistication', votes: 5 },
            { id: '3', content: 'Untested CODE is broken code', votes: 3 },
            ],
            filter: 'code',
        })

        const { result } = renderHook(() => useAnecdotes())

        expect(result.current.map((a) => a.content)).toEqual([
            'Real artists ship code',
            'Untested CODE is broken code', 
        ])
    })

    it('voting increase the number of votes for an anecdote', async () => {
        useAnecdoteStore.setState({
            anecdotes: [
                { id: '1', content: 'Voted on', votes: 3 },
                { id: '2', content: 'Untouched', votes: 5 },
            ],
        })
        anecdoteService.update.mockImplementation(async (anecdote) => anecdote)

        await useAnecdoteStore.getState().actions.vote('1')

        const anecdotes = useAnecdoteStore.getState().anecdotes
        expect(anecdotes.find((a) => a.id === '1').votes).toBe(4)
        expect(anecdotes.find((a) => a.id === '2').votes).toBe(5)
        expect(anecdoteService.update).toHaveBeenCalledWith({
            id: '1',
            content: 'Voted on',
            votes: 4,
        })
    })

    
})