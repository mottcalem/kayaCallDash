import type { CallRecord } from '../types'

export const calls: CallRecord[] = [
  {
    id: '1',
    callId: '019f931f-f0da-7887-a1eb-580fe858d899',
    date: '2026-07-24T07:56:00.000Z',
    phone: '+905382120458',
    customerName: 'Uğur Bey',
    purpose: 'acquisition',
    outcome: 'interested',
    durationSec: 186,
    language: 'TR',
    recording: '/recordings/kaya-basarili-uzun.wav',
    summary:
      'Müşteri kimliğini doğruladı ve Kaya Artemis otelinde Ağustos ayı için tatil planlarını paylaştı (2 yetişkin, çocuk yok). Görüşme tonu olumlu; tatil tarihi ve kişi sayısı netleştirildi. Satış ekibine sıcak lead olarak aktarılabilir.',
  },
  {
    id: '2',
    callId: '019f931b-c7f7-7aa5-b51e-d4a6a9e0e9c7',
    date: '2026-07-24T07:52:00.000Z',
    phone: '+905382120458',
    customerName: 'Uğur Bey',
    purpose: 'acquisition',
    outcome: 'transfer',
    durationSec: 142,
    language: 'TR',
    recording: '/recordings/kaya-basarili1.wav',
    summary:
      'Yapay zeka temsilcisi Kaya Club üyelik avantajlarını aktardı. Müşteri puanlarıyla konaklama kullanmak istediğini belirtti ve canlı temsilciye bağlanmayı talep etti. Üyelik elde tutma fırsatı; insan operatöre yönlendirildi.',
  },
  {
    id: '4',
    callId: '019f9317-a8c0-7227-a2e0-c8e5f7a1b2c3',
    date: '2026-07-24T07:47:00.000Z',
    phone: '+905382120458',
    customerName: 'Adam',
    purpose: 'acquisition',
    outcome: 'transfer',
    durationSec: 98,
    language: 'EN',
    recording: '/recordings/KC-pasif-EN.wav',
    summary:
      'Müşteri Kaya Club avantajlarını dinledi; fiyat teklifi almak veya puan kullanımı için insan temsilciyle görüşmek istedi. Nazik ve ilgili bir tonla aktarım talebinde bulundu.',
  },
  {
    id: '5',
    callId: '019f9317-a8c0-7227-a2e0-c8e5f7a1b2c3',
    date: '2026-07-24T07:47:00.000Z',
    phone: '+905382120458',
    customerName: 'Ugur',
    purpose: 'acquisition',
    outcome: 'wrong_number',
    durationSec: 98,
    language: 'TR',
    recording: '/recordings/hatali-no.wav',
    summary:
      'Aranan numara hatalı. Kişi kendisi değil.',
  },
]
