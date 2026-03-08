'use client'

import { useEffect, useRef, useState } from 'react'
import { ArrowDownUp, ChevronLeft, ChevronRight } from 'lucide-react'
import DocumentRow, { DocumentItem } from './DocumentRow'

export default function DocumentsTable({ items, onDelete }: { items: DocumentItem[]; onDelete: (ids: number[]) => void }) {
  const rowsPerPage = 10
  const [currentPage, setCurrentPage] = useState(1)
  const [selectedIds, setSelectedIds] = useState<Set<number>>(new Set())
  const lastClickedIndexRef = useRef<number | null>(null)

  const totalPages = Math.max(1, Math.ceil(items.length / rowsPerPage))
  const paginated = items.slice((currentPage - 1) * rowsPerPage, currentPage * rowsPerPage)

  const allSelected = paginated.length > 0 && paginated.every((item) => selectedIds.has(item.id))

  function toggleSelectAll() {
    setSelectedIds((prev) => {
      const next = new Set(prev)
      if (allSelected) {
        paginated.forEach((item) => next.delete(item.id))
      } else {
        paginated.forEach((item) => next.add(item.id))
      }
      return next
    })
  }

  function toggleRow(id: number, index: number, e: React.MouseEvent<HTMLInputElement>) {
    if (e.shiftKey && selectedIds.size > 0 && lastClickedIndexRef.current !== null) {
      const start = Math.min(lastClickedIndexRef.current, index)
      const end = Math.max(lastClickedIndexRef.current, index)
      setSelectedIds((prev) => {
        const next = new Set(prev)
        paginated.slice(start, end + 1).forEach((item) => next.add(item.id))
        return next
      })
    } else {
      setSelectedIds((prev) => {
        const next = new Set(prev)
        next.has(id) ? next.delete(id) : next.add(id)
        return next
      })
      lastClickedIndexRef.current = index
    }
  }

  useEffect(() => { setCurrentPage(1) }, [items])

return (
    <div className="mt-6 rounded-md overflow-hidden border border-gray-200">
<table className="w-full">
        <thead>
          <tr className="bg-blue-950 text-white text-sm">
            <th className="px-4 py-3 w-10">
              <input type="checkbox" className="w-4 h-4" checked={allSelected} onChange={toggleSelectAll} />
            </th>
            <th className="px-4 py-3 text-left font-medium">
              <div className="flex items-center gap-1">
                Name <ArrowDownUp size={14} />
              </div>
            </th>
            <th className="px-4 py-3 text-left font-medium">Created by</th>
            <th className="px-4 py-3 text-left font-medium">
              <div className="flex items-center gap-1">
                Date <ArrowDownUp size={14} />
              </div>
            </th>
            <th className="px-4 py-3 text-left font-medium">File size</th>
            <th className="px-4 py-3 w-10" />
          </tr>
        </thead>
        <tbody className="bg-white">
          {paginated.length === 0 ? (
            <tr>
              <td colSpan={6} className="px-4 py-8 text-center text-sm text-gray-400">
                No results found.
              </td>
            </tr>
          ) : (
            paginated.map((item, index) => (
              <DocumentRow
                key={item.id}
                item={item}
                checked={selectedIds.has(item.id)}
                onToggle={(e) => toggleRow(item.id, index, e)}
                deleteCount={selectedIds.has(item.id) ? selectedIds.size : 1}
                onDelete={() => {
                  const ids = selectedIds.has(item.id) ? [...selectedIds] : [item.id]
                  setSelectedIds(new Set())
                  onDelete(ids)
                }}
              />
            ))
          )}
        </tbody>
      </table>

      <div className="flex items-center justify-end px-4 py-3 border-t border-gray-200 bg-white text-sm text-gray-600">
        <div className="flex items-center gap-1">
          <button
            onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
            disabled={currentPage === 1}
            className="p-1 disabled:opacity-40"
          >
            <ChevronLeft size={16} />
          </button>

          {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
            <button
              key={page}
              onClick={() => setCurrentPage(page)}
              className={`w-7 h-7 rounded text-sm ${
                page === currentPage
                  ? 'text-blue-700 font-semibold'
                  : 'text-gray-500 hover:text-gray-800'
              }`}
            >
              {page}
            </button>
          ))}

          <button
            onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
            disabled={currentPage === totalPages}
            className="p-1 disabled:opacity-40"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </div>
  )
}
