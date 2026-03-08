'use client'

import { useEffect, useRef, useState } from 'react'
import { Search, Upload, FolderPlus } from 'lucide-react'
import DocumentsTable from './_components/DocumentsTable'
import { DocumentItem } from './_components/DocumentRow'

const API = 'http://localhost:4000'

export default function DocumentsPage() {
  const [items, setItems] = useState<DocumentItem[]>([])
  const [query, setQuery] = useState('')

  const filteredItems = items.filter((item) =>
    item.name.toLowerCase().includes(query.toLowerCase())
  )
  const fileInputRef = useRef<HTMLInputElement>(null)

  async function fetchItems() {
    const res = await fetch(`${API}/items`)
    const data = await res.json()
    setItems(
      data.map((row: any) => ({
        id: row.id,
        type: row.type,
        name: row.name,
        createdBy: row.created_by,
        date: new Date(row.created_at).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
        ...(row.type === 'file' && { fileSize: row.file_size ? `${row.file_size} KB` : '—' }),
      }))
    )
  }

  useEffect(() => { fetchItems() }, [])

  async function handleFilesSelected(e: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files ?? [])
    await Promise.all(
      files.map((file) =>
        fetch(`${API}/items`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: file.name,
            type: 'file',
            file_size: Math.ceil(file.size / 1024),
            created_by: 'John Green',
          }),
        })
      )
    )
    e.target.value = ''
    fetchItems()
  }

  async function handleDelete(ids: number[]) {
    await Promise.all(ids.map((id) => fetch(`${API}/items/${id}`, { method: 'DELETE' })))
    fetchItems()
  }

  async function handleAddFolder() {
    const name = window.prompt('Folder name:')
    if (!name) return
    await fetch(`${API}/items`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, type: 'folder', created_by: 'John Green' }),
    })
    fetchItems()
  }

  return (
    <main className="p-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-semibold text-gray-800">Documents</h1>
        <div className="flex gap-3">
          <input
            ref={fileInputRef}
            type="file"
            multiple
            className="hidden"
            onChange={handleFilesSelected}
          />
          <button
            onClick={() => fileInputRef.current?.click()}
            className="flex items-center gap-2 px-4 py-2 border border-blue-700 text-blue-700 rounded-md hover:bg-blue-50 transition-colors"
          >
            <Upload size={16} />
            Upload files
          </button>
          <button
            onClick={handleAddFolder}
            className="flex items-center gap-2 px-4 py-2 bg-blue-900 text-white rounded-md hover:bg-blue-800 transition-colors"
          >
            <FolderPlus size={16} />
            Add new folder
          </button>
        </div>
      </div>

      <div className="flex items-center gap-2 border border-gray-300 rounded-md px-3 py-2 w-64 bg-white">
        <input
          type="text"
          placeholder="Search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="flex-1 outline-none text-sm text-gray-700 placeholder-gray-400"
        />
        <Search size={16} className="text-blue-700" />
      </div>

      <DocumentsTable items={filteredItems} onDelete={handleDelete} />
    </main>
  )
}
