export const PING_SERVICE = Symbol('PING_SERVICE');

export interface IPingService {
  ping(): string;
}