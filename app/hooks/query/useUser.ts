import { USERS } from '@/constants/queryKeys'
import API from '@/utils/api'
import { handleRequest } from '@/utils/handleRequest'
import { useQuery } from '@tanstack/react-query'

function useUser() {
  const fetchUsers = async () => {
    return await handleRequest(() => API.get(`/users`))
  }

  return useQuery({
    queryFn: fetchUsers,
    queryKey: [USERS],
  })
}

export default useUser
