import { PlannerScreen } from './components/PlannerScreen'
import { SCREENS, type ScreenId } from './data/screens'

const isScreenId = (id: string | null): id is ScreenId => id !== null && Object.hasOwn(SCREENS, id)

/** Preview a wireframe screen with ?screen=rowDone. Shows midRow by default. */
export default function App() {
  const id = new URLSearchParams(window.location.search).get('screen')
  return <PlannerScreen view={SCREENS[isScreenId(id) ? id : 'midRow']} />
}
