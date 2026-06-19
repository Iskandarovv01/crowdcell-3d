export class FpsCounter {
  private frames = 0;
  private elapsed = 0;
  private current = 60;

  update(delta: number) {
    this.frames += 1;
    this.elapsed += delta;
    if (this.elapsed >= 0.5) {
      this.current = Math.round(this.frames / this.elapsed);
      this.frames = 0;
      this.elapsed = 0;
    }
    return this.current;
  }
}
