import { useEffect, useState } from 'react'
const API_URL = 'https://sienna-meerkat-819448.hostingersite.com/api/visits/' // mismo dominio

export default function VisitCounter() {
    const [count, setCount] = useState<number | null>(null)

    useEffect(() => {
        const key = 'ev-session-counted'
        const already = sessionStorage.getItem(key) === '1'

        async function run() {
            const method = already ? 'GET' : 'POST'
            try {
                const res = await fetch(API_URL, { method, credentials: 'include' })
                const data = await res.json()
                setCount(Number(data.total ?? 0))
                if (!already) sessionStorage.setItem(key, '1')
            } catch {
                setCount(null)
            }
        }
        run()
    }, [])

    if (count === null) return <span>0</span>
    return <span>{count.toLocaleString('es-CO')}</span>
}