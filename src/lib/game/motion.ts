export type Spring = { position: number; velocity: number };

export function springToward(state: Spring, target: number, seconds: number, stiffness = 390, damping = 29): Spring {
  const dt = Math.min(Math.max(0, seconds), 1 / 45);
  const acceleration = (target - state.position) * stiffness - state.velocity * damping;
  const velocity = state.velocity + acceleration * dt;
  return { position: state.position + velocity * dt, velocity };
}

export function softPop(strength: number) {
  let spring = { position: 0, velocity: strength };
  const frames: number[] = [0];
  for (let sample = 0; sample < 28; sample++) {
    spring = springToward(spring, 0, 1 / 60, 275, 13);
    frames.push(spring.position);
  }
  frames.push(0);
  return frames;
}
