import { Router, Request, Response } from 'express'
import pool from '../db.js'

const router = Router()

// GET /items?parentId=1  (omit parentId for root items)
router.get('/', async (req: Request, res: Response) => {
  const parentId = req.query.parentId ? Number(req.query.parentId) : null

  const [rows] = await pool.query(
    'SELECT * FROM items WHERE parent_id <=> ? ORDER BY type ASC, name ASC',
    [parentId]
  )

  res.json(rows)
})

// POST /items
router.post('/', async (req: Request, res: Response) => {
  const { name, type, file_size, created_by, parent_id } = req.body as {
    name: string
    type: 'file' | 'folder'
    file_size?: number
    created_by: string
    parent_id?: number
  }

  const [result] = await pool.query(
    'INSERT INTO items (name, type, file_size, created_by, parent_id) VALUES (?, ?, ?, ?, ?)',
    [name, type, file_size ?? null, created_by, parent_id ?? null]
  )

  res.status(201).json({ id: (result as any).insertId })
})

// DELETE /items/:id
router.delete('/:id', async (req: Request, res: Response) => {
  const { id } = req.params
  await pool.query('DELETE FROM items WHERE id = ?', [id])
  res.status(204).send()
})

export default router
