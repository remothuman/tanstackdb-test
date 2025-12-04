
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


for the queryFn collection, theres two stores, authoritative and optimistic data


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

---
----
flaws:
- with the regular fetch collection
    - refetches everything unessesarily, 
        - have to do your own logic to store offline or do fetches since a certain time
        - does optimistic mutations, but refetches everything after every mutation, to confirm the truth, instead of being more confident in knowledge of what the truth should really look like and just receiving boolean as confirmation
            - but basically this would cause a lot of egress. but no more than reloading the page
            - you can supposedly just turn this off with onInsert: return { refetch: false }, but it seems to turn off the optimistic updates too for me? probably more to understand by reading the docs more
            - when using that you can also directly update the authoritative store with only diff that you get back from server. see docs 

- seemingly two places to put in your own integration, + limit of one integration at bottom level
    - expl
        - within the regular fetch thing and say onInsert then convert it to your api (maybe this is the less reccomened one)
        - and then an actual integration which removes the need for onInsert unless user needs to customize it
    - also overlap like i can't integrate with localstorageCollection and with query collection at once, have to put my own localstorage logic in the query collection (write my own integration basically but on top of another)
     - i think
    - I want to make my own integration idk where i should put it. depends on ig if its application specific or library, i wish in generall that were the same thing but maybe not? (im junior)
    - i want to convert all mods to a collection to be e2ee so you dont know what they are (or alternatively just the text inside of a row field)
     
     
- minor nitpick; pitch someone said of replacing tanstackquery is semi-undermined by relying on it, also the quickstart doc does not work because it does not reflect that you need to give it a tanstack query client
- maybe slightly more complicated to figure out than could be (maybe not), used to not support partial replication in one store, recently does, maybe that created unessesary complexity or something idk / double model (seems pretty good overall though + i am noob)
    - new mental model (cool + unavoidable), less than other sync engines maybe idk
        - rows are within a collection, but collection is on your machine, nah idk 
        -> great insight that the local collection can be a view on the server global database (or eq) and have multiple other ones
    
- pro/con: uses mental model of sql-like dbs. awesome 
    - but does this model work well for realtime text editing or presence cause i want to do that
        - hmm
        - would do put update on row on every keystroke, user would have to be notified of it (works if using method for that eg electric/power sync or im sure theres a way for me to add it with SSE)
        - would probably send down whole row in most cases instead of diff   (ithink - not whole collection though)
        - conflict what if two people changing at once. ideally merge with algo like crdts to get a decent guess at result instead of letting one of them win / and other lost / flickr.
            - may not be a big problem in practice idk, also crdts not perfect either, need more experience
        - how i model google doc. is it one row? is it collection of lines (or blocks)
        my app would probably be happy with blocks. so each block would be a row
        
        - can maybe integrate this with crdt although is that pointful. i mean yeah instead of text field on block row just put crdt binary data field. 
        then updates need to be pushed as and recieved as crdt diffs, then maybe it could work out
        but persisted not as diffs or else it would take up too much storage. which means with encryption we need a mergerator as well but yeah we could still use this library as frontend /react api maybe. or if unencrypted just have server merge itself into the db, then send out the diff, clients get the diff and merge into theres, then send what they were about to send (or did beforehand), server gets it, other client gets it, order does not matter cause of crdt
        
        - this good enough for my calendar app though
        
        
        