export class BlogContentError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "BlogContentError";
  }
}