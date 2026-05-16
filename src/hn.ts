import axios from 'axios'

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

export async function getTodayStories(): Promise<Story[]> {
	const { data: ids } = await axios.get<number[]>(`${BASE}/topstories.json`)
	const todayStart = new Date()
	todayStart.setHours(0, 0, 0, 0)
	const since = Math.floor(todayStart.getTime() / 1000)

	const limitedIds = ids.slice(0, 150) // cap to 150 for speed
	const items = await Promise.all(
		limitedIds.map((id) =>
			axios.get<any>(`${BASE}/item/${id}.json`).then((r) => r.data),
		),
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
