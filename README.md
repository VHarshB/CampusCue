# CampusCue Connect

CampusCue Connect helps two ASU students with a shared interest and overlapping free time arrange a public meetup. Each student opts into matching and separately approves the proposed introduction before either sees the other student's name or the meetup location.

## Run the Track 2 demo

Open the [GitHub Pages demo](https://vharshb.github.io/CampusCue/) to try both simulated chats. Matching runs in the browser and refreshing starts a new demo.

From the repository root, with Node.js 22 or later:

```sh
cd track2
npm test
npm start
```

Open [http://localhost:3000](http://localhost:3000). The Node server serves both the frontend and the API. You can also start it with `node src/server.js` and run the tests with `node --test tests/*.test.js`.

1. Select **Yes, find someone** in both student chats. Each sees an anonymous proposal.
2. Select **Yes, introduce me** in one chat. The proposal stays anonymous while the other student decides.
3. Select **Yes, introduce me** in the second chat. Both see the introduction and a suggested public meetup.
4. Use **End both sessions & reset** to replay, or select **No thanks** at step 2 to show a declined introduction.

The browser uses two simulated Cubbie chats and the actual matching API. Each demo has its own matching room. The coordinator keeps temporary sessions in memory. Real Cubbie integration still needs an HTTPS deployment and verification with two accounts.

## Project files

- [Track 2 guide](track2/README.md) covers the browser demo, API, command-line test, and deployment.
- [Agent protocol](track2/AGENT_PROTOCOL.md) describes opt-in, proposals, mutual approval, and expiry.
- [Cubbie handoff](track2/CUBBIE_HANDOFF.md) covers connecting the Skill to a deployed coordinator.
- [Test plan](TEST_PLAN.md) covers the browser flow and real-account checks.

## Branches

| Branch | Scope |
|---|---|
| [matchmaking](https://github.com/VHarshB/CampusCue/tree/matchmaking) | Track 2 coordinator, browser demo, and optional Cubbie bridge |
| [main](https://github.com/VHarshB/CampusCue/tree/main) | Track 1 CampusCue Skill for campus activity recommendations |
| [rally-bot](https://github.com/VHarshB/CampusCue/tree/rally-bot) | Track 3 Rally Discord group-chat prototype |
