import { useMemo, useState, useEffect } from 'react'
import { Bell, CalendarDays, GraduationCap, Moon, Search, Sun } from 'lucide-react'
import { announcements, assignments as assignmentSeed, metrics, students } from './data/mockData'
import { ACADEMIC_TERM_LABEL, CURRENT_FACULTY_USER, REVIEW_STAGE_LABELS, isAtRisk } from './data/canaries'
import { useLocalStorage } from './hooks/useLocalStorage'

import Header from './components/Header'
import Sidebar from './components/Sidebar'
import MetricCard from './components/MetricCard'
import StudentTable from './components/StudentTable'
import AssignmentList from './components/AssignmentList'
import AnnouncementPanel from './components/AnnouncementPanel'
import StudentModal from './components/StudentModal'
import NewAssignmentForm from './components/NewAssignmentForm'

function App() {
  const [activeTab, setActiveTab] = useState('dashboard')
  const [query, setQuery] = useState('')
  const [department, setDepartment] = useState('All')
  const [selectedStudent, setSelectedStudent] = useState(null)
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [theme, setTheme] = useLocalStorage('campus-theme', 'light')
  const [assignmentItems, setAssignmentItems] = useState(assignmentSeed)
  const [showNotifications, setShowNotifications] = useState(false)

  useEffect(() => {
    document.body.className = theme
  }, [theme])

  const filteredStudents = useMemo(() => {
    return students.filter((student) => {
      const matchesQuery = student.name
        .toLowerCase()
        .includes(query.trim().toLowerCase())

      const matchesDepartment =
        department === 'All' || student.department === department

      return matchesQuery && matchesDepartment
    })
  }, [query, department])

  const openItems = useMemo(() => {
    return assignmentItems
      .filter(item => item.completed !== true)
      .sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate))
  }, [assignmentItems])

  const averageProgress =
  students.length === 0
    ? 0
    : students.reduce((sum, student) => sum + (Number(student.progress) || 0), 0) /
      students.length

  const atRiskCount = students.filter(isAtRisk).length

  function handleCreateAssignment(formData) {
    setAssignmentItems(prev => [
      ...prev,
      { id: Date.now(), completed: false, ...formData }
    ])
  }

  function handleToggleAssignment(id) {
    setAssignmentItems(prev =>
      prev.map(item =>
        item.id === id
          ? { ...item, completed: !Boolean(item.completed) }
          : item
      )
    )
  }

  function handleThemeToggle() {
    setTheme(prev => (prev === 'light' ? 'dark' : 'light'))
  }

  return (
    <div className={`app-shell theme-${theme}`}>
      <Sidebar
        isOpen={sidebarOpen}
        activeTab={activeTab}
        onChangeTab={setActiveTab}
        onClose={() => setSidebarOpen(false)}
      />

      <main className="main-content">
        <Header
          title="Campus Crew"
          subtitle="Final year project dashboard"
          meta={`${CURRENT_FACULTY_USER.displayName} · ${CURRENT_FACULTY_USER.role}`}
          onMenuClick={() => setSidebarOpen(true)}
          actions={
            <div className="header-actions">
              <button
                className="icon-button"
                onClick={handleThemeToggle}
                aria-label="Toggle dark mode"
              >
                {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
              </button>

              <button
                className="icon-button notification-button"
                aria-label="Notifications"
                onClick={() => setShowNotifications(!showNotifications)}
              >
                <Bell size={18} />
                <span className="notification-dot">3</span>
              </button>
            </div>
          }
        />

        {showNotifications && (
          <div className="notification-panel">
            <h3>Notifications</h3>
            <p>3 teams need review updates.</p>
            <p>New assignment deadline added.</p>
            <p>Final review schedule published.</p>
          </div>
        )}

        {activeTab === 'dashboard' && (
          <section className="page-section">
            <div className="hero-card">
              <div>
                <p className="eyebrow">
                  <GraduationCap size={16} /> Faculty Console{' '}
                  <span className="term-chip">{ACADEMIC_TERM_LABEL}</span>
                </p>

                <h1>Track student projects, reviews, and blockers.</h1>

                <p>
                  Use this dashboard to identify teams that need mentoring support
                  before final review week.
                </p>

                <div className="hero-footer">
                  <small>{atRiskCount} teams need coordinator attention</small>

                  <ul className="stage-list" aria-label="Review stages">
                    {REVIEW_STAGE_LABELS.map((stage, index) => (
                      <li key={index}>{stage}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="hero-score">
                <span>{averageProgress.toFixed(0)}%</span>
                <small>Average project progress</small>
              </div>
            </div>

            <div className="metrics-grid">
              {metrics.map((metric) => (
                <MetricCard key={metric.label} {...metric} />
              ))}
            </div>

            <div className="content-grid">
              <section className="panel student-panel">
                <div className="panel-header wrap-header">
                  <div>
                    <h2>Students</h2>
                    <p>Filter students by name or department.</p>
                  </div>

                  <div className="filters">
                    <label className="search-box">
                      <Search size={16} />
                      <input
                        placeholder="Search students"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                      />
                    </label>

                    <select
                      value={department}
                      onChange={(e) => setDepartment(e.target.value)}
                    >
                      <option>All</option>
                      <option>Computer Science</option>
                      <option>Information Technology</option>
                      <option>Electronics</option>
                      <option>Mechanical</option>
                    </select>
                  </div>
                </div>

                <StudentTable
                  students={filteredStudents}
                  onSelectStudent={setSelectedStudent}
                />
              </section>

              <section className="side-stack">
                <AnnouncementPanel announcements={announcements} />

                <AssignmentList
                  assignments={openItems}
                  onToggle={handleToggleAssignment}
                />
              </section>
            </div>
          </section>
        )}

        {activeTab === 'assignments' && (
          <section className="page-section two-column-page">
            <section className="panel">
              <div className="panel-header">
                <div>
                  <h2>Assignment Planner</h2>
                  <p>Add a new task for project teams.</p>
                </div>
                <CalendarDays size={22} />
              </div>

              <NewAssignmentForm onCreate={handleCreateAssignment} />
            </section>

            <AssignmentList
              assignments={assignmentItems}
              onToggle={handleToggleAssignment}
              showCompleted
            />
          </section>
        )}

        {activeTab === 'announcements' && (
          <section className="page-section">
            <AnnouncementPanel announcements={announcements} expanded />
          </section>
        )}
      </main>

      {selectedStudent && (
        <StudentModal
          student={selectedStudent}
          onClose={() => setSelectedStudent(null)}
        />
      )}
    </div>
  )
}

export default App