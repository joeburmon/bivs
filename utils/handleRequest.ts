import axios from 'axios'
// import { queryClient } from '@lib/useQueryClientC'; // adjust if needed
import { queryClient } from './ReactQueryProvider'

export const handleRequest = async (
  requestFn: () => void,
  invalidateKeys = [],
  isNestedInvalidate = false,
) => {
  try {
    console.log('requesting')
    const response = await requestFn()

    if (isNestedInvalidate) {
      // Invalidate queries after successful request
      for (const key of invalidateKeys) {
        queryClient.invalidateQueries({ queryKey: key })
      }
    } else {
      // Invalidate queries after successful request
      for (const key of invalidateKeys) {
        queryClient.invalidateQueries({ queryKey: [key] })
      }
    }
    console.log(response.data)
    return response.data
  } catch (error) {
    console.log('error')
    if (axios.isAxiosError(error)) {
      const message = error.response?.data?.message || 'Request failed'
      throw new Error('Unexpected error')
    }
  }
}
