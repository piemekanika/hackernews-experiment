export interface Story {
	id: number
	title: string
	url: string
	score: number
	by: string
	time: number
	descendants: number
}

const BASE = 'https://hacker-news.firebaseio.com/v0'

async function getJSON<T>(url: string): Promise<T> {
	const res = await fetch(url)
	if (!res.ok) throw new Error(`HTTP ${res.status}`)
	return res.json()
}

export async function getTodayStories(): Promise<Story[]> {
	const ids = await getJSON<number[]>(`${BASE}/topstories.json`)
	const todayStart = new Date()
	todayStart.setHours(0, 0, 0, 0)
	const since = Math.floor(todayStart.getTime() / 1000)

	const limitedIds = ids.slice(0, 150)
	const items = await Promise.all(
		limitedIds.map((id) => getJSON<any>(`${BASE}/item/${id}.json`)),
	)
	return items
		.filter(
			(it): it is Story =>
				it &&
				it.type === 'story' &&
				it.url &&
				it.time >= since &&
				typeof it.descendants === 'number',
		)
		.sort((a, b) => (b.descendants ?? 0) - (a.descendants ?? 0))
}
