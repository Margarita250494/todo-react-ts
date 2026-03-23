import * as React from 'react'

export type TField = {
  className?: string,
  id: string,
  label: string,
  type?: string,
  onChange: (event: React.ChangeEvent<HTMLInputElement>) => void
  value: string
}

export type TButton = {
  className?: string;
  type?: "button" | "submit" | "reset" | undefined;
  children?: React.ReactNode;
}

export type TTodoItem = {
  className?: string,
  id: string,
  title: string,
  isDone: boolean,
  onDeleteTask: (id: string) => void
  onTaskCompleteChange: (id: string, isDone: boolean) => void
}

export type TTasks = {
  id: string,
  title: string,
  isDone: boolean,
}

export type TTodoInfo = {
  total: number,
  done: number;
  onDeleteAllTasks: () => void
}

export type TTodoList = {
  tasks: TTasks[];
  onDeleteTask: (id: string) => void
  onTaskCompleteChange: (id: string, isDone: boolean) => void
  filteredTasks: TTasks[] | null
}