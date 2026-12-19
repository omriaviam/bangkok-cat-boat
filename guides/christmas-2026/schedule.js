// Calendar dates and local wall-clock times are always in Thailand.
TAI.schedule = (() => {
  const fmt = new Intl.DateTimeFormat('sv-SE', {
    timeZone: TAI.christmas.timezone, year:'numeric', month:'2-digit', day:'2-digit',
    hour:'2-digit', minute:'2-digit', hourCycle:'h23'
  })
  const addDay = (day, n) => new Date(Date.parse(day) + n*86400000).toISOString().slice(0,10)
  const scheduled = (w,day) => (!w.from || w.from <= day) && day <= w.to
  const overnight = w => w.end && w.start && w.end <= w.start
  const endDay = w => overnight(w) && w.end !== '00:00' ? addDay(w.to,1) : w.to
  function status(e, now = new Date()) {
    if (e.expiresAt && now >= new Date(e.expiresAt)) return 'ended'
    const [day, time] = fmt.format(now).split(' ')
    const past = e.dates.every(w => {
      const last = endDay(w)
      if (day !== last) return day > last
      return w.end && w.end !== '00:00' && time >= w.end
    })
    if (past) return 'ended'
    if (e.accessUnconfirmed) return 'accessUnconfirmed'
    if (e.dateUnconfirmed) return 'dateUnconfirmed'
    const current = e.dates.some(w => {
      if (overnight(w) && scheduled(w,addDay(day,-1)) && time < w.end) return true
      const opens = e.id === '02' && [0,6].includes(new Date(day).getUTCDay()) ? '14:00' : w.start
      return scheduled(w,day) && (!opens || time >= opens) && (!w.end || overnight(w) || time < w.end)
    })
    return current ? 'ongoing' : 'upcoming'
  }
  function matches(e,filter,now = new Date()) {
    if (filter === 'all') return true
    if (filter === 'free') return e.free && (!e.freeUntil || now < new Date(e.freeUntil))
    return (filter === '26' ? ['26','27'] : [filter]).some(d =>
      e.dates.some(w => scheduled(w,'2026-12-'+d)))
  }
  return {status, matches}
})()
