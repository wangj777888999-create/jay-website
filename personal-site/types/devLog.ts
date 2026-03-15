export type DevLogFile = {
  name: string
  description?: string
  url: string
}

export type DevLogBlock = {
  id: string
  timeLabel?: string
  title: string
  description: string
  files?: DevLogFile[]
}

export type DevLogEntry = {
  id: string
  date: string
  title?: string
  summary: string
  tags?: string[]
  blocks: DevLogBlock[]
}

