import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import {
  getPosts, createPost, updatePost, deletePost,
  type Post, type PostInsert, type PostUpdate,
} from '../services/posts.service'

const QK = ['posts']

export function usePosts() {
  return useQuery({ queryKey: QK, queryFn: getPosts })
}

export function useCreatePost() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (payload: PostInsert) => createPost(payload),
    // En caché ya: el editor navega a /app/blogs/<id> y lo busca en esta lista.
    onSuccess: (row) => {
      qc.setQueryData<Post[]>(QK, (old) => (old ? [row, ...old] : old))
      qc.invalidateQueries({ queryKey: QK })
    },
  })
}

export function useUpdatePost() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ id, payload }: { id: string; payload: PostUpdate }) => updatePost(id, payload),
    onSuccess: () => qc.invalidateQueries({ queryKey: QK }),
  })
}

export function useDeletePost() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (id: string) => deletePost(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: QK }),
  })
}
