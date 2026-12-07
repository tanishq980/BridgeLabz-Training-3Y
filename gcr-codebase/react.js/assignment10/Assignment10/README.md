# Assignment 10 - How to run

Each question has its own db.json and its own port. Open a NEW terminal for each:

cd Q1 && npx json-server@0.17.4 --watch db.json --port 3001 --delay 500
cd Q2 && npx json-server@0.17.4 --watch db.json --port 3002
cd Q3 && npx json-server@0.17.4 --watch db.json --port 3003
cd Q4 && npx json-server@0.17.4 --watch db.json --port 3004 --delay 1500
cd Q5 && npx json-server@0.17.4 --watch db.json --port 3005
cd Q6 && npx json-server@0.17.4 --watch db.json --port 3006

Then open that question's index.html in the browser.
(--delay just slows responses so loader/skeleton is visible; optional.)
Use json-server@0.17.4 - newer v1 beta does not support ?q= search the same way.

Testing failures:
- Q2: stop the server, then click toggle -> UI reverts + error message.
- Q4: remove one key (e.g. "orders") from db.json -> warning appears.
