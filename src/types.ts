export type CallOutcome =
  | 'interested'
  | 'transfer'
  | 'no_response'
  | 'wrong_number'

export type CallPurpose = 'acquisition' | 'retention'

export interface CallRecord {
  id: string
  callId: string
  date: string
  phone: string
  customerName: string
  purpose: CallPurpose
  outcome: CallOutcome
  durationSec: number
  summary: string
  recording: string
  language: 'TR' | 'EN'
}

export const OUTCOME_LABELS: Record<CallOutcome, string> = {
  interested: 'İlgili',
  transfer: 'Temsilciye aktarım',
  no_response: 'Yanıt yok',
  wrong_number: 'Hatalı numara',
}

export const PURPOSE_LABELS: Record<CallPurpose, string> = {
  acquisition: 'Yeni müşteri',
  retention: 'Elde tutma',
}
