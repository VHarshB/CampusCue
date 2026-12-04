import '../src/engine.js';

const agent = new globalThis.MatchmakingAgent();

export function request(route, token, payload) {
  switch (route) {
    case '/health': return { ok: true, demoRooms: true };
    case '/api/join': return agent.register(payload);
    case '/api/status': return agent.status(token);
    case '/api/approve': return agent.decide(token, payload.approve);
    case '/api/stop': return agent.stop(token);
    default: throw new Error('Unknown demo request.');
  }
}
