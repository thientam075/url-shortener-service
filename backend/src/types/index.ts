export interface ShortenRequest {
  originalUrl: string;
  alias?: string;
}

export interface ShortenResponse {
  shortUrl: string;
  shortCode: string;
}