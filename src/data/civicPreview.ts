export const roles = ['Citizen', 'Manager', 'Officer', 'Super Admin'] as const
export type Role = typeof roles[number]
export const lifecycle = ['Ready to submit','Under review','Assigned','In progress','Resolved','Closed'] as const
export type Status = typeof lifecycle[number]
export type DemoState = { status: Status; title: string; locality: string; category: string; officer: string; resolution: string }
export type DemoAction =
  | { type: 'submit'; title: string; locality: string; category: string }
  | { type: 'assign'; officer: string }
  | { type: 'start' }
  | { type: 'resolve'; resolution: string }
  | { type: 'close' }
  | { type: 'reset' }

export const initialDemo: DemoState = {
  status: 'Ready to submit', title: 'Pothole near community centre', locality: 'Example ward',
  category: 'Roads and transportation', officer: '', resolution: '',
}

export function advanceDemo(state: DemoState, action: DemoAction): DemoState {
  switch (action.type) {
    case 'reset': return { ...initialDemo }
    case 'submit':
      return state.status === 'Ready to submit' && action.title.trim() && action.locality.trim() && action.category
        ? { ...state, title: action.title.trim(), locality: action.locality.trim(), category: action.category, status: 'Under review' } : state
    case 'assign':
      return state.status === 'Under review' && action.officer.trim()
        ? { ...state, officer: action.officer, status: 'Assigned' } : state
    case 'start': return state.status === 'Assigned' ? { ...state, status: 'In progress' } : state
    case 'resolve': return state.status === 'In progress' && action.resolution.trim()
      ? { ...state, resolution: action.resolution.trim(), status: 'Resolved' } : state
    case 'close': return state.status === 'Resolved' ? { ...state, status: 'Closed' } : state
  }
}
export function departmentFor(category: string) {
  return category === 'Water supply' ? 'Water Services' : category === 'Waste and sanitation' ? 'Sanitation' : 'Roads and Transportation'
}
