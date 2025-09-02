# cga-middle-mailbox-fast-tester

A small tool used to test the mailbox of the Central Branch of the Coast Guard Administration.

I’d been looking for an excuse to try developing a Tampermonkey script, and since I was also curious about Svelte, it felt like the perfect opportunity. I threw Vite into the mix, and the tech stack came together pretty naturally. 

I haven’t released the script on platforms like GreasyFork—mostly out of laziness and a few other reasons. 

The production code lives in the dist folder; just create a new script in Tampermonkey, paste the code, and you’re good to go.

## todo
  - [ ] Make it easier to modify the test target email address (possibly by adding a UI or something similar).
    - Feels like it’s going to end up with the same kind of UI as the original form anyway. So what’s the point of building this thing in the first place???