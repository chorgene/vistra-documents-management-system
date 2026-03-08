'use client'

import { useState } from 'react'
import { Folder, FileText, MoreHorizontal } from 'lucide-react'
import * as DropdownMenu from '@radix-ui/react-dropdown-menu'
import * as Dialog from '@radix-ui/react-dialog'

type FolderItem = {
  id: number
  type: 'folder'
  name: string
  createdBy: string
  date: string
}

type FileItem = {
  id: number
  type: 'file'
  name: string
  createdBy: string
  date: string
  fileSize: string
}

export type DocumentItem = FolderItem | FileItem

export default function DocumentRow({ item, checked, onToggle, onDelete, deleteCount }: { item: DocumentItem; checked: boolean; onToggle: (e: React.MouseEvent<HTMLInputElement>) => void; onDelete: () => void; deleteCount: number }) {
  const [confirmOpen, setConfirmOpen] = useState(false)

  return (
    <>
      <tr className="border-b border-gray-200 hover:bg-gray-50">
        <td className="px-4 py-3">
          <input type="checkbox" className="w-4 h-4" checked={checked} onChange={() => {}} onClick={onToggle} />
        </td>
        <td className="px-4 py-3">
          <div className="flex items-center gap-2">
            {item.type === 'folder' ? (
              <Folder size={18} className="text-yellow-500" />
            ) : (
              <FileText size={18} className="text-blue-500" />
            )}
            <span className="text-sm text-gray-800">{item.name}</span>
          </div>
        </td>
        <td className="px-4 py-3 text-sm text-gray-600">{item.createdBy}</td>
        <td className="px-4 py-3 text-sm text-gray-600">{item.date}</td>
        <td className="px-4 py-3 text-sm text-gray-600">
          {item.type === 'file' ? item.fileSize : '-'}
        </td>
        <td className="px-4 py-3">
          <DropdownMenu.Root>
            <DropdownMenu.Trigger asChild>
              <button className="text-gray-400 hover:text-gray-600">
                <MoreHorizontal size={18} />
              </button>
            </DropdownMenu.Trigger>
            <DropdownMenu.Portal>
              <DropdownMenu.Content
                align="end"
                sideOffset={4}
                className="z-50 min-w-30 rounded-md border border-gray-200 bg-white py-1 shadow-md"
              >
                <DropdownMenu.Item
                  onSelect={() => setConfirmOpen(true)}
                  className="cursor-pointer px-3 py-2 text-sm text-red-600 hover:bg-red-50 outline-none"
                >
                  Delete
                </DropdownMenu.Item>
              </DropdownMenu.Content>
            </DropdownMenu.Portal>
          </DropdownMenu.Root>
        </td>
      </tr>

      <Dialog.Root open={confirmOpen} onOpenChange={setConfirmOpen}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 bg-black/40 z-50" />
          <Dialog.Content className="fixed z-50 left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-sm rounded-lg bg-white p-6 shadow-xl">
            <Dialog.Title className="text-base font-semibold text-gray-800 mb-2">
              {deleteCount > 1 ? `Delete ${deleteCount} items?` : `Delete "${item.name}"?`}
            </Dialog.Title>
            <Dialog.Description className="text-sm text-gray-500 mb-6">
              This action cannot be undone.
            </Dialog.Description>
            <div className="flex justify-end gap-3">
              <Dialog.Close asChild>
                <button className="px-4 py-2 text-sm rounded-md border border-gray-300 text-gray-700 hover:bg-gray-50">
                  Cancel
                </button>
              </Dialog.Close>
              <button
                onClick={() => { setConfirmOpen(false); onDelete() }}
                className="px-4 py-2 text-sm rounded-md bg-red-600 text-white hover:bg-red-700"
              >
                Delete
              </button>
            </div>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </>
  )
}
