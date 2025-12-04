import { createCollection, eq, useLiveQuery } from '@tanstack/react-db'
import { queryCollectionOptions } from '@tanstack/query-db-collection'
import { QueryClient } from "@tanstack/query-core"


const queryClient = new QueryClient()


// Define a collection that loads data using TanStack Query
export const todoCollection = createCollection(
  queryCollectionOptions({
    queryClient: queryClient,
    queryKey: ['todos'],
    queryFn: async () => {
      console.log('queryFn')
      await new Promise((resolve) => setTimeout(resolve, 1000))
      return [{
        id: 1,
        title: 'Buy groceries',
        completed: false,
      }]
    },
    getKey: (item) => item.id,
    
    onInsert: async ({ transaction }) => {
      const newItems = transaction.mutations.map((m) => m.modified)
      // console.log(`POST ${ne.title}`)
      console.log(`POST ${newItems[0].title} and ${newItems.length - 1} more`)
      
      return {refetch: false}
    },
    onUpdate: async ({ transaction }) => {
      const { original, modified } = transaction.mutations[0]
      const updates = transaction.mutations.map((m) => ({
        id: m.key,
        changes: m.changes,
      }))
      console.log(`PUT ${original.id} to ${modified.title}`, updates)
    },
    onDelete: async ({ transaction }) => {
      const ids = transaction.mutations.map((m) => m.key)
      console.log(`DELETE ${ids.join(', ')}`)
    },
  })
);
`
So how can we do this with real backend
just need to do the CRUD operations with user auth token
then backend needs to convert those crud into db calls, plus validate the auth token
backend could either auto route based on what user you are, or can be part of request and validated that its allowed (more scalbale maybe for when we add sharing?)
can store with sqlite, or for simpler can use KV with one key = one collection and always do the full fetching
`