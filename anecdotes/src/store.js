
import { create } from 'zustand'
import anecdoteService from './services/anecdotes'

const getId = () => (100000 * Math.random()).toFixed(0)

const asObject = anecdote => ({
  content: anecdote,
  id: getId(),
  votes: 0
})

const useAnecdoteStore = create((set) => ({
  anecdotes: [],
  filter: '',
  actions: {
    vote: (id) => {
      set((state) => ({
        anecdotes: state.anecdotes.map((a) => 
          a.id === id ? {...a, votes: a.votes + 1 } : a
        ),
      }))
    },
    add: (content) => 
      set((state) => ({
        anecdotes: state.anecdotes.concat(asObject(content)),
      })),
    setFilter: (value) => set({ filter: value }),
    initialize: async () => {
      const anecdotes = await anecdoteService.getAll()
      set({ anecdotes })
    }
  },
}))

export const useFilter = () => useAnecdoteStore((state) => state.filter)
export const useAnecdotes = () => useAnecdoteStore((state) => state.anecdotes)
export const useAnecdoteActions = () => useAnecdoteStore((state) => state.actions)
