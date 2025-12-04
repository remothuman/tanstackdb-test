
trying to figure it out

create collections
write sql-like queries
the queries get turned into 
1) REST API calls
2) queries on your local db

----------------

local db that syncs with a backend
can sync with REST apis (by integrating w/ tanstack-query ?)
can sync with sync engines by integrating with electricsql
and other protocols as well like graphql

integrating with rest/normal api:
- you define `onInsert`, `onUpdate`, `onDelete` and make them do api calls for you
- and `queryFn` to get all data,
`getKey` to show how to get the key of an item (presumably returned from queryFn as a [] ??)

- it automatically handles optimistic rollbacks, 
    (after converting the querybuilderlike commands to local + backend calls)

- `queryFn` is used for query collections mode,
it by default fetches the entirety of all data, but it also recieves the context `{limit, where, orderBy}` to allow for partial queries when syncMode is set to on-demand or progressive

- other modes such as the baas/sync-engine integrations have the syncing built into them and you provide a library specific identifier instead of queryFn


- the library decides how often to fetch and invalidate, you can configure what it does but it has sane defaults like refetching after you make a mutation

---

the db query builder and cacher thing is in memory, you need to integrate it with something with offline storage if you want that
can put in the fetch query a offline call instead of / in combo with a network one (I think), or integrate with a library that hs both 

---
how to define collection: in queryFn mode, just put the users auth state in the queryFn and use your traditional methods, have backend return whatever subset of data it wants, storing it however it wants
for integrations
- trailbase: 

----
liveQueries:
confused still
- there is livequeryCollectionOptions aka liveQueryCollections
and there is using regular collection with useLiveQuery
I see ig useLiveQuery is for react, and otherwise maybe the liveQueryCollection is for vanilla/etc and its named wierd because it is meant to be used a query from a normal collection, 