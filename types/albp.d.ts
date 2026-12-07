// TypeScript definitions for Adventure Land Community Standards (ALS1 / ALS2)
// Status: Draft (0.1.0)
// https://github.com/adventureland-community/standards

export interface AlbpEnvelope<TDomain extends string = string, TOp extends string = string> {
  proto: "albp";
  v: 1;
  domain: TDomain;
  op: TOp;
  id?: string;
}

export type AlbpNackReason =
  | "unsupported_version"
  | "busy"
  | "unknown_op"
  | "unknown_sid"
  | "full"
  | "below_min"
  | "wrong_payer"
  | "pending_expired"
  | "denied"
  | "no_mana"
  | "declined"
  | (string & {});

// --- ALS1: meta ---

export interface MetaHello extends AlbpEnvelope<"meta", "hello"> {}

export interface MetaCapabilities extends AlbpEnvelope<"meta", "capabilities"> {
  character: string;
  domains: string[];
}

export interface MetaNack extends AlbpEnvelope<"meta", "nack"> {
  reason: AlbpNackReason;
  about?: { domain: string; op: string };
}

export type MetaMessage = MetaHello | MetaCapabilities | MetaNack;

// --- Domain: info ---

export interface InfoPosRequest extends AlbpEnvelope<"info", "pos"> {}

export interface InfoPosReply extends AlbpEnvelope<"info", "pos"> {
  map: string;
  x: number;
  y: number;
  server: { region: string; id: string };
}

export type TradeKind = "buy" | "sell" | "swap" | "giveaway";

export type TradeWant =
  | string
  | { name: string; level?: number; p?: string; q?: number };

export interface InfoTradeSlot {
  name: string;
  rid: string;
  price?: number;
  want?: TradeWant;
  b?: boolean;
  giveaway?: number;
  list?: string[];
  level?: number;
  q?: number;
  p?: string;
  ps?: string[];
  stat_type?: string;
  expires?: string;
  [key: string]: unknown;
}

export interface InfoTradesFilter {
  kind?: TradeKind;
  item?: string;
  min_level?: number;
  max_level?: number;
  p?: string;
}

export interface InfoTradesRequest extends AlbpEnvelope<"info", "trades"> {
  filter?: InfoTradesFilter;
}

export interface InfoTradesReply extends AlbpEnvelope<"info", "trades"> {
  map: string;
  x: number;
  y: number;
  slots: Record<string, InfoTradeSlot>;
}

export type InfoMessage =
  | InfoPosRequest
  | InfoPosReply
  | InfoTradesRequest
  | InfoTradesReply;

// --- Domain: payments ---

export interface PaymentsQuote extends AlbpEnvelope<"payments", "quote"> {
  ref: { domain: string; op: string; [key: string]: unknown };
}

export interface PaymentsInvoice extends AlbpEnvelope<"payments", "invoice"> {
  invoice_id: string;
  pay_to: string;
  amount: number;
  expires_at: number;
}

export interface PaymentsPaid extends AlbpEnvelope<"payments", "paid"> {
  invoice_id: string;
  payer: string;
  amount: number;
}

export type PaymentsMessage = PaymentsQuote | PaymentsInvoice | PaymentsPaid;

// --- Domain: leases ---

export interface LeaseOffer {
  sid: string;
  kind: string;
  title: string;
  where?: { map: string; x?: number; y?: number };
  pricing: { model: "gold_per_minute"; gold_per_minute: number; min_minutes?: number };
  capacity?: { max: number; open: number };
  open: boolean;
  pending_window_ms?: number;
  warns_at_ms?: number[];
}

export interface LeasesCatalogRequest extends AlbpEnvelope<"leases", "catalog"> {}

export interface LeasesCatalogReply extends AlbpEnvelope<"leases", "catalog"> {
  provider: string;
  roles: { pay_to: string; host: string };
  offers: LeaseOffer[];
}

export interface LeasesSubscribe extends AlbpEnvelope<"leases", "subscribe"> {
  sid: string;
  payer: string;
  consumer: string;
  intent_ms?: number;
}

export interface LeasesStatus extends AlbpEnvelope<"leases", "status"> {
  sid: string;
  phase: "pending" | "active";
  pay_to?: string;
  host?: string;
  pending_until?: number;
  lease?: {
    active: boolean;
    payer: string;
    consumer: string;
    expires_at: number;
    remaining_ms: number;
  };
}

export interface LeasesWarn extends AlbpEnvelope<"leases", "warn"> {
  sid: string;
  remaining_ms: number;
  msg?: string;
}

export interface LeasesEnd extends AlbpEnvelope<"leases", "end"> {
  sid: string;
  reason: string;
}

export type LeasesMessage =
  | LeasesCatalogRequest
  | LeasesCatalogReply
  | LeasesSubscribe
  | LeasesStatus
  | LeasesWarn
  | LeasesEnd;

// --- Domain: teleport ---

export interface TeleportRequest extends AlbpEnvelope<"teleport", "request"> {
  target?: { map: string; x?: number; y?: number };
}

export interface TeleportAccept extends AlbpEnvelope<"teleport", "accept"> {
  eta_ms?: number;
  cost?: number;
}

export interface TeleportReady extends AlbpEnvelope<"teleport", "ready"> {
  map: string;
  x: number;
  y: number;
}

export type TeleportMessage = TeleportRequest | TeleportAccept | TeleportReady;

// --- Domain: reputation ---

export type ReputationStance = "trusted" | "neutral" | "avoid";

export interface ReputationQuery extends AlbpEnvelope<"reputation", "query"> {
  subject: string;
}

export interface ReputationScore extends AlbpEnvelope<"reputation", "score"> {
  subject: string;
  stance: ReputationStance;
  tags?: string[];
  note?: string;
}

export interface ReputationVouch extends AlbpEnvelope<"reputation", "vouch"> {
  subject: string;
  stance: ReputationStance;
  tags?: string[];
  note?: string;
}

export type ReputationMessage = ReputationQuery | ReputationScore | ReputationVouch;

// --- Union ---

export type AlbpMessage =
  | MetaMessage
  | InfoMessage
  | PaymentsMessage
  | LeasesMessage
  | TeleportMessage
  | ReputationMessage
  | AlbpEnvelope;

// --- ALS2: Service Registry ---

export type CharacterClass =
  | "merchant"
  | "mage"
  | "priest"
  | "warrior"
  | "ranger"
  | "rogue"
  | "paladin";

export interface RegistryCharacter {
  name: string;
  class?: CharacterClass;
  domains: string[];
  notes?: string;
}

export interface RegistryProvider {
  handle: string;
  proto: "albp";
  v: 1;
  servers: string[];
  characters: RegistryCharacter[];
}

export interface RegistryIndex {
  generated_at: string;
  providers: RegistryProvider[];
}
