/** 客户端数据入口：带专用 header 打 host 的 /api/github-hot-trending/board。 */
export const API = '/api/github-hot-trending';
export const HEADER = 'x-dsh-github-hot-trending';
export interface Insight { value: string; scenarios: string; source: string; readmeUrl?: string; }
export interface TrendItem { rank: number; fullName: string; url: string; description: string; language: string; starsText: string; delta: number; deltaUnit: string; insight?: Insight; }
export interface BoardResult { ok: boolean; fetchedAt: string; mode: string; trending?: { items: TrendItem[]; count: number }; hot?: { items: TrendItem[]; count: number }; warnings?: string[]; markdown?: string; message?: string; }
export async function getBoard(params: { mode: string; period: string; language: string; limit: number; enrich: boolean; force?: boolean }, signal?: AbortSignal): Promise<BoardResult> {
  const q = new URLSearchParams({ mode: params.mode, period: params.period, language: params.language, limit: String(params.limit), enrich: params.enrich ? '1' : '0', ...(params.force ? { force: '1' } : {}) });
  const resp = await fetch(API + '/board?' + q.toString(), { headers: { [HEADER]: '1' }, cache: 'no-store', ...(signal ? { signal } : {}) });
  const json = await resp.json().catch(() => ({})) as BoardResult;
  if (!resp.ok || json.ok === false) throw new Error(json.message || ('HTTP ' + resp.status));
  return json;
}
