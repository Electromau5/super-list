export type ListType =
  | 'grocery'
  | 'shopping'
  | 'travel'
  | 'reading'
  | 'watching'
  | 'todo'
  | 'other'

export interface List {
  id: string
  name: string
  type: ListType
  createdAt: string
  updatedAt: string
  itemCount: number
  checkedCount: number
}

export interface Item {
  id: string
  listId: string
  text: string
  note: string
  checked: boolean
  position: number
  createdAt: string
  updatedAt: string
}
