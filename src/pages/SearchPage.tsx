import { useEffect, useMemo, useRef, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import type { AppDispatch, RootState } from '../store'
import { Box, Image, Text, VStack, HStack, Button, Spinner, SimpleGrid, Badge } from '@chakra-ui/react'
import { Link } from 'react-router-dom'
import SearchBar from '../components/SearchBar'
import { clearResults, fetchAnimeSearch, nextPage, prevPage, setQuery } from '../features/search/searchSlice'

function useDebounced<T>(value: T, delay = 250) {
  const [debounced, setDebounced] = useState(value)
  useEffect(() => {
    const id = setTimeout(() => setDebounced(value), delay)
    return () => clearTimeout(id)
  }, [value, delay])
  return debounced
}

export default function SearchPage() {
  const dispatch = useDispatch<AppDispatch>()
  const { query, results, loading, error, total, hasNextPage, page } = useSelector((s: RootState) => s.search)
  const [input, setInput] = useState(query)
  const debounced = useDebounced(input, 250) 
  const inFlight = useRef<{ abort?: () => void } | null>(null)

  const canSearch = useMemo(() => debounced.trim().length > 0, [debounced])

  useEffect(() => {
    inFlight.current?.abort?.()

    if (!canSearch) {
      dispatch(clearResults())
      return
    }

    const promise = dispatch(fetchAnimeSearch())
    inFlight.current = promise

    return () => {
      promise.abort?.()
    }
  }, [debounced, page, dispatch, canSearch])

  useEffect(() => {
    dispatch(setQuery(debounced))
  }, [debounced, dispatch])

  return (
    <VStack align="stretch" spacing={6}>
      <SearchBar value={input} onChange={setInput} placeholder="Search by title (e.g., naruto, one piece)..." />

      {loading && (
        <HStack>
          <Spinner size="sm" />
          <Text>Searching…</Text>
        </HStack>
      )}
      {error && <Text color="red.500">Error: {error}</Text>}

      {!loading && results.length === 0 && canSearch && !error && (
        <Text>No results found.</Text>
      )}

      <SimpleGrid columns={{ base: 2, md: 3, lg: 4 }} spacing={4}>
        {results.map((a) => {
          const img =
            a.images.webp?.image_url ||
            a.images.jpg?.image_url ||
            a.images.webp?.large_image_url ||
            a.images.jpg?.large_image_url ||
            ''
          return (
            <Box key={a.mal_id} borderWidth="1px" rounded="md" overflow="hidden" bg="white">
              <Link to={`/anime/${a.mal_id}`}>
                {img ? <Image src={img} alt={a.title} objectFit="cover" w="100%" h="220px" /> : null}
                <Box p={3}>
                  <Text fontWeight="semibold" noOfLines={2}>{a.title}</Text>
                  <HStack mt={2} spacing={2}>
                    {a.type ? <Badge>{a.type}</Badge> : null}
                    {typeof a.score === 'number' ? <Badge colorScheme="purple">Score {a.score}</Badge> : null}
                  </HStack>
                </Box>
              </Link>
            </Box>
          )
        })}
      </SimpleGrid>

      <HStack justify="space-between">
        <Button onClick={() => dispatch(prevPage())} isDisabled={!canSearch || page <= 1 || loading}>
          Prev
        </Button>
        <Text>Page {page}{total ? ` • ${total} results` : ''}</Text>
        <Button onClick={() => dispatch(nextPage())} isDisabled={!canSearch || !hasNextPage || loading}>
          Next
        </Button>
      </HStack>
    </VStack>
  )
}