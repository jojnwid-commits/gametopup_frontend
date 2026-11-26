export interface Package { id: number; name: string; price_usd: string; price_khr: number; badge: string | null; image_url: string | null; }
export interface Game { id: number; name: string; slug: string; publisher: string; category: string; banner_url: string | null; icon_url: string | null; has_zone_id: boolean; packages: Package[]; }
export interface CreateOrderResponse { order_number: string; payment_status: string; amount: number | string; currency: 'IDR'; qris_string: string; payment_mode: 'live'; }
export interface OrderStatus { order_number: string; payment_status: 'pending' | 'paid' | 'failed' | 'cancelled'; delivery_status: 'pending' | 'processing' | 'completed' | 'failed'; created_at: string; paid_at: string | null; player_id: string; zone_id: string | null; package_name: string; game_name: string; amount: number | string; currency: 'IDR'; khqr_string: string | null; payment_mode: 'live'; delivery_mode: 'demo' | 'live'; verification_message?: string | null; }
export interface ApiError { message: string; }
export interface PaymentConfig { qris_merchant: string; qris_name: string; }
const MOCK_GAMES: Game[] = [
{ id: 1, name: 'Mobile Legends', slug: 'mobile-legends', publisher: 'Moonton', category: 'MOBA', banner_url: null, icon_url: null, has_zone_id: true, packages: [{ id: 1, name: '86 Diamonds', price_usd: '1.30', price_khr: 21000, badge: 'HOT', image_url: null }, { id: 2, name: '172 Diamonds', price_usd: '2.60', price_khr: 41000, badge: null, image_url: null }] },
{ id: 2, name: 'Free Fire', slug: 'free-fire', publisher: 'Garena', category: 'Battle Royale', banner_url: null, icon_url: null, has_zone_id: false, packages: [{ id: 3, name: '100 Diamonds', price_usd: '1.00', price_khr: 16000, badge: null, image_url: null }, { id: 4, name: '310 Diamonds', price_usd: '3.00', price_khr: 47000, badge: 'HOT', image_url: null }] },
{ id: 3, name: 'PUBG Mobile', slug: 'pubg-mobile', publisher: 'Tencent', category: 'Battle Royale', banner_url: null, icon_url: null, has_zone_id: false, packages: [{ id: 5, name: '60 UC', price_usd: '1.00', price_khr: 16000, badge: null, image_url: null }, { id: 6, name: '325 UC', price_usd: '5.00', price_khr: 79000, badge: 'HOT', image_url: null }] }
];
const MOCK = MOCK_GAMES;
export async function getGames(): Promise<Game[]> { return MOCK; }
export async function getGame(slug: string): Promise<Game> { const g = MOCK.find(x => x.slug === slug); if (!g) throw new Error('Game tidak ditemukan'); return g; }
export async function createOrder(data: any): Promise<CreateOrderResponse> { const game = MOCK.find(g => g.slug === data.game_slug) || MOCK[0]; const pkg = game.packages.find(p => p.id === Number(data.package_id)) || game.packages[0]; return { order_number: 'INV-' + Date.now().toString().slice(-8), payment_status: 'pending', amount: pkg.price_khr, currency: 'IDR', qris_string: 'QRIS-BAGAS-' + pkg.price_khr, payment_mode: 'live' }; }
export function getErrorMessage(e: any): string { if (!e) return 'Terjadi kesalahan'; if (typeof e === 'string') return e; if (e.message) return e.message; return 'Terjadi kesalahan'; }
export function getGameImageUrl(game: any): string { return game?.banner_url || game?.icon_url || '/placeholder.png'; }
export async function cancelOrder(orderNumber: string): Promise<any> { return { order_number: orderNumber, payment_status: 'cancelled' }; }
export async function checkOrderStatus(orderNumber: string): Promise<OrderStatus> { return getOrderStatus(orderNumber); }
export async function getOrderStatus(orderNumber: string): Promise<any> { return { order_number: orderNumber, payment_status: 'pending', amount: 0, currency: 'IDR', qris_string: 'QRIS-BAGAS-0', payment_mode: 'live' }; }
