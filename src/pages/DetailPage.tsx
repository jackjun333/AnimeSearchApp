import { useEffect, useRef } from 'react'
import { useParams, Link as RouterLink } from 'react-router-dom'
import { useAppDispatch, useAppSelector } from '../store'
import { fetchAnimeById } from '../features/anime/animeSlice'
import { Badge, Box, Button, Heading, HStack, Image, Link, Stack, Text } from '@chakra-ui/react'

export default function DetailPage() {
  const { id } = useParams<{ id: string }>()
  const numericId = Number(id)
  const dispatch = useAppDispatch()
  const anime = useAppSelector((s) => (numericId ? s.anime.byId[numericId] : undefined))
  const loading = useAppSelector((s) => (numericId ? s.anime.loadingById[numericId] : false))
  const error = useAppSelector((s) => (numericId ? s.anime.errorById[numericId] : undefined))
  const inFlight = useRef<{ abort?: () => void } | null>(null)

  useEffect(() => {
    if (!numericId || anime) return
    inFlight.current?.abort?.()
    const p = dispatch(fetchAnimeById(numericId))
    inFlight.current = p
    return () => p.abort?.()
  }, [numericId, dispatch, anime])

  if (!numericId) return <Text>Invalid anime id.</Text>

  return (
    <Stack spacing={5}>
      <Button as={RouterLink} to="/" alignSelf="flex-start">
        ← Back to search
      </Button>

      {loading && <Text>Loading…</Text>}
      {error && <Text color="red.500">Error: {error}</Text>}

      {anime && (
        <Box>
          <HStack align="start" spacing={6}>
            <Image
              src={
                anime.images.webp?.large_image_url ||
                anime.images.jpg?.large_image_url ||
                anime.images.webp?.image_url ||
                anime.images.jpg?.image_url ||
                ''
              }
              alt={anime.title}
              w="280px"
              h="auto"
              rounded="md"
            />
            <Stack flex="1" spacing={3}>
              <Heading size="lg">{anime.title}{anime.title_english ? ` (${anime.title_english})` : ''}</Heading>
              <HStack spacing={2} wrap="wrap">
                {anime.type ? <Badge>{anime.type}</Badge> : null}
                {typeof anime.score === 'number' ? <Badge colorScheme="purple">Score {anime.score}</Badge> : null}
                {anime.status ? <Badge colorScheme="blue">{anime.status}</Badge> : null}
                {anime.rating ? <Badge colorScheme="pink">{anime.rating}</Badge> : null}
                {anime.episodes ? <Badge colorScheme="green">{anime.episodes} eps</Badge> : null}
                {anime.year ? <Badge colorScheme="orange">{anime.year}</Badge> : null}
              </HStack>
              {anime.synopsis ? <Text whiteSpace="pre-wrap">{anime.synopsis}</Text> : <Text>No synopsis.</Text>}
              <Link href={anime.url} isExternal color="blue.500">View on MyAnimeList</Link>
            </Stack>
          </HStack>
        </Box>
      )}
    </Stack>
  )
}