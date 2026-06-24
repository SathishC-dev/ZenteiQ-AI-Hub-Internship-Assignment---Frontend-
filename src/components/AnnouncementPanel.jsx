import { useState } from 'react'
import { Pin } from 'lucide-react'
import { formatDate } from '../utils/format'

function AnnouncementPanel({ announcements, expanded = false }) {

  const [pinnedItems, setPinnedItems] = useState(
    announcements.filter(item => item.pinned).map(item => item.id)
  )

  const visibleAnnouncements = expanded ? announcements : announcements.slice(0, 2)

  function handlePin(id) {
    setPinnedItems(prev =>
      prev.includes(id)
        ? prev.filter(item => item !== id)
        : [...prev, id]
    )
  }

  return (
    <section className="panel announcement-panel">
      <div className="panel-header">
        <div>
          <h2>Announcements</h2>
          <p>Latest updates for project teams</p>
        </div>
        <Pin size={22} />
      </div>

      <div className="announcement-list">
        {visibleAnnouncements.map((announcement) => (
          <article className="announcement-card" key={announcement.id}>
            <div>
              <h3>{announcement.title}</h3>
              <p>{announcement.body}</p>
              <small>{formatDate(announcement.date)}</small>
            </div>

            <button
              className="pin-button"
              onClick={() => handlePin(announcement.id)}
            >
              <Pin size={16} />
            </button>

            {pinnedItems.includes(announcement.id) && (
              <span className="pin-badge">Pinned</span>
            )}

          </article>
        ))}
      </div>
    </section>
  )
}

export default AnnouncementPanel